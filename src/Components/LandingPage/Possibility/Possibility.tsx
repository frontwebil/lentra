import { FaTelegramPlane } from "react-icons/fa";
import { RxGlobe, RxMagnifyingGlass, RxPlus } from "react-icons/rx";
import { STATUS_COLORS } from "@/dictionaries/status-colors";
import type { Dictionary } from "@/dictionaries/uk";
import "./style.css";

type Props = {
  dict: Dictionary["possibility"];
};

const colour = (id: string) =>
  STATUS_COLORS.find((item) => item.id === id) ?? STATUS_COLORS[1];

export function Possibility({ dict }: Props) {
  const [clients, statuses, telegram, search, sites] = dict.items;

  return (
    <section
      className="l-section feats"
      id="possibility"
      aria-labelledby="feats-title"
    >
      <div className="container">
        <div className="l-head">
          <span className="l-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2" id="feats-title">
            {dict.title}
          </h2>
        </div>

        <div className="feats-grid">
          {/* clients: a client card with discount and leads */}
          <article className="l-card feat feat--wide">
            <div className="feat-copy">
              <h3 className="l-h3">{clients.label}</h3>
              <p className="l-text">{clients.description}</p>
            </div>
            <div className="feat-visual">
              <div className="feat-client">
                <div className="feat-client-head">
                  <span className="feat-avatar">
                    {dict.client.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <div>
                    <b>{dict.client.name}</b>
                    <small>{dict.client.phone}</small>
                  </div>
                  <span className="feat-discount">{dict.client.discount}</span>
                </div>
                <p className="feat-client-note">{dict.client.note}</p>
                <div className="feat-client-leads">
                  <span>{dict.client.leadsLabel}</span>
                  {dict.client.leads.map((lead) => (
                    <div key={lead.date}>
                      <em>{lead.date}</em>
                      <b>{lead.text}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* statuses: the site's own list */}
          <article className="l-card feat">
            <div className="feat-copy">
              <h3 className="l-h3">{statuses.label}</h3>
              <p className="l-text">{statuses.description}</p>
            </div>
            <div className="feat-visual">
              <ul className="feat-statuses">
                {dict.statuses.map((s) => {
                  const c = colour(s.color);
                  return (
                    <li key={s.name}>
                      <span
                        className="l-badge"
                        style={{ background: c.bg, color: c.text }}
                      >
                        {s.name}
                      </span>
                      <i style={{ background: c.text }} />
                    </li>
                  );
                })}
                <li className="feat-statuses-add">
                  <RxPlus /> {dict.statusesButton}
                </li>
              </ul>
            </div>
          </article>

          {/* telegram: the message the bot sends */}
          <article className="l-card feat">
            <div className="feat-copy">
              <h3 className="l-h3">{telegram.label}</h3>
              <p className="l-text">{telegram.description}</p>
            </div>
            <div className="feat-visual feat-visual--tg">
              <div className="feat-tg">
                <span className="feat-tg-avatar" aria-hidden="true">
                  <FaTelegramPlane />
                </span>
                <div className="feat-tg-bubble">
                  <b>{dict.telegram.bot}</b>
                  <strong>{dict.telegram.title}</strong>
                  {dict.telegram.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <time>{dict.telegram.time}</time>
                </div>
              </div>
            </div>
          </article>

          {/* search */}
          <article className="l-card feat">
            <div className="feat-copy">
              <h3 className="l-h3">{search.label}</h3>
              <p className="l-text">{search.description}</p>
            </div>
            <div className="feat-visual">
              <div className="feat-search">
                <div className="feat-search-input">
                  <RxMagnifyingGlass />
                  <span>{dict.search.query}</span>
                  <i aria-hidden="true" />
                </div>
                <ul>
                  {dict.search.results.map((r) => (
                    <li key={r.name}>
                      <b>
                        <mark>{dict.search.query}</mark>
                        {r.name.slice(dict.search.query.length)}
                      </b>
                      <small>{r.meta}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* several websites */}
          <article className="l-card feat">
            <div className="feat-copy">
              <h3 className="l-h3">{sites.label}</h3>
              <p className="l-text">{sites.description}</p>
            </div>
            <div className="feat-visual">
              <ul className="feat-sites">
                {dict.sites.map((s) => (
                  <li key={s.url}>
                    <span className="feat-site-icon">
                      <RxGlobe />
                    </span>
                    <span className="feat-site-name">
                      <b>{s.name}</b>
                      <small>{s.url}</small>
                    </span>
                    <em>
                      {s.count} <small>{dict.sitesCountLabel}</small>
                    </em>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
