
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-100">
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-lg font-bold text-gray-800">
          AIUB Transport
        </h1>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Student Transport Services
        </h2>

        <p className="mt-3 text-gray-600">
          Apply for your monthly AIUB student transport pass.
        </p>

        <Link
          href="/transport"
          className="mt-6 rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Apply for Transport Pass
        </Link>
      </section>

      <footer className="border-t bg-white py-4 text-center text-sm text-gray-500">
        AIUB Transport Services | © 2026
      </footer>
    </main>
  );
}
