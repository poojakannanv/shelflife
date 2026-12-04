import { APP_NAME } from "@shelflife/shared";

export default function Home() {
  return (
    <main>
      <h1>{APP_NAME}</h1>
      <p>Scan receipts and barcodes, and get reminded before food goes off.</p>
      <p className="muted">
        This is the API for the {APP_NAME} mobile app. Check that it is running at{" "}
        <a href="/api/health">/api/health</a>.
      </p>
    </main>
  );
}
