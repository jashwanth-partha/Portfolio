export default function Loader() {
  return (
    <>
<div id="scrollProgress" aria-hidden="true"></div>
<div id="loader" aria-hidden="true">
  <div className="loader-panel top"></div>
  <div className="loader-panel bottom"></div>
  <div className="loader-centre">
    <div className="loader-word">{"JASHWANTH.".split("").map((ch,i)=>(<span key={i} style={{animationDelay:`${i*55}ms`}}>{ch}</span>))}</div>
    <div className="loader-meta"><span>Full-Stack Developer</span><span id="loaderCount">0</span></div>
    <div className="loader-line"><i id="loaderBar"></i></div>
  </div>
</div>
    </>
  );
}
