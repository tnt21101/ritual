export default function RitualLandingPage() {
  const benefits = [
    {
      title: "Premium coffee first",
      text: "100% Colombian Arabica, medium roast, smooth and balanced. Built to taste like real specialty coffee, not a protein shake pretending to be one.",
    },
    {
      title: "20g whey protein",
      text: "A simple daily upgrade that fits into the coffee ritual people already have instead of asking them to build a new habit from scratch.",
    },
    {
      title: "Fast, clean, repeatable",
      text: "Scoop, hot water, stir, drink. Minimal friction, premium feel, and easy everyday use at home, work, or on the go.",
    },
  ];

  const steps = [
    "Add one scoop to your mug",
    "Pour in hot water",
    "Stir and enjoy your morning ritual",
  ];

  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#171717]">
      {/* HERO */}
      <section className="relative border-b border-black/5">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
              Your protein,
              <br />
              in your coffee.
            </h1>
            <p className="mt-6 text-lg text-black/70 max-w-xl">
              Premium medium roast coffee with 20g whey protein. Built for the ritual people never skip.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-2xl bg-black px-6 py-4 text-white">Join waitlist</button>
              <button className="rounded-2xl border px-6 py-4">Learn more</button>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/images/ritual-hero.jpg"
              alt="Ritual coffee pouch on kitchen counter"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* LIFESTYLE STRIP */}
      <section className="grid md:grid-cols-3 gap-4 px-6 py-10 max-w-7xl mx-auto">
        <img src="/images/ritual-lifestyle-1.jpg" className="rounded-2xl" />
        <img src="/images/ritual-lifestyle-2.jpg" className="rounded-2xl" />
        <img src="/images/ritual-lifestyle-3.jpg" className="rounded-2xl" />
      </section>

      {/* BENEFITS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-semibold mb-10">
          Built for real coffee drinkers
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="bg-white p-6 rounded-2xl border">
              <h3 className="text-xl font-medium">{b.title}</h3>
              <p className="mt-3 text-black/70">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT + USE */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <img
          src="/images/ritual-scoop.jpg"
          className="rounded-3xl shadow-md"
        />

        <div>
          <h2 className="text-4xl font-semibold">Simple by design</h2>
          <div className="mt-6 space-y-4">
            {steps.map((step, i) => (
              <div key={step} className="flex gap-4 items-center">
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm">
                  {i + 1}
                </div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSE-UP */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <img
          src="/images/ritual-coffee-close.jpg"
          className="rounded-3xl shadow-lg"
        />
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-black text-white rounded-3xl p-10">
          <h2 className="text-3xl font-semibold">Be first when RITUAL drops</h2>
          <div className="mt-6 flex gap-4">
            <input
              placeholder="Email"
              className="flex-1 px-4 py-3 rounded-xl text-black"
            />
            <button className="bg-white text-black px-6 py-3 rounded-xl">
              Join
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
