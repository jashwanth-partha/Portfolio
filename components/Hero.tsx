export default function Hero() {
  const name = "JASHWANTH";
  return (
    <>
<section className="hero hero3d" id="top">
    <div className="hero-rings" aria-hidden="true"><i></i><i></i><i></i></div>
    <div className="hero-cubes" aria-hidden="true"><i className="cube c1"><b></b></i><i className="cube c2"><b></b></i><i className="cube c3"><b></b></i></div>
    <div className="hero-particles" aria-hidden="true">{Array.from({length:18}).map((_,i)=>(<i key={i} style={{"--i":i} as React.CSSProperties}></i>))}</div>
    <div className="hero-gridfloor" aria-hidden="true"></div>
    <p className="hero-badge"><span className="live-dot" aria-hidden="true"></span>Open to freelance projects &amp; internships</p>
    <h1 className="hero-title3d display" aria-label="Jashwanth">
      <span className="hero-echo echo-back" aria-hidden="true">{name}</span>
      <span className="hero-echo echo-mid" aria-hidden="true">{name}</span>
      <span className="hero-letters" aria-hidden="true">{name.split("").map((ch,i)=>(<span className="hero-letter" key={i}>{ch}</span>))}</span>
    </h1>
    <p className="hero-role3d">Full-Stack Developer</p>
    <div className="hero-proof" aria-label="Live work">
      <a href="https://cosmocartt.in" target="_blank" rel="noopener"><span className="live-dot" aria-hidden="true"></span>Cosmocartt — live ↗</a>
      <a href="https://movesync-five.vercel.app" target="_blank" rel="noopener"><span className="live-dot" aria-hidden="true"></span>MoveSync — live ↗</a>
      <span className="hero-clock" id="chennaiClock" aria-label="Current time in Chennai">Chennai --:--</span>
    </div>
    <div className="hero-cta"><a className="pill magnetic" href="#projects">View Projects ↓</a><a className="pill hero-email magnetic" href="/Jashwanth-Resume.pdf" download="Jashwanth-Resume.pdf">Download resume ↓</a><a className="pill hero-email magnetic" href="mailto:jashwanthpartha123@gmail.com">jashwanthpartha123@gmail.com ↗</a></div>
  </section>

  <div className="marquee" aria-hidden="true">
    <div className="marquee-track" id="marqueeTrack">
      <span>Full-Stack <i>✦</i></span><span>AI / ML <i>✦</i></span><span>React <i>✦</i></span><span>Python <i>✦</i></span><span>Three.js <i>✦</i></span><span>LLMs &amp; RAG <i>✦</i></span><span>System Design <i>✦</i></span><span>Chennai <i>✦</i></span>
    </div>
  </div>
    </>
  );
}
