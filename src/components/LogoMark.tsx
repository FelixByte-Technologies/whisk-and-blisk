export function LogoMark() {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3"
      aria-label="Whisk and Blisk home"
    >
      <img
        src="/images/logo.png"
        alt=""
        width="64"
        height="64"
        className="h-16 w-16 rounded-full object-cover ring-1 ring-cocoa-900/10 transition duration-300 group-hover:-rotate-3 group-hover:scale-105"
      />
      <span>
        <span className="block font-display text-[1.3rem] font-semibold leading-none tracking-tight text-cocoa-900">
          Whisk & Blisk
        </span>
        <span className="mt-1 block text-[.62rem] font-semibold uppercase tracking-[.22em] text-cocoa-500">
          Bakes by Nikita
        </span>
      </span>
    </a>
  );
}
