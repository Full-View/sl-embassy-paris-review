import { T, Tbc, type MessageKey } from "./i18n";

/** A person with a portrait (or a placeholder until the official photo arrives), name and title. */
export function Person({ name, role, photo }: { name: MessageKey; role: MessageKey; photo?: string }) {
  return (
    <figure className="person">
      {photo ? (
        <img className="person-photo" src={photo} alt="" loading="lazy" />
      ) : (
        <div className="portrait">
          <Tbc k="people.portraitTbc" />
        </div>
      )}
      <figcaption>
        <b>
          <T k={name} />
        </b>
        <span>
          <T k={role} />
        </span>
      </figcaption>
    </figure>
  );
}
