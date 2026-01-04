import React, { useEffect, useState } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

import { initialPages, initialHomeSections } from "./initialData";
import { getLayoutedElements } from "./flowLayout";
import HomeSections from "./HomeSections";
import { saveData, loadData } from "./storage";

export default function App() {
  const [pages, setPages] = useState(initialPages);
  const [sections, setSections] = useState(initialHomeSections);

  const nodes = pages.map((p) => ({
    id: p.id,
    data: { label: p.label },
    style: {
      background:
        p.level === 1 ? "#FFD966" : p.level === 2 ? "#9FC5E8" : "#B6D7A8"
    },
    position: { x: 0, y: 0 }
  }));

  const edges = pages
    .filter((p) => p.parent)
    .map((p) => ({
      id: `${p.parent}-${p.id}`,
      source: p.parent,
      target: p.id
    }));

  const layouted = getLayoutedElements(nodes, edges);

  const save = () =>
    saveData({ pages, sections });

  const load = () => {
    const data = loadData();
    if (data) {
      setPages(data.pages);
      setSections(data.sections);
    }
  };

  const exportJSON = () => {
    const blob = new Blob(
      [JSON.stringify({ pages, sections }, null, 2)],
      { type: "application/json" }
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "site-structure.json";
    link.click();
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "70%" }}>
        <ReactFlow nodes={layouted.nodes} edges={layouted.edges} fitView />
      </div>

      <div style={{ width: "30%", padding: 16 }}>
        <h3>Home Page Sections</h3>
        <HomeSections sections={sections} setSections={setSections} />

        <hr />
        <button onClick={save}>Save</button>
        <button onClick={load}>Load</button>
        <button onClick={exportJSON}>Export JSON</button>
      </div>
    </div>
  );
}
