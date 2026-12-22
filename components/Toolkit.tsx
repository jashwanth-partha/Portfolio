export default function Toolkit() {
  return (
    <>
<section className="build" id="toolkit">
    <div className="build-in">
      <div className="build-top">
        <h2 className="display reveal">What I<br /><span className="fade">Build</span></h2>
        <p className="lede reveal"><b>Pick a discipline</b> — the table lights up with the tools behind it, and the project that proves it.</p>
      </div>
      <div className="legend" id="toolLegend" role="group" aria-label="Filter the element table by discipline"></div>
      <div className="readout" id="toolReadout" aria-live="polite"></div>
      <div className="element-grid" id="elementGrid" role="list" aria-label="Tools, arranged as an element table"></div>
    </div>
  </section>
    </>
  );
}
