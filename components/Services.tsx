import Image from "next/image";

export default function Services() {
  return (
    <>
<section className="services" id="services" aria-label="Freelance services">
    <div className="services-in">
      <div className="services-top">
        <div>
          <span className="micro svc-micro reveal">Freelance services — now taking on projects</span>
          <h2 className="display reveal">What I can<br /><span className="fade">build for you</span></h2>
        </div>
        <p className="lede reveal"><b>Running a business, or building a product?</b> I take on freelance projects end to end — starting with the essentials: a business website, an e-commerce store that sells while you sleep, a landing page, or a full web app with dashboards and APIs. And beyond that, AI/ML features, a RAG chatbot that answers from your own documents, and automation that removes repetitive work. You bring the problem; I design, build and launch the software.</p>
      </div>

      <div className="svc-list">
        <article className="svc-row reveal">
          <span className="svc-num">01</span>
          <div>
            <h3 className="display">Websites &amp; landing pages</h3>
            <div className="svc-tags">Business sites · Launches · Portfolios</div>
          </div>
          <p>Fast, mobile-first websites and focused landing pages that turn visitors into calls, bookings and orders — with call, WhatsApp and enquiry buttons built in. Portfolios too, like this one.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">02</span>
          <div>
            <h3 className="display">E-commerce stores</h3>
            <div className="svc-tags">Catalogue · Cart · Checkout · Admin panel</div>
          </div>
          <p>Sell online with product pages, cart and checkout — plus an admin panel you can manage yourself, without calling a developer for every price change.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">03</span>
          <div>
            <h3 className="display">Full web apps</h3>
            <div className="svc-tags">Logins · Databases · Payments · Workflows</div>
          </div>
          <p>Complete products, not just pages: user accounts, roles and permissions, databases, payments and the workflows behind them — designed, built and deployed as one system.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">04</span>
          <div>
            <h3 className="display">Dashboards &amp; tools</h3>
            <div className="svc-tags">Admin panels · Analytics · Internal tools</div>
          </div>
          <p>See your business clearly. Custom dashboards and internal tools for sales, inventory, orders and operations — your numbers in one place, updated live, instead of scattered spreadsheets.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">05</span>
          <div>
            <h3 className="display">APIs &amp; integrations</h3>
            <div className="svc-tags">Payments · WhatsApp · CRM · Third-party tools</div>
          </div>
          <p>Connect the tools you already use — payment gateways, WhatsApp, maps, CRMs and other services — or get a clean custom API your own product or partners can build on.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">06</span>
          <div>
            <h3 className="display">AI &amp; ML features</h3>
            <div className="svc-tags">Smart search · Recommendations · Forecasting</div>
          </div>
          <p>Add intelligence to what you already have: search that understands what people mean, product recommendations, document and image processing, classification, and forecasts from your own data.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">07</span>
          <div>
            <h3 className="display">AI chatbots &amp; RAG</h3>
            <div className="svc-tags">Trained on your documents · Website &amp; WhatsApp</div>
          </div>
          <p>A chatbot that answers from <b>your</b> catalogue, price list, manuals and policies — not generic guesses. Customers and staff get accurate answers in seconds, day or night, and repetitive enquiries stop eating your team's time.</p>
        </article>
        <article className="svc-row reveal">
          <span className="svc-num">08</span>
          <div>
            <h3 className="display">Business automation</h3>
            <div className="svc-tags">Workflows · Reports · Notifications</div>
          </div>
          <p>Automate the work nobody should be doing by hand — lead follow-ups, order updates, invoice and report generation, data entry between tools — so your team spends its hours on customers, not copy-paste.</p>
        </article>
      </div>

      <div className="svc-proof">
        <span className="micro svc-micro reveal">Already live — proof, not promises</span>
        <div className="proof-grid">
          <article className="proof-card reveal">
            <Image src="/images/cosmocartt-live.jpg" alt="Screenshot of the live Cosmocartt e-commerce storefront"  width={1280} height={800} loading="lazy" sizes="(max-width:860px) 92vw, 46vw" />
            <div className="proof-body">
              <h3 className="display">Cosmocartt</h3>
              <p><b>A live e-commerce store</b> for electronics and accessories in Chennai. I built its architecture, database, admin panel, checkout and APIs from scratch — proof I can ship a complete system, not just a front page.</p>
              <a className="proof-link" href="https://cosmocartt.in" target="_blank" rel="noopener">Visit cosmocartt.in ↗</a>
            </div>
          </article>
          <article className="proof-card reveal">
            <Image src="/images/movesync-studio.jpg" alt="Screenshot of MoveSync, a live 3D web experience with AI companions"  width={1280} height={800} loading="lazy" sizes="(max-width:860px) 92vw, 46vw" />
            <div className="proof-body">
              <h3 className="display">MoveSync</h3>
              <p><b>A live 3D web experience</b> with camera-based hand tracking and three AI companions. Proof I can build interactive, AI-powered software — the same skills behind chatbots, automation and smart features.</p>
              <a className="proof-link" href="https://movesync-five.vercel.app" target="_blank" rel="noopener">Visit MoveSync ↗</a>
            </div>
          </article>
        </div>
      </div>

      <div className="svc-steps">
        <div className="reveal">
          <span className="micro">Step 01</span>
          <h3 className="display">Tell me the idea</h3>
          <p>Message me the problem — a website, a chatbot, a dashboard, a workflow that wastes hours. <b>No technical knowledge required</b>; plain words are enough, I will ask the right questions.</p>
        </div>
        <div className="reveal">
          <span className="micro">Step 02</span>
          <h3 className="display">I build it</h3>
          <p>Design and development, end to end. You see the progress and give feedback as it takes shape — <b>no surprises at the end</b>.</p>
        </div>
        <div className="reveal">
          <span className="micro">Step 03</span>
          <h3 className="display">We launch</h3>
          <p>Your project goes live and I show you how to manage it yourself. <b>Based in Chennai, working with clients anywhere.</b></p>
        </div>
      </div>

      <div className="svc-cta reveal">
        <div className="svc-cta-in">
          <span className="micro svc-micro">Start a project</span>
          <h3 className="display">Have something<br /><span className="fade">in mind?</span></h3>
          <p>A website, an AI chatbot, automation, a dashboard, a full web app — tell me what you need and I will reply with honest next steps: what it would take, and whether I am the right person to build it.</p>
          <div className="svc-cta-btns">
            <a className="pill start" href="mailto:jashwanthpartha123@gmail.com?subject=New%20project%20enquiry&amp;body=Hi%20Jashwanth%2C%0A%0AI%20have%20a%20project%20in%20mind.%0A%0AWhat%20my%20business%20does%3A%0AWhat%20I%20need%20built%3A%0A">Start a project ↗</a>
            <a className="pill on-dark" href="mailto:jashwanthpartha123@gmail.com">jashwanthpartha123@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
