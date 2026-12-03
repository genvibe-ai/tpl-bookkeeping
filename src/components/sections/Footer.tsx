import { footer, nav } from "../../content";

/** A small footer: the brand, four links and a copyright line. */
export function Footer() {
  return (
    <footer className="px-gutter pb-10">
      <div className="flex flex-col gap-6 border-t border-line pt-6 text-[13px] text-muted md:flex-row md:items-baseline md:gap-10">
        <a href={nav.brand.href} className="wordmark text-fg md:mr-auto">
          {nav.brand.label}
        </a>
        <nav aria-label={footer.label}>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
            {footer.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="quiet-link hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="m-0">{footer.copyright}</p>
      </div>
    </footer>
  );
}
