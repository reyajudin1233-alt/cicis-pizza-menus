import { menuCategories, getMenuSlug } from "./data/menu";
const pizzaPrices: Record<string, string> = {
  "Cheese Pizza": "$7.99",
  "Pepperoni Pizza": "$7.99",
  "Sausage Pizza": "$7.99",
  "Supreme Pizza": "$10.99",
  "Veggie Pizza": "$10.99",
  "Buffalo Chicken Pizza": "$8.99",
  "Mac & Cheese Pizza": "$8.99",
  "BBQ Pork Pizza": "$8.99",
    "Baked Pasta": "$5.99",
  "Pasta with Marinara Sauce": "$4.99",
"Pasta with Alfredo Sauce": "$4.99",
"Hot Buffalo Wings": "$7.99",
"Mild Buffalo Wings": "$7.99",
"Honey BBQ Wings": "$7.99",
"Garlic Parmesan Wings": "$7.99",
"Lemon Pepper Wings": "$7.99",
"Naked Wings": "$7.99",
"Side Salad": "$4.99",
"Garlic Cheesy Bread": "$6.99",
"Pepperoni Poppers": "$5.99",
"Jalapeño Poppers": "$5.99",
"Cinnamon Rolls": "$6.99",
"Fudge Brownies": "$6.99",
"Apple Dessert": "$7.99",
"20oz Drink": "$2.19",
"Bottled Water": "$1.69",
"Drink Pack": "$9.99",
};



export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50 text-gray-900">

     {/* Header */}
<header className="bg-red-700 text-white shadow-md">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">

   <p className="text-3xl font-bold">
      Cicis Pizza Menus
    </p>
<details className="group relative md:hidden">
  <summary className="flex cursor-pointer list-none items-center justify-end text-3xl text-white [&::-webkit-details-marker]:hidden">
    <span className="group-open:hidden">☰</span>
    <span className="hidden group-open:inline">✕</span>
  </summary>

  <div className="mt-3 flex flex-col gap-2 rounded-lg bg-red-800 p-3 text-white">
    <a href="/" className="rounded px-3 py-2 hover:bg-red-700">Home</a>
    <a href="/#menu" className="rounded px-3 py-2 hover:bg-red-700">Menu</a>
    <a href="/#buffet-prices" className="rounded px-3 py-2 hover:bg-red-700">Buffet Prices</a>
    <a href="/#to-go" className="rounded px-3 py-2 hover:bg-red-700">To-Go Menu</a>
    <a href="/#deals" className="rounded px-3 py-2 hover:bg-red-700">Deals</a>
  </div>
</details>
    <nav className="hidden text-lg font-semibold md:flex md:flex-wrap md:gap-5">
      <a href="/" className="hover:underline">
        Home
      </a>

      <a href="#menu" className="hover:underline">
        Menu
      </a>

      <a href="#buffet-prices" className="hover:underline">
        Buffet Prices
      </a>

      <a href="#to-go-menu" className="hover:underline">
        To-Go Menu
      </a>

      <a href="#deals" className="hover:underline">
        Deals
      </a>
    </nav>

  </div>
</header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-800 via-red-700 to-red-950 px-4 py-20 text-white md:py-28">

        <div className="mx-auto max-w-6xl text-center">

          <span className="inline-block rounded-full bg-yellow-400/20 px-5 py-2 text-yellow-300">
            🍕 Menu & Price Guide
          </span>

          <h1 className="mt-6 text-4xl font-extrabold md:text-6xl lg:text-7xl">
            Cicis Pizza Menu
            <span className="block text-yellow-400">
              with Prices
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-red-50">
            Explore the Cicis Pizza menu with prices,
            including pizza, pasta, wings, salads,
            sides, desserts and drinks.
          </p>

          <a
            href="#menu"
            className="mt-8 inline-block rounded-xl bg-yellow-400 px-8 py-4 text-lg font-bold text-red-950 hover:bg-yellow-300"
          >
            View Full Menu ↓
          </a>

        </div>
      </section>

      {/* Menu Categories */}
      <section
        id="menu"
        className="mx-auto max-w-6xl px-4 py-16"
      >

        <h2 className="text-center text-3xl font-bold text-red-800 md:text-4xl">
          Explore Cicis Pizza Menu
        </h2>

        <p className="mt-3 text-center text-gray-600">
          Browse menu categories and food items.
        </p>

        {menuCategories.map((category) => (

          <div
  key={category.name}
  id={category.name.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")}
  className="mt-12 scroll-mt-6"
>
          

            <h3 className="mb-6 border-b-2 border-red-700 pb-3 text-2xl font-bold text-red-800">
              {category.icon} {category.name}
            </h3>

           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {category.items.map((item) => (

                <article
                  key={item}
                  className="flex flex-col rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-md"
                >
{item === "Drink Pack" ? (
  <img
    src="/images/drink-pack.png"
    alt="Cicis Drink Pack"
    className="mb-4 h-36 w-full rounded-xl object-contain"
  />
) : item === "Bottled Water" ? (
  <img
    src="/images/bottled-water-new.png"
    alt="Cicis Bottled Water"
    className="mb-4 h-36 w-full rounded-xl object-contain"
  />
) : item === "20oz Drink" ? (
  <img
    src="/images/20oz-drink.png"
    alt="Cicis 20oz Drink"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Apple Dessert" ? (
  <img
    src="/images/apple-dessert.png"
    alt="Cicis Apple Dessert"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Fudge Brownies" ? (
  <img
    src="/images/fudge-brownies.png"
    alt="Cicis Fudge Brownies"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Cinnamon Rolls" ? (
  <img
    src="/images/cinnamon-rolls-new.png"
    alt="Cicis Cinnamon Rolls"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Jalapeño Poppers" ? (
  <img
    src="/images/jalapeno-poppers.png"
    alt="Cicis Jalapeño Poppers"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Pepperoni Poppers" ? (
  <img
    src="/images/pepperoni-poppers-new.png"
    alt="Cicis Pepperoni Poppers"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Garlic Cheesy Bread" ? (
  <img
    src="/images/garlic-cheesy-bread.png"
    alt="Cicis Garlic Cheesy Bread"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Side Salad" ? (
  <img
    src="/images/side-salad-new.png"
    alt="Cicis Side Salad"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Naked Wings" ? (
  <img
    src="/images/naked-wings-new.png"
    alt="Cicis Naked Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Lemon Pepper Wings" ? (
  <img
    src="/images/lemon-pepper-wings-new.png"
    alt="Cicis Lemon Pepper Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Garlic Parmesan Wings" ? (
  <img
    src="/images/garlic-parmesan-wings.png"
    alt="Cicis Garlic Parmesan Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Honey BBQ Wings" ? (
  <img
    src="/images/honey-bbq-wings.png"
    alt="Cicis Honey BBQ Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Mild Buffalo Wings" ? (
  <img
    src="/images/mild-buffalo-wings-new.png"
    alt="Cicis Mild Buffalo Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Hot Buffalo Wings" ? (
  <img
    src="/images/hot-buffalo-wings-new.png"
    alt="Cicis Hot Buffalo Wings"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : 
   item === "Pasta with Alfredo Sauce" ? (
  <img
    src="/images/pasta-alfredo-new.png"
    alt="Cicis Pasta with Alfredo Sauce"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Pasta with Marinara Sauce" ? (
  <img
    src="/images/pasta-marinara-s.png"
    alt="Cicis Pasta with Marinara Sauce"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />

) : item === "Baked Pasta" ? (
  <img
    src="/images/Baked-pasta-new.png"
    alt="Cicis Baked Pasta"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
  
) : item === "Cheese Pizza" ? (
  <img
    src="/images/cheese-pizza.png"
    alt="Cheese Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Pepperoni Pizza" ? (
  <img
    src="/images/pepperoni-pizza.png"
    alt="Pepperoni Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
   />
) : item === "Sausage Pizza" ? (
  <img
    src="/images/sausage-pizza.png"
    alt="Cicis Sausage Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : item === "Supreme Pizza" ? (
  <img
    src="/images/supreme-pizza-new.png"
    alt="Cicis Supreme Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
  ) : item === "Veggie Pizza" ? (
  <img
    src="/images/veggie-pizza.png"
    alt="Cicis Veggie Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
  ) : item === "Buffalo Chicken Pizza" ? (
  <img
    src="/images/buffalo-chicken-pizza-new.png"
    alt="Cicis Buffalo Chicken Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
  ) : item === "Mac & Cheese Pizza" ? (
  <img
    src="/images/mac-cheese-pizza-new.png"
    alt="Cicis Mac & Cheese Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
  ) : item === "BBQ Pork Pizza" ? (
  <img
    src="/images/bbq-pork-pizza-new.png"
    alt="Cicis BBQ Pork Pizza"
    className="mb-4 h-36 w-full rounded-xl object-cover"
  />
) : (
  
  <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-amber-50">
    🍕
  </div>
)}


                  <h4 className="mb-4 text-lg font-bold">
                    {item}
                  </h4>

                  <p className="mb-4 rounded-full bg-yellow-400 px-3 py-2 font-bold text-red-950">
  Price: {pizzaPrices[item] || "To be verified"}
</p>
{category.name === "Pizza Menu" && (
  <a
    href="https://drivethruindex.com/restaurants/us/mo/liberty/cicis-pizza-73362"
    target="_blank"
    rel="noopener noreferrer"
    className="mb-4 block text-sm text-blue-600 underline"
  >
    View Price Source
  </a>
)}
{category.name === "Pizza Menu" && (
  <p className="mb-4 text-sm text-gray-600">
    Medium pizza · Liberty, Missouri
  </p>
)}
                  <a
                   href={`/menu/${getMenuSlug(item)}`}
                    className="mt-auto rounded-full border-2 border-red-700 px-4 py-2 font-semibold text-red-800 hover:bg-red-700 hover:text-white"
                  >
                    View Details
                  </a>

                </article>

              ))}

            </div>
          </div>

        ))}

      </section>

      {/* Buffet and Deals */}
      <section id="buffet-prices" className="bg-white px-4 py-12">

        <div className="mx-auto max-w-6xl space-y-8">

          <div>
            <h2 className="text-2xl font-bold text-red-800">
  Cicis Buffet Prices
</h2>

<p className="mt-2 text-gray-700">
  Buffet prices may vary by location.
  Check your local restaurant for current prices.
</p>

<div className="mt-4 overflow-x-auto">
  <table className="w-full border-collapse bg-white">
    <thead>
      <tr className="bg-red-700 text-white">
        <th className="border p-3 text-left">Buffet Type</th>
        <th className="border p-3 text-left">Price</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td className="border p-3">Adult Buffet</td>
        <td className="border p-3">From $9.99</td>
      </tr>

      <tr className="bg-amber-50">
        <td className="border p-3">Kids Buffet</td>
        <td className="border p-3">From $5.99</td>
      </tr>
    </tbody>
  </table>
</div>
          </div>

          <div>
          <h2 className="text-2xl font-bold text-red-800">
 <div id="to-go-menu">
  <h2 className="text-2xl font-bold text-red-800">
    Cicis To-Go Menu
  </h2>

  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
    <h3 className="text-lg font-semibold text-red-800">
      Takeout Options
    </h3>

   <div className="mt-4 space-y-3">
  {[
    {
      name: "Value Pack #1",
      price: "$19.99",
      description:
        "2 large one-topping pizzas and 1 small side.",
    },
    {
      name: "Value Pack #2",
      price: "$25.99",
      description:
        "2 giant one-topping pizzas and 1 small side.",
    },
    {
      name: "Value Pack #3",
      price: "$17.99",
      description:
        "2 medium one-topping pizzas and 1 small side.",
    },
    {
  name: "Side Salad",
  price: "$4.99",
  description:
    "Small salad with lettuce, tomatoes, croutons and your choice of dressing.",
},
    {
  name: "Baked Pasta",
  price: "$4.99",
  description: "Pasta baked with sauce and melted cheese.",
},
    {
  
  name: "Piezilla",
  price: "$49.99",
  description:
    "28-inch pizza with 64 party-cut slices, serving around 15 people. Pickup only.",

},
  ].map((item) => (
    <div
      key={item.name}
      className="flex justify-between gap-4 rounded-lg bg-white p-3"
    >
      <div>
        <span className="font-semibold">{item.name}</span>

        {"description" in item && (
          <p className="mt-1 text-sm text-gray-600">
            {item.description}
          </p>
        )}
      </div>

      <span className="font-semibold text-red-800">
        {item.price}
      </span>
    </div>
  ))}

  <p className="text-sm text-gray-600">
    Side choices include garlic cheesy bread, cinnamon rolls
    or brownies.
  </p>
</div>

    <p className="mt-4 text-sm text-gray-600">
      Prices and availability may vary by location.
    </p>
  </div>
</div>
  Cicis Deals & Coupons
</h2>

<div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
  <h3 className="text-lg font-semibold text-red-800">
    Deals & Special Offers
  </h3>

  <p className="mt-2 text-gray-700">
  Mix &amp; Match: $9.99. Choose any two different
  items: personal pizza, boneless wings, baked pasta,
  side salad or garlic cheesy bread.
</p>

<p className="mt-2 text-sm text-gray-600">
  Choose two different items. Prices and offers may
  vary by location.
</p>
</div>
          </div>

          <div>
            <h2 id="deals" className="text-2xl font-bold text-red-800">
  Frequently Asked Questions
</h2>

<details className="mt-4 rounded-lg border bg-white p-4">
  <summary className="cursor-pointer font-semibold">
    Do Cicis prices vary by location?
  </summary>

  <p className="mt-2 text-gray-700">
    Yes. Check your local Cicis restaurant for current prices.
  </p>
</details>

<details className="mt-4 rounded-lg border bg-white p-4">
  <summary className="cursor-pointer font-semibold">
    Does Cicis offer a pizza buffet?
  </summary>

  <p className="mt-2 text-gray-700">
    Yes, many Cicis locations offer an all-you-can-eat pizza buffet.
  </p>
</details>

<details className="mt-4 rounded-lg border bg-white p-4">
  <summary className="cursor-pointer font-semibold">
    Can I order Cicis pizza to go?
  </summary>

  <p className="mt-2 text-gray-700">
    Yes, takeout options are available at participating locations.
  </p>
</details>

<details className="mt-4 rounded-lg border bg-white p-4">
  <summary className="cursor-pointer font-semibold">
    What food is available at Cicis?
  </summary>

  <p className="mt-2 text-gray-700">
    Cicis offers pizza, pasta, wings, salads, desserts and
    other menu items depending on the location.
  </p>
</details>Varies by location
          </div>

        </div>

      </section>

    {/* Professional Footer */}
<footer className="mt-16 bg-gray-950 text-white">

  {/* Red Top Border */}
  <div className="h-1 bg-red-600"></div>

  <div className="mx-auto max-w-6xl px-5 py-12">

    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

      {/* Website Information */}
      <div>
        <h2 className="mb-4 text-3xl font-bold text-red-500">
          Cicis Pizza Menus
        </h2>

        <p className="text-lg leading-8 text-gray-300">
          Your independent guide to the Cicis Pizza menu,
          including pizza prices, buffet options, pasta,
          wings, desserts, drinks, and special offers.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="mb-5 text-2xl font-bold">
          Quick Links
        </h2>

        <ul className="space-y-3 text-lg text-gray-300">

          <li>
            <a href="/" className="hover:text-red-400">
              Home
            </a>
          </li>

          <li>
            <a href="/#menu" className="hover:text-red-400">
              Explore Full Menu
            </a>
          </li>

          <li>
  <a href="/about-us" className="hover:text-red-400">
    About Us
  </a>
</li>

<li>
  <a href="/contact-us" className="hover:text-red-400">
    Contact Us
  </a>
</li>

        </ul>
      </div>

      {/* Menu Categories */}
      <div>
        <h2 className="mb-5 text-2xl font-bold">
          Menu Categories
        </h2>

      <ul className="space-y-3 text-lg text-gray-300">
 <li>
  <a href="/#salad-menu" className="hover:text-white hover:underline">
    Salad Menu
  </a>
</li>
<li>
  <a href="/#sides-menu" className="hover:text-white hover:underline">
    Sides Menu
  </a>
</li>
<li>
  <a href="/#desserts-menu" className="hover:text-white hover:underline">
    Desserts Menu
  </a>
</li>
<li>
  <a href="/#drinks-menu" className="hover:text-white hover:underline">
    Drinks Menu
  </a>
</li>
 <li>
  <a href="/#desserts-menu" className="hover:text-white hover:underline">
    Desserts Menu
  </a>
</li>
</ul>
      </div>

      {/* Legal Information */}
      <div>
        <h2 className="mb-5 text-2xl font-bold">
          Legal Information
        </h2>

        <ul className="space-y-3 text-lg text-gray-300">

          <li>
            <a
              href="/privacy-policy"
              className="hover:text-red-400"
            >
              Privacy Policy
            </a>
          </li>

          <li>
            <a
              href="/terms-and-conditions"
              className="hover:text-red-400"
            >
              Terms & Conditions
            </a>
          </li>

          <li>
            <a
              href="/disclaimer"
              className="hover:text-red-400"
            >
              Disclaimer
            </a>
          </li>

        </ul>
      </div>

    </div>

    {/* Bottom Footer */}
    <div className="mt-10 border-t border-gray-700 pt-6">

      <div className="flex flex-col items-center justify-between gap-3 md:flex-row">

        <p className="text-lg text-gray-400">
  © Cicis Pizza Menus. All rights reserved.
</p>

        <a
          href="#"
          className="text-lg font-semibold text-red-400 hover:text-red-300"
        >
          ↑ Back to Top
        </a>

      </div>

      <p className="mt-3 text-base leading-7 text-gray-400">
        Cicis Pizza Menus is an independent informational
        website and is not affiliated with or endorsed by
        Cicis. Menu prices and item availability may vary
        by location.
      </p>

    </div>

  </div>

</footer>

    </main>
  );
}