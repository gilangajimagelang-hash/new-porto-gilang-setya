export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 py-8 dark:border-white/10 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 font-mono text-xs text-muted-foreground sm:flex-row sm:px-6">
        <p>{`© ${new Date().getFullYear()} Gilang Setya Adji. All rights reserved.`}</p>
        <a href="#home" className="transition-colors hover:text-neon">
          Kembali ke atas ↑
        </a>
      </div>
    </footer>
  )
}
