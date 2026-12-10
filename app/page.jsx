import Logo from "./components/Logo";
import BookingForm from "./components/BookingForm";
import { site } from "./site";

const ticker = ["Afro House", "Tech House", "House", "Commercial House", "Malta"];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav-logo" aria-label="NIK home">
          <Logo />
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#sound">Sound</a>
          <a href="#residency">Residency</a>
          <a href="#noise-complaint">Noise Complaint</a>
        </nav>
        <a href="#book" className="btn btn-sm">Book NIK</a>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-inner">
            <Logo className="hero-logo" />
            <p className="hero-kicker">DJ &amp; Producer · {site.location}</p>
            <div className="hero-cta">
              <a href="#book" className="btn">Book a set</a>
              <a href={site.links.soundcloud} className="btn btn-ghost" target="_blank" rel="noreferrer">
                Listen on SoundCloud
              </a>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {ticker.map((t) => (
                  <span key={t}>
                    {t} <i className="slashes">///</i>{" "}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="section about">
          <figure className="about-photo">
            <img src="/images/portrait.jpg" alt="NIK in sunglasses, his shadow cast on the wall behind him" width="1024" height="1536" loading="lazy" />
          </figure>
          <div className="about-copy">
            <p className="label">01 <i>//</i> About</p>
            <h2 className="display">
              Built for<br />the rooftop.<br />Made for<br />the floor.
            </h2>
            <p className="lead">
              NIK is a DJ and producer based in Malta, certified by the Malta School of Sound.
              His sets move between warm Afro house, driving tech house and big commercial
              house moments, and they're built to read the room, not a setlist.
            </p>
            <dl className="facts">
              <div><dt>Resident</dt><dd>Barracuda Rooftop Lounge</dd></div>
              <div><dt>Certified</dt><dd>Malta School of Sound</dd></div>
              <div><dt>Founder</dt><dd>Noise Complaint</dd></div>
            </dl>
          </div>
        </section>

        {/* SOUND */}
        <section id="sound" className="section">
          <p className="label">02 <i>//</i> Sound</p>
          <ul className="genres">
            {site.genres.map((g) => (
              <li key={g.name}>
                <span className="genre-name display">{g.name}</span>
                <span className="genre-bpm">{g.bpm} <small>BPM</small></span>
              </li>
            ))}
          </ul>
          <p className="muted">Open format on request.</p>
        </section>

        {/* LISTEN */}
        <section id="listen" className="section">
          <p className="label">03 <i>//</i> Listen</p>
          <div className="player">
            <iframe
              title="NIK on SoundCloud"
              width="100%"
              height="420"
              allow="autoplay"
              loading="lazy"
              src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(site.links.soundcloud)}&color=%23f4f1ea&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false`}
            />
          </div>
        </section>

        {/* RESIDENCY */}
        <section id="residency" className="section">
          <p className="label">04 <i>//</i> Residency &amp; Venues</p>
          <ul className="venues">
            {site.venues.map((v) => (
              <li key={v.name}>
                <span className="venue-role">{v.role}</span>
                <span className="venue-name display">{v.name}</span>
                <span className="venue-where muted">{v.where}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* NOISE COMPLAINT */}
        <section id="noise-complaint" className="nc">
          <div className="nc-inner">
            <p className="label">05 <i>//</i> The party</p>
            <h2 className="nc-title display">Noise<br />Complaint</h2>
            <p className="nc-sub">
              NIK's own party concept. The next one is in the works.
              Date and location drop on Instagram first.
            </p>
            <ul className="nc-rules">
              <li>Free entry. Always.</li>
              <li>Happy hour 8–10PM</li>
              <li>No dress code</li>
            </ul>
            <a href={site.links.noiseComplaint} className="btn btn-dark" target="_blank" rel="noreferrer">
              Follow @noise__complaint__
            </a>
          </div>
        </section>

        {/* BOOK */}
        <section id="book" className="section book">
          <div>
            <p className="label">06 <i>//</i> Bookings</p>
            <h2 className="display">Book NIK</h2>
            <p className="lead">
              Club nights, private events, brand activations, festivals.
              Malta &amp; international.
            </p>
          </div>
          <BookingForm />
        </section>
      </main>

      <footer className="footer">
        <Logo className="footer-logo" />
        <div className="footer-links">
          <a href={site.links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.links.soundcloud} target="_blank" rel="noreferrer">SoundCloud</a>
          <a href={site.links.noiseComplaint} target="_blank" rel="noreferrer">Noise Complaint</a>
        </div>
        <p className="muted small">© {new Date().getFullYear()} NIK · Malta</p>
      </footer>
    </>
  );
}
