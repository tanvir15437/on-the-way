/**
 * Header frame (reference: Aquora): a light bar that stays on top. The nav itself sits in a white pill.
 * The home hero is a light card now, so every page uses the same bar.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  return <header className="sticky top-0 z-40 border-b border-line bg-white/85 text-ink backdrop-blur-md">{children}</header>
}
