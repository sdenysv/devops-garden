/* Devops Garden graph: full graph on the Graph page, local graph on each note. */
(function () {
  const scope = typeof __md_scope !== "undefined" ? __md_scope : new URL(".", location.href);
  const COLORS = {
    delivery: "#4c9be8", reliability: "#e8604c", observability: "#9b6be8", infrastructure: "#d9a441",
    security: "#e84c8f", platform: "#4cc9a0", cost: "#8bc34a", organization: "#e89b4c",
  };
  const OPACITY = { seed: 0.45, growing: 0.75, evergreen: 1 };
  const SYMBOL = {
    concept: d3.symbolCircle, practice: d3.symbolSquare, howto: d3.symbolTriangle,
    reference: d3.symbolDiamond, decision: d3.symbolStar, source: d3.symbolCross, glossary: d3.symbolWye,
  };
  const EDGE = {
    depends_on: { dash: "", w: 2.2, o: 0.9 },
    related: { dash: "", w: 1.3, o: 0.5 },
    contrasts_with: { dash: "6,4", w: 1.6, o: 0.9 },
    sources: { dash: "2,3", w: 1.6, o: 0.8 },
    link: { dash: "", w: 1, o: 0.25 },
  };
  const fg = "var(--md-default-fg-color)";

  function draw(el, data, opts) {
    el.innerHTML = "";
    const width = el.clientWidth || 800;
    const height = opts.height;
    const svg = d3.select(el).append("svg").attr("width", "100%").attr("height", height)
      .attr("viewBox", [0, 0, width, height]).style("display", "block");
    const root = svg.append("g");
    svg.call(d3.zoom().scaleExtent([0.3, 4]).on("zoom", (e) => root.attr("transform", e.transform)));

    const nodes = data.nodes.map((d) => ({ ...d }));
    const byId = new Map(nodes.map((d) => [d.id, d]));
    const edges = data.edges.filter((e) => byId.has(e.source) && byId.has(e.target)).map((e) => ({ ...e }));
    const nbr = new Map(nodes.map((d) => [d.id, new Set([d.id])]));
    edges.forEach((e) => { nbr.get(e.source).add(e.target); nbr.get(e.target).add(e.source); });

    const sim = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(edges).id((d) => d.id).distance(opts.local ? 90 : 110))
      .force("charge", d3.forceManyBody().strength(opts.local ? -300 : -220))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX(width / 2).strength(0.05))
      .force("y", d3.forceY(height / 2).strength(0.05))
      .force("collide", d3.forceCollide(34));

    const link = root.append("g").selectAll("line").data(edges).join("line")
      .attr("stroke", fg).attr("stroke-opacity", (e) => EDGE[e.kind].o)
      .attr("stroke-width", (e) => EDGE[e.kind].w).attr("stroke-dasharray", (e) => EDGE[e.kind].dash);

    const node = root.append("g").selectAll("g").data(nodes).join("g").style("cursor", "pointer")
      .on("click", (e, d) => { location.href = new URL(d.url, scope).href; })
      .call(d3.drag()
        .on("start", (e, d) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; })
        .on("end", (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));

    node.append("path")
      .attr("d", (d) => d3.symbol().type(SYMBOL[d.type] || d3.symbolCircle).size(d.id === opts.focus ? 420 : 220)())
      .attr("fill", (d) => COLORS[d.capability] || "#999")
      .attr("fill-opacity", (d) => OPACITY[d.maturity] || 0.6)
      .attr("stroke", (d) => (d.id === opts.focus ? "#fff" : COLORS[d.capability] || "#999")).attr("stroke-width", 1.5);
    node.append("text").text((d) => (d.title.length > 26 ? d.title.slice(0, 25) + "…" : d.title)).attr("y", 20).attr("text-anchor", "middle")
      .attr("font-size", 11).attr("fill", fg).style("pointer-events", "none");
    node.append("title").text((d) => `${d.title}\n${d.capability} / ${d.type} / ${d.maturity}`);

    node.on("mouseenter", (e, d) => {
      node.style("opacity", (n) => (nbr.get(d.id).has(n.id) ? 1 : 0.15));
      link.style("opacity", (l) => (l.source.id === d.id || l.target.id === d.id ? 1 : 0.05));
    }).on("mouseleave", () => { node.style("opacity", 1); link.style("opacity", 1); });

    sim.on("tick", () => {
      link.attr("x1", (d) => d.source.x).attr("y1", (d) => d.source.y)
        .attr("x2", (d) => d.target.x).attr("y2", (d) => d.target.y);
      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });
  }

  function legend() {
    const sw = (c, t) => `<span style="display:inline-block;width:.8em;height:.8em;border-radius:50%;background:${c};margin-right:.3em"></span>${t}`;
    const caps = Object.entries(COLORS).map(([k, c]) => sw(c, k)).join(" &nbsp; ");
    return `<p style="font-size:.7rem;line-height:1.8">
      <b>Color</b> = capability: ${caps}<br>
      <b>Shape</b> = type: concept ●, practice ■, howto ▲, reference ◆, decision ★, source ✚, glossary Y<br>
      <b>Opacity</b> = maturity: seed (faint) → growing → evergreen (solid)<br>
      <b>Lines</b> = depends_on (thick), related (thin), contrasts_with (dashed), sources (dotted), body link (faint)</p>`;
  }

  function fullGraph(el, data) {
    const caps = [...new Set(data.nodes.map((n) => n.capability))].sort();
    const types = [...new Set(data.nodes.map((n) => n.type))].sort();
    const sel = (id, label, vals) => `<label>${label} <select id="${id}"><option value="">all</option>${vals.map((v) => `<option>${v}</option>`).join("")}</select></label>`;
    el.innerHTML = `<p>${sel("gg-cap", "Capability", caps)} &nbsp; ${sel("gg-type", "Type", types)}
      &nbsp; <span style="opacity:.7">${data.nodes.length} notes, ${data.edges.length} links. Drag, zoom, click a node to open it.</span></p>
      <div id="gg-canvas" style="border:1px solid var(--md-default-fg-color--lightest);border-radius:6px"></div>${legend()}`;
    const render = () => {
      const c = document.getElementById("gg-cap").value, t = document.getElementById("gg-type").value;
      const nodes = data.nodes.filter((n) => (!c || n.capability === c) && (!t || n.type === t));
      draw(document.getElementById("gg-canvas"), { nodes, edges: data.edges }, { height: Math.max(480, innerHeight * 0.7) });
    };
    el.querySelectorAll("select").forEach((s) => s.addEventListener("change", render));
    render();
  }

  function localGraph(data) {
    const base = new URL(scope).pathname;
    let rel = decodeURIComponent(location.pathname);
    if (rel.startsWith(base)) rel = rel.slice(base.length);
    rel = rel.replace(/index\.html$/, "");
    if (rel && !rel.endsWith("/")) rel += "/";
    const me = data.nodes.find((n) => n.url === rel);
    const host = document.querySelector(".md-content__inner");
    if (!me || !host) return;
    const edges = data.edges.filter((e) => e.source === me.id || e.target === me.id);
    if (!edges.length) return;
    const ids = new Set([me.id]);
    edges.forEach((e) => { ids.add(e.source); ids.add(e.target); });
    const box = document.createElement("section");
    box.innerHTML = `<h2>Connections</h2><div id="gg-local" style="border:1px solid var(--md-default-fg-color--lightest);border-radius:6px"></div>`;
    const anchor = host.querySelector(".md-source-file");
    anchor ? host.insertBefore(box, anchor) : host.appendChild(box);
    draw(box.querySelector("#gg-local"),
      { nodes: data.nodes.filter((n) => ids.has(n.id)), edges }, { height: 300, local: true, focus: me.id });
  }

  fetch(new URL("assets/graph.json", scope)).then((r) => r.json()).then((data) => {
    const full = document.getElementById("garden-graph");
    full ? fullGraph(full, data) : localGraph(data);
  });
})();
