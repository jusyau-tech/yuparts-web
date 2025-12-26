export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">
            Yuparts
          </h1>
          <nav className="space-x-6 text-sm text-neutral-300">
            <a href="#" className="hover:text-white">Browse Parts</a>
            <a href="#" className="hover:text-white">Sell a Part</a>
            <a href="#" className="hover:text-white">Login</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold leading-tight max-w-3xl">
          Buy & sell car parts the smarter way
        </h2>
        <p className="text-neutral-400 mt-6 max-w-xl">
          Search thousands of new and used automotive parts by vehicle, category, or brand.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-md font-medium">
            Browse Parts
          </button>
          <button className="border border-neutral-700 px-6 py-3 rounded-md text-neutral-300">
            Sell Your Parts
          </button>
        </div>
      </section>

      {/* Vehicle Selector */}
      <section className="bg-neutral-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-xl font-semibold mb-8">
            Find parts for your vehicle
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select className="bg-neutral-800 p-4 rounded-md">
              <option>Make</option>
            </select>
            <select className="bg-neutral-800 p-4 rounded-md">
              <option>Model</option>
            </select>
            <select className="bg-neutral-800 p-4 rounded-md">
              <option>Year</option>
            </select>
            <select className="bg-neutral-800 p-4 rounded-md">
              <option>Category</option>
            </select>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-semibold mb-10">
          Popular categories
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Engines & Drivetrain",
            "Wheels & Tyres",
            "Brakes & Suspension",
            "Interior",
            "Exterior",
            "Electronics",
            "Performance",
            "Motorcycle Parts",
          ].map((cat) => (
            <div
              key={cat}
              className="bg-neutral-900 p-6 rounded-lg border border-neutral-800 hover:border-neutral-600 cursor-pointer"
            >
              <p className="font-medium">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 py-10 text-center text-neutral-500 text-sm">
        © {new Date().getFullYear()} Yuparts. All rights reserved.
      </footer>
    </main>
  );
}
