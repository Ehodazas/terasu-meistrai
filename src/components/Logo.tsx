/** Ženklas – trys terasos pakopos. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 30" aria-hidden="true" className={className}>
      <path d="M0 0h12v30H0z" fill="currentColor" />
      <path d="M12 10h12v20H12z" fill="currentColor" opacity=".72" />
      <path d="M24 20h12v10H24z" fill="#e6a653" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-7 w-auto shrink-0" />
      <span className="text-[1.05rem] leading-[1.05] font-bold tracking-[-0.02em] sm:whitespace-nowrap">
        Terasų <br className="sm:hidden" />
        meistrai
      </span>
    </span>
  )
}
