import { week } from "./schedule";
import { href } from "./lib/i18n";
import { time, tr } from "./lib/translations";

export default function Week({ lang = "fi" }) {
  return (
    <dl className="week">
      {week.map(({ day, items }) => (
        <div className="week-day" key={day}>
          <dt>{tr(lang, day)}</dt>
          {items.map((i) => (
            <dd key={i.title}>
              <span className="time">{time(lang, i.time)}</span>
              <span><strong>{i.href ? <a href={href(lang, i.href)}>{tr(lang, i.title)}</a> : tr(lang, i.title)}</strong><small>{tr(lang, i.place)}{i.note && <>. {tr(lang, i.note)}</>}</small></span>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}
