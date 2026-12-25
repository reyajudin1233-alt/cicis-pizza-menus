import Link from "next/link";

export default function Disclaimer() {
  return (
    <main className="min-h-screen bg-amber-50 text-gray-900">

      {/* Header */}
      <header className="bg-red-700 text-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <Link href="/" className="text-2xl font-bold">
            Cicis Pizza Menus
          </Link>
        </div>
      </header>

      {/* Disclaimer Content */}
      <section className="mx-auto max-w-4xl px-4 py-10">

        <h1 className="mb-6 text-3xl font-bold text-red-800">
          Disclaimer
        </h1>

        <p className="mb-4 text-lg">
          The information provided on Cicis Pizza Menus is
          for general informational purposes only.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold text-red-800">
          Menu and Price Accuracy
        </h2>

        <p className="mb-4 text-lg">
          We aim to provide accurate menu information and
          prices. However, prices, menu items, and availability
          may vary depending on the restaurant location.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold text-red-800">
          No Official Affiliation
        </h2>

        <p className="mb-4 text-lg">
          Cicis Pizza Menus is an independent informational
          website and is not affiliated with, endorsed by,
          or operated by Cicis.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold text-red-800">
          External Links
        </h2>

        <p className="mb-4 text-lg">
          Our website may contain links to external websites.
          We are not responsible for their content or policies.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold text-red-800">
          Order Information
        </h2>

        <p className="mb-4 text-lg">
          We do not accept or process food orders. Please
          visit the official Cicis website or your local
          restaurant for ordering and current prices.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block font-semibold text-red-700 hover:underline"
        >
          ← Back to Home
        </Link>

      </section>

     

    </main>
  );
}