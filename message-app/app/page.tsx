import { title, paragraphs, photos } from "@/content";
import { ReadGate } from "./ReadGate";

export default function Page() {
  return (
    <ReadGate>
      <main>
        <h1>{title}</h1>

        <div className="message">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {photos.length > 0 && (
          <div className="photos">
            {photos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={`/photos/${src}`} alt="" />
            ))}
          </div>
        )}
      </main>
    </ReadGate>
  );
}
