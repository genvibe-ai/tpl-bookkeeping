import { nav } from "../../content";

/** Logo on the left, plain links on the right, over the first screen. On phones the first link is hidden. */
export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <nav aria-label={nav.label} className="top-nav">
        <a href={nav.brand.href} className="wordmark mr-auto">
          {nav.brand.label}
        </a>
        {nav.links.map((link) => (
          <a key={link.label} href={link.href} className={link.hideOnPhone ? "quiet-link hide-on-phone" : "quiet-link"}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
