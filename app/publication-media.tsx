type PublicationMediaProps = {
  name: string;
  poster: string;
  href: string;
  alt: string;
};

export default function PublicationMedia({ name, poster, href, alt }: PublicationMediaProps) {
  return (
    <figure className="paper-media">
      <div className="media-stage">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open the ${name} project page`}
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
    </figure>
  );
}
