import Image from "next/image";

export default function About() {
  return (
    <>
<section className="about" id="about">
    <div className="about-grid">
      <h2 className="display reveal">About</h2>
      <Image className="about-img reveal" src="/images/jashwanth-about.webp" alt="Black-and-white portrait of Jashwanth" width={500} height={625} quality={90} loading="lazy" sizes="(max-width:820px) min(76vw,300px), (max-width:1024px) 300px, 320px" />
      <h2 className="display right reveal">Me</h2>
    </div>
    <div className="about-cols">
      <div className="reveal">
        <span className="micro">Who</span>
        <p><b>Jashwanth</b> — second-year Information Technology student at <b>Loyola-ICAM College of Engineering and Technology</b>, Nungambakkam, Chennai. Previously a <b>developer intern at Infinite Tech AI</b>, Chennai.</p>
      </div>
      <div className="reveal">
        <span className="micro">How I learn</span>
        <p>I learn fastest by building the whole thing: the interface, the server, the database and the awkward parts between them.</p>
      </div>
      <div className="reveal">
        <span className="micro">Where it's heading</span>
        <p>Lately that has pulled me towards <b>AI</b> — understanding how models work, not just how to call them.</p>
      </div>
    </div>
  </section>
    </>
  );
}
