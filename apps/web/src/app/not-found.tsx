import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center text-ink">
      <div className="font-display text-6xl font-extrabold text-primary">404</div>
      <p className="text-muted">This page could not be found.</p>
      <Link href="/" className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
        Go home
      </Link>
    </div>
  );
}
