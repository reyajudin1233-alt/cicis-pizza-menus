export default function AboutUs() {
  return (
    <main className="min-h-screen bg-amber-50 text-lg text-gray-900">

      {/* Page Header */}
      <header className="bg-red-700 px-4 py-12 text-center text-white">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="mt-3 text-lg">
          Your guide to Cicis menus, prices and deals
        </p>
      </header>

      {/* About Content */}
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div>

          <h2 className="text-2xl font-bold text-red-800">
            Welcome to Cicis Pizza Menus
          </h2>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            Cicis Pizza Menus is an independent website
            created to help visitors explore menu items,
            prices, special offers and takeout options
            in one place.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-red-800">
            What You Can Find Here
          </h2>

          <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
            <li>Pizza, pasta, wings and dessert menus</li>
            <li>Buffet prices and takeout options</li>
            <li>Deals and special offers</li>
            <li>Menu information for easy reference</li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold text-red-800">
            Our Purpose
          </h2>

          <p className="mt-4 leading-7 text-gray-700">
            Our goal is to make menu information simple
            and easy to find. Prices, offers and item
            availability may vary by restaurant location.
          </p>

          {/* Independence Notice */}
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="text-xl font-bold text-red-800">
              Independent Website
            </h2>

            <p className="mt-2 leading-7 text-gray-700">
              This website is not affiliated with, endorsed
              by, or operated by Cicis. For current prices
              and availability, please check with your
              local Cicis restaurant.
            </p>
          </div>

          <a
            href="/"
            className="mt-8 inline-block rounded-lg bg-red-700 px-6 py-3 font-semibold text-white transition hover:bg-red-800"
          >
            ← Back to Home
          </a>

        </div>
      </section>
    </main>
  );
}