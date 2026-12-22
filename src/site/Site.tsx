import { useState } from 'react';
import { PaperToScreen } from './PaperToScreen';
import { BUILD_LIST, CAL, EMAIL, FAQ, LOGOS, NAV, REPLACE, STATS, TEAM } from './content';

const B = import.meta.env.BASE_URL;
const Book = ({ className = 'btn' }: { className?: string }) => (
  <a className={className} href={CAL} target="_blank" rel="noopener noreferrer">
    Book a call
  </a>
);

function ContactForm() {
  const [who, setWho] = useState('');
  const [what, setWhat] = useState('');
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Still on paper${who ? `: ${who}` : ''}`)}&body=${encodeURIComponent(what)}`;
  return (
    <form
      className="slip"
      onSubmit={e => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      <label>
        Your company
        <input
          value={who}
          onChange={e => setWho(e.target.value)}
          autoComplete="organization"
          required
        />
      </label>
      <label>
        What do you still do on paper or in a spreadsheet?
        <textarea rows={4} value={what} onChange={e => setWhat(e.target.value)} required />
      </label>
      <button className="btn" type="submit">
        Open as an email
      </button>
      <p>This opens your own email app. Nothing is sent until you press send.</p>
    </form>
  );
}

export function Site() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <div className="wrap">
          <a href="#top" className="logo">
            <img src={`${B}images/mazix-wordmark.svg`} alt="MAZIX" width="116" height="20" />
          </a>
          <nav id="menu" className={menu ? 'open' : ''} aria-label="Main">
            {NAV.map(n => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
                {n.label}
              </a>
            ))}
          </nav>
          <Book className="btn small" />
          <button
            type="button"
            className="burger"
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <h1>Your paperwork, turned into software.</h1>
          <div className="lede">
            <p>
              MAZIX builds simple, custom software for companies that still run on paper forms,
              spreadsheets and phone calls. You show us how the work gets done. We build the system
              that does it.
            </p>
            <Book />
          </div>
        </section>
        <section className="wrap" aria-label="Example: a paper form becoming software">
          <PaperToScreen />
        </section>

        <section className="wrap block" id="replace">
          <h2>What we replace</h2>
          <table className="ledger">
            <thead>
              <tr>
                <th scope="col">Today</th>
                <th scope="col">With MAZIX</th>
              </tr>
            </thead>
            <tbody>
              {REPLACE.map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="how" id="how">
          <div className="wrap">
            <h2>First a plan you can keep. Then the build.</h2>
            <ol>
              <li>
                <h3>Blueprint</h3>
                <p className="when">2–4 weeks, fixed fee</p>
                <p>
                  We follow one piece of work from start to finish and find where time is lost. You
                  get a map of the process, a plan for the system, and a firm quote. It’s yours to
                  keep, whoever builds it.
                </p>
              </li>
              <li>
                <h3>Build</h3>
                <p className="when">Weeks to months, fixed price</p>
                <p>
                  We build what the Blueprint describes, for the price it gives. Your team tries it
                  on real work as it takes shape, and we can look after it once it’s live.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="wrap block two" id="services">
          <h2>What we build</h2>
          <dl>
            {BUILD_LIST.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap" id="work">
          <article className="case">
            <div>
              <h2>A coaching method that lived in documents is becoming a platform.</h2>
              <p className="client">Identity World, Sweden</p>
            </div>
            <div>
              <h3>Before</h3>
              <p>
                Assessments, exercises and coaching sessions sat in documents and spreadsheets, and
                every programme was run by hand.
              </p>
              <h3>What we’re building</h3>
              <p>
                One platform for the whole journey, from preparation to the coaching day to
                follow-up, with a space each for participants, coaches and administrators.
              </p>
            </div>
          </article>
          <dl className="stats">
            {STATS.map(([n, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap block" id="about">
          <div className="two">
            <h2>The people you talk to are the people who build.</h2>
            <p className="big">
              MAZIX is a small senior team in Paris, working with companies across Europe and
              beyond. Product, software, AI and data sit under one roof, so one team is accountable
              from the first conversation to the finished system.
            </p>
          </div>
          <ul className="team">
            {TEAM.map(m => (
              <li key={m.name}>
                <img src={m.img} alt="" width="800" height="1000" loading="lazy" decoding="async" />
                <strong>{m.name}</strong>
                <span>{m.role}</span>
              </li>
            ))}
          </ul>
          <div className="logos">
            <p>Where our team has worked</p>
            <ul>
              {LOGOS.map(l => (
                <li key={l.name}>
                  <img
                    src={l.img}
                    alt={l.name}
                    style={{ height: l.h }}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap block two" id="questions">
          <h2>Fair questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div>
              <h2>Which form would you get rid of first?</h2>
              <p className="big">
                Tell us in 30 minutes, or write it down here. We’ll say honestly whether software,
                AI or neither would help.
              </p>
              <Book className="btn light" />
              <p className="addr">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <br />
                41 Rue de Douai, 75009 Paris, France
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="wrap foot-bar">
        <span>© 2026 MAZIX SASU</span>
        <a href={`${B}mentions-legales.html`}>Mentions légales et confidentialité</a>
      </footer>
    </div>
  );
}
