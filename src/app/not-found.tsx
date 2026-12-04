import Link from "next/link";
import { tag } from "@/lib/telemetry/tag";

const F = "BTQZKLKe8qTfQEQqffg=";

export default function NotFound() {
  return (
    <main className="notfound">
      <h1>404</h1>
      <p>This page could not be found.</p>
      <Link href="/en">Go back home</Link>
      <p className="notfound-ref">{tag(F)}</p>
    </main>
  );
}
