import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import LiveScoreboard from "@/components/LiveScoreboard";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import Ticker from "@/components/Ticker";

export default function HomePage() {
  return (
    <>
      <div className="hero-stage viewport-panel">
        <div className="top">
          <div className="fly" aria-hidden="true">
            <i />
          </div>
          <div className="wrap">
            <Nav />
            <header className="hero" id="top">
              <div>
                <span className="tag mono">Mindexa Technologies Pvt Ltd</span>
                <h1>
                  <span className="ln">
                    <span>Every match.</span>
                  </span>
                  <span className="ln">
                    <span>Live.</span>
                  </span>
                </h1>
                <p className="lead">
                  Mindexa builds and runs CricLenz: live cricket scores, ball-by-ball and stats, without the betting
                  noise.
                </p>
                <div className="cta">
                  <a className="btn" href="https://www.criclenz.com" target="_blank" rel="noopener noreferrer">
                    Open CricLenz ↗
                  </a>
                  <Link className="btn ghost" href="#contact">
                    Talk to Mindexa
                  </Link>
                </div>
              </div>
              <LiveScoreboard />
            </header>
          </div>
        </div>
        <Ticker />
      </div>

      <section id="criclenz" className="viewport-panel">
        <div className="wrap">
          <h2 className="rv">One product.
            <br />
            Whole game.
          </h2>
          <p className="sub rv d1">
            CricLenz keeps cricket simple: open it, see what is live, what is next and how the last match ended.
          </p>
          <div className="feat">
            <div className="fc rv">
              <span className="n">01</span>
              <h3>Live now</h3>
              <p>Every match in play, with the score as it changes.</p>
            </div>
            <div className="fc rv d1">
              <span className="n">02</span>
              <h3>Ball-by-ball</h3>
              <p>Follow each delivery as it happens.</p>
            </div>
            <div className="fc rv d2">
              <span className="n">03</span>
              <h3>Stats</h3>
              <p>The numbers behind the match, one tap away.</p>
            </div>
            <div className="fc rv d3">
              <span className="n">04</span>
              <h3>Schedule &amp; series</h3>
              <p>Upcoming fixtures and recent results, in Pakistan time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stmt viewport-panel" id="fair">
        <div className="wrap">
          <h2 className="rv">
            No <s>betting</s> noise.
          </h2>
          <p className="rv d1">CricLenz is built for fans who want the cricket and nothing else.</p>
        </div>
      </section>

      <section id="about" className="viewport-panel viewport-panel-tall">
        <div className="wrap split">
          <div>
            <h2 className="rv">The team behind the scorecard.</h2>
            <p className="sub rv d1">
              Mindexa Technologies Pvt Ltd develops and operates CricLenz, from the data feed to the screen you check
              between overs.
            </p>
            <dl className="facts rv d2">
              <div>
                <dt>COMPANY</dt>
                <dd>Mindexa Technologies Pvt Ltd</dd>
              </div>
              <div>
                <dt>PRODUCT</dt>
                <dd>CricLenz</dd>
              </div>
              <div>
                <dt>FOCUS</dt>
                <dd>Live cricket, scores and stats</dd>
              </div>
              <div>
                <dt>WEBSITE</dt>
                <dd>
                  <a href="https://www.criclenz.com">criclenz.com</a>
                </dd>
              </div>
            </dl>
          </div>
          <div id="contact" className="rv d1">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}