export default function CaseOverlay() {
  return (
    <>
<div className="overlay" id="caseOverlay" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="caseTitle">
  <div className="overlay-bar">
    <div className="overlay-bar-in">
      <span className="micro" id="caseBarLabel" style={{ color: "#44443F" }}>Case study</span>
      <button className="close-btn" id="caseClose" type="button">Close ✕</button>
    </div>
  </div>
  <div className="case-body" id="caseBody"></div>
</div>
    </>
  );
}
