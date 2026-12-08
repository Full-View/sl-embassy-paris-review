import { Person } from "./Person";
import { T, type MessageKey } from "./i18n";

/** Embassy staff, most senior first. Add `photo` paths once the portraits arrive. */
const staff: { name: MessageKey; role: MessageKey; photo?: string }[] = [
  { name: "amb.name", role: "amb.title", photo: "/images/Ambassador_paris.jpeg" },
  { name: "staff.hoc.name", role: "staff.hoc.role" },
];

export function Staff() {
  return (
    <section id="staff">
      <div className="wrap">
        <p className="kicker">
          <T k="staff.kicker" />
        </p>
        <h2>
          <T k="staff.title" />
        </h2>
        <p className="intro">
          <T k="staff.intro" />
        </p>
        <div className="people">
          {staff.map((p) => (
            <Person key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
