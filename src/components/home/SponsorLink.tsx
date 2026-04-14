type SponsorLinkProps = {
  name: string;
  href: string;
  symbolSrc: string;
};

export default function SponsorLink({ name, href, symbolSrc }: SponsorLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="sponsor-link"
      aria-label={name}
    >
      <img src={symbolSrc} alt="" className="sponsor-link__symbol" />
      <span className="sponsor-link__name">{name}</span>
    </a>
  );
}
