import { week } from "./schedule";

export default function Week() {
  return (
    <dl className="week">
      {week.map(({ day, items }) => (
        <div className="week-day" key={day}>
          <dt>{day}</dt>
          {items.map((i) => (
            <dd key={i.title}>
              <span className="time">{i.time}</span>
              <span><strong>{i.href ? <a href={i.href}>{i.title}</a> : i.title}</strong><small>{i.place}{i.note && <>. {i.note}</>}</small></span>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}
