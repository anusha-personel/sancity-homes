import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy p-6 text-center text-white">
      <div><h1 className="text-5xl">Page not found</h1><Link href="/" className="btn btn-gold mt-6">Back to Home</Link></div>
    </main>
  );
}
