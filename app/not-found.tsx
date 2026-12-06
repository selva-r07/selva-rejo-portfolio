import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn’t in the dataset.</h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-primary" href="/">Return to portfolio</Link></main>;
}
