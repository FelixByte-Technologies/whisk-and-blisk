import { CakeSlice } from 'lucide-react'

export function LogoMark() {
  return (
    <a href="#top" className="group inline-flex items-center gap-3" aria-label="Whisk and Blisk home">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-blush-100 text-cocoa-700 ring-1 ring-blush-200 transition group-hover:-rotate-6">
        <CakeSlice size={20} strokeWidth={1.8} />
      </span>
      <span>
        <span className="block font-display text-[1.3rem] font-semibold leading-none tracking-tight text-cocoa-900">
          Whisk & Blisk
        </span>
        <span className="mt-1 block text-[.62rem] font-semibold uppercase tracking-[.22em] text-cocoa-500">
          Baked with love
        </span>
      </span>
    </a>
  )
}
