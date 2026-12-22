import Image from "next/image";

export default function Hero() {
  return (
    <>
<section className="hero" id="top">
    <h1 className="display">
      <span className="l1">Explore My</span>
      <span className="l2">Portfolio</span>
    </h1>
    <Image className="hero-figure" src="/images/silhouette.webp" alt="Black silhouette figure standing in front of the portfolio title" width={1200} height={1200} priority />
    <div className="hero-name">
      <div className="display">Jashwanth</div>
      <p className="hero-role">Full-Stack Developer <span>— AI / ML · Chennai</span></p>
      <div className="hero-cta"><a className="pill" href="#projects">View Projects ↓</a><a className="pill hero-email" href="/Jashwanth-Resume.pdf" download="Jashwanth-Resume.pdf">Download resume ↓</a><a className="pill hero-email" href="mailto:jashwanthpartha123@gmail.com">jashwanthpartha123@gmail.com ↗</a></div>
    </div>
  </section>

  <div className="marquee" aria-hidden="true">
    <div className="marquee-track" id="marqueeTrack">
      <span>Full-Stack <i>✦</i></span><span>AI / ML <i>✦</i></span><span>React <i>✦</i></span><span>Python <i>✦</i></span><span>Three.js <i>✦</i></span><span>LLMs &amp; RAG <i>✦</i></span><span>System Design <i>✦</i></span><span>Chennai <i>✦</i></span>
    </div>
  </div>
    </>
  );
}
