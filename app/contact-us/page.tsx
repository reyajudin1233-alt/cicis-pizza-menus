export default function ContactUs() {
  return (
    <main className="min-h-screen bg-amber-50 text-lg text-gray-900">

      <header className="bg-red-700 px-4 py-12 text-center text-white">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-3 text-xl">
          Questions, feedback or menu corrections?
        </p>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-2xl font-bold text-red-800">
          Get in Touch
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          If you have questions about our menu guide,
          suggestions for the website, or notice an
          incorrect price, we would like to hear from you.
        </p>
<h2 className="mt-8 text-xl font-bold text-red-800">
  Email Us
</h2>

<p className="mt-3 text-gray-700">
  For questions, feedback or menu corrections, contact us at:
</p>

<a
  href="mailto:kalamhussain105@gmail.com"
  className="mt-2 inline-block font-semibold text-red-700 hover:underline"
>
  kalamhussain105@gmail.com
</a>
        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Website Feedback
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Please include the menu item name and restaurant
          location when reporting a price correction.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Restaurant Questions
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          This is an independent menu guide, not the
          official Cicis website. For orders, reservations
          or restaurant support, please contact your
          local Cicis restaurant directly.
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