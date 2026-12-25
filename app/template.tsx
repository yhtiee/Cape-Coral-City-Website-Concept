/** Runs on every navigation: a short, plain dissolve between pages. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
