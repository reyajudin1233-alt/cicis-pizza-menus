export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-amber-50 text-lg text-gray-900">
      <header className="bg-red-700 px-4 py-12 text-center text-white">
        <h1 className="text-4xl font-bold">
          Terms & Conditions
        </h1>
        <p className="mt-3 text-xl">Cicis Pizza Menus</p>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-2xl font-bold text-red-800">
          Introduction
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          These terms explain the conditions for using
          the Cicis Pizza Menus website.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Menu Information
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          This website provides menu information for
          general reference. Prices, offers and item
          availability may vary by location.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Website Use
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Please use this website responsibly. Do not
          misuse the website or interfere with its operation.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Independent Website
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          This website is not affiliated with, endorsed
          by, or operated by Cicis. We do not accept
          restaurant orders.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Changes to These Terms
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We may update these terms as the website changes.
          Please review this page for updates.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-red-700 px-6 py-3 font-semibold text-white hover:bg-red-800"
        >
          ← Back to Home
        </a>
      </section>
    </main>
  );
}