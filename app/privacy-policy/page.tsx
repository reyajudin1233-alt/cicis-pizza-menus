export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-amber-50 text-lg text-gray-900">
      <header className="bg-red-700 px-4 py-12 text-center text-white">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-3 text-xl">
          Cicis Pizza Menus
        </p>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-2xl font-bold text-red-800">
          Introduction
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          This Privacy Policy explains how Cicis Pizza Menus
          handles information when you visit this website.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Information You Share
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          If you contact us, we may receive your name,
          email address and any information you include
          in your message.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Cookies and Analytics
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Our website or its hosting provider may use
          cookies or collect technical information,
          such as your browser type and IP address.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Third-Party Links
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Our pages may link to other websites. Those
          websites have their own privacy policies.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-red-800">
          Policy Updates
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We may update this policy when our website
          or the services we use change.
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