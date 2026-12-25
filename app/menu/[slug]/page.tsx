import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { menuDetails } from "@/app/data/menu";

type MenuDetailsProps = {
  params: Promise<{ slug: string }>;
};

async function MenuDetailsContent({ params }: MenuDetailsProps) {
  const { slug } = await params;

  const item = menuDetails[slug];

  const itemName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Header */}
      <header className="bg-red-700 px-4 py-5 text-white shadow-md">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="text-2xl font-bold">
            Cicis Pizza Menus
          </Link>
        </div>
      </header>

      {/* Breadcrumb */}
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 pt-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-red-700">
          Home
        </Link>

        <span>/</span>

        <Link href="/#menu" className="hover:text-red-700">
          Menu
        </Link>

        <span>/</span>

        <span className="font-medium text-red-700">
          {itemName}
        </span>
      </nav>

      {/* Menu Details */}
      <article className="mx-auto max-w-5xl px-4 py-8">

        <h1 className="text-3xl font-extrabold text-red-800 md:text-5xl">
          {itemName}
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          {item?.description ?? "Explore this item from the Cicis menu."}
        </p>

       {/* Item Image */}
{item && (
  <div className="mt-6">
    <Image
      src={item.image}
      alt={`Cicis ${itemName}`}
      width={1000}
      height={600}
      priority
      className={`w-full rounded-xl object-cover ${
        slug === "veggie-pizza"
          ? "h-[350px] md:h-[450px]"
          : "h-auto"
      }`}
    />
  </div>
)}

        {/* Price */}
        <section className="mt-8 border-b border-gray-200 pb-6">
          <h2 className="text-2xl font-bold text-red-800">
            {itemName} Price
          </h2>

          <p className="mt-3 text-3xl font-bold text-green-700">
            {item?.price ?? "To be verified"}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Prices may vary by location.
          </p>
        </section>

        {/* Description */}
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-red-800">
            About {itemName}
          </h2>

          <p className="mt-3 text-lg leading-8 text-gray-700">
            {item?.description ?? "Menu details coming soon."}
          </p>
        </section>

        {/* Ingredients */}
        {item && (
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-red-800">
              Main Ingredients
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-6 text-lg text-gray-700">
              {item.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ */}
        {item && (
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-red-800">
              Frequently Asked Questions
            </h2>

            <h3 className="mt-4 text-lg font-semibold">
              How much is Cicis {itemName}?
            </h3>

            <p className="mt-2 leading-7 text-gray-700">
              The listed price is {item.price}. Prices may vary
              depending on the restaurant location.
            </p>
          </section>
        )}

        {/* Back to Menu */}
        <div className="mt-10 border-t border-gray-200 pt-6">
          <Link
            href="/#menu"
            className="font-semibold text-red-700 hover:underline"
          >
            ← Back to Menu
          </Link>
        </div>

      </article>

    {/* Footer */}
<footer className="mt-10 bg-slate-950 text-white">
  <div className="mx-auto max-w-6xl px-4 py-10">

    <div className="grid gap-8 md:grid-cols-3">

      <div>
        <h2 className="text-xl font-bold">
          🍕 Cicis Pizza Menus
        </h2>
        <p className="mt-3 text-sm leading-6 text-gray-300">
          Explore Cicis Pizza menu items, prices,
          deals and food options.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Quick Links
        </h3>
        <div className="flex flex-col gap-2 text-sm text-gray-300">
          <a href="/" className="hover:text-red-400">Home</a>
          <a href="/#menu" className="hover:text-red-400">Menu</a>
          <a href="/about-us" className="hover:text-red-400">
  About Us
</a>

<a href="/contact-us" className="hover:text-red-400">
  Contact Us
</a>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Disclaimer
        </h3>
        <p className="text-sm leading-6 text-gray-300">
          Prices may vary by location. This is an
          independent menu guide, not affiliated with Cicis.
        </p>
      </div>

    </div>

    <div className="mt-8 border-t border-gray-700 pt-5 text-center">
      <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} Cicis Pizza Menus
      </p>
    </div>

  </div>
</footer>
    </main>
  );
}

export default function MenuDetails({ params }: MenuDetailsProps) {
  return (
    <Suspense fallback={<p>Loading menu details...</p>}>
      <MenuDetailsContent params={params} />
    </Suspense>
  );
}