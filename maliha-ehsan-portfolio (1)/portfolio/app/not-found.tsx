import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-eyebrow uppercase text-brass-dark">Error 404</p>
      <h1 className="mt-4 font-display text-h1 font-semibold tracking-tight">
        Unresolved reference.
      </h1>
      <p className="mt-4 max-w-md text-ash-600 dark:text-ash-300">
        The page you're looking for doesn't exist — or moved. Even a good
        parser rejects input it wasn't built for.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ash-800 dark:bg-brass dark:text-ink"
      >
        Back to home
      </Link>
    </Container>
  );
}
