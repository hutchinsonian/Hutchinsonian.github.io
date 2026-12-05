type PublicationMediaProps = {
  name: string;
  poster: string;
  alt: string;
};

export default function PublicationMedia({ name, poster, alt }: PublicationMediaProps) {
  return (
    <figure className="paper-media">
      <div className="media-stage">
        <a
          href={poster}
          target="_blank"
          rel="noreferrer"
          aria-label={`Enlarge the ${name} teaser`}
        >
          <img
            src={poster}
            alt={alt}
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
      <figcaption className="media-caption">
        <span>Paper teaser</span>
        <a href={poster} target="_blank" rel="noreferrer">Enlarge</a>
      </figcaption>
    </figure>
  );
}
