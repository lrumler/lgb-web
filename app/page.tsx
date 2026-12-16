const BETA_FORM_URL =
  "https://docs.google.com/forms/d/1HMmlVgNwQaXCXv1a4vzKamCsj_Zcd9MP9ZsAMSGzU3U/viewform";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-8 rounded-[2rem] bg-[#103D36] px-6 py-10 text-[#fff7e5] sm:px-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#ffdb74]">First Flock · Android beta</p>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Got a bird photo you can’t ID?
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">Dig into your camera roll and try to stump Wobbly. Explore bird IDs by photo or sound, then collect cards for the birds you find.</p>
          <p className="mt-4 leading-relaxed">We’re looking for 25 Android testers to stay enrolled for 14 days, try a few birds and tell us what surprised them. Beginners welcome.</p>
          <a href={BETA_FORM_URL} target="_blank" rel="noopener noreferrer"
            className="mt-7 inline-flex rounded-2xl bg-[#ffdb74] px-6 py-4 font-bold text-[#103D36] transition hover:bg-white">
            Join the First Flock
          </a>
          <p className="mt-3 text-sm text-[#d7e7dc]">Choose Android on the interest form. We’ll email invitations separately. On iPhone? Select iOS for future openings.</p>
        </div>
        <div className="mx-auto w-full max-w-80 rounded-full bg-[#fff7e5] lg:max-w-md">
          <img src="/first-flock.png" alt="Wobbly flying toward you with wings spread" width={448} height={448} className="w-full" />
        </div>
      </section>

      <section className="grid items-center gap-10 py-14 lg:grid-cols-2">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-primary">Built in Maine, together</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight">One bird you know. One you don’t.</h2>
          <p className="mt-5 text-lg leading-relaxed">That’s your first challenge. Start with a familiar face at the feeder. Then try that mystery bird from last summer. How close did we get?</p>
          <p className="mt-4 leading-relaxed">If you know your birds, tell us which ID we missed. If you’re new to birding, tell us where you got stuck. Both help us decide what to fix next.</p>
          <p className="mt-5 font-semibold">Lucas · Founder, Let’s Go Bird</p>
        </div>
          {/* BIRD CARD GRID */}
          <div className="flex flex-col items-center gap-3 lg:items-end">
            <div className="grid w-full max-w-md grid-cols-2 gap-4">
              {[
                {
                  name: "American Robin",
                  photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/113648392/large.jpeg",
                  credit: "Sam Kieschnick",
                },
                {
                  name: "Bald Eagle",
                  photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/339495369/large.jpg",
                  credit: "Matt Felperin",
                },
                {
                  name: "Barred Owl",
                  photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/29178693/large.jpg",
                  credit: "Owen Strickland",
                },
                {
                  name: "Black-capped Chickadee",
                  photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/155785827/large.jpg",
                  credit: "Blake Ross",
                },
              ].map((bird) => (
                <div
                  key={bird.name}
                  className="overflow-hidden rounded-2xl border border-border bg-muted shadow-soft transition hover:scale-105"
                >
                  <div className="px-4 pt-3 pb-2">
                    <p className="text-center text-[9px] font-semibold uppercase tracking-[0.15em] text-muted-fg">
                      Have you seen this bird?
                    </p>
                  </div>
                  <div className="px-3">
                    <img
                      src={bird.photo}
                      alt={bird.name}
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                  </div>
                  <div className="px-4 pt-2.5 pb-3">
                    <p className="text-center text-xs font-semibold text-fg">
                      {bird.name}
                    </p>
                    <p className="mt-1 text-center text-[11px] text-muted-fg">
                      &copy; {bird.credit} &middot; CC BY
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="max-w-md text-center text-xs leading-relaxed text-muted-fg">
              Species photos &copy; their respective photographers via iNaturalist &middot; CC BY. Used with attribution.
            </p>
          </div>
      </section>

      <section className="rounded-3xl bg-[#ffdb74] p-8 text-center text-[#103D36]">
        <h2 className="font-display text-2xl font-bold">Ready to test with us?</h2>
        <p className="my-4">Joining the interest list takes a minute. Your two weeks start when you opt in on Google Play.</p>
        <a href={BETA_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-2xl bg-[#103D36] px-6 py-3 font-bold text-white hover:underline">Sign up for the beta</a>
      </section>
    </>
  );
}
