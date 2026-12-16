const BETA_FORM_URL =
  "https://docs.google.com/forms/d/1HMmlVgNwQaXCXv1a4vzKamCsj_Zcd9MP9ZsAMSGzU3U/viewform";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-8 rounded-[2rem] bg-[#103D36] px-6 py-10 text-[#fff7e5] sm:px-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#ffdb74]">First Flock · iPhone &amp; Android</p>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Got a bird photo you can’t ID?
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">Dig into your camera roll and try to stump Wobbly. Explore bird IDs by photo or sound, then collect cards for the birds you find.</p>
          <p className="mt-4 leading-relaxed">Join our iPhone or Android beta. Try a few birds, tell us where you got stuck and help shape the next update. Beginners welcome.</p>
          <a href="#beta"
            className="mt-7 inline-flex rounded-2xl bg-[#ffdb74] px-6 py-4 font-bold text-[#103D36] transition hover:bg-white">
            Join the First Flock
          </a>
          <p className="mt-3 text-sm text-[#d7e7dc]">Select iOS or Android on the interest form. We’ll email invitations separately as spots open.</p>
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
        <div id="beta" tabIndex={-1} className="scroll-mt-6 rounded-3xl bg-[#e5f1df] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">Pick your beta</h2>
          <h3 className="mt-5 text-lg font-bold">iPhone · Apple TestFlight</h3>
          <p className="mt-1 leading-relaxed">Choose iOS on the signup form. When your invitation arrives, open it on your iPhone and follow the steps to install the beta with TestFlight.</p>
          <h3 className="mt-5 text-lg font-bold">Android · Google Play</h3>
          <p className="mt-1 leading-relaxed">Choose Android and use the email you use for Google Play. We’re looking for 25 testers who can stay enrolled for 14 days after opting in.</p>
          <p className="mt-2 text-sm leading-relaxed">Already an internal tester? Wait for a closed-test invitation before leaving the internal test.</p>
          <div className="mt-5 border-t border-[#103D36]/20 pt-4 text-sm leading-relaxed">
            <p>We use Google Forms to collect your email and platform so we can follow up about the beta. Joining the list doesn’t enroll you in a test.</p>
            <p className="mt-2">Everything else is optional. Please skip exact locations and nest sites. <a href="/privacy#beta-signup" className="font-semibold underline underline-offset-4">Signup privacy</a></p>
          </div>
          <a href={BETA_FORM_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-2xl bg-[#103D36] px-5 py-3 font-bold text-white">Open signup form ↗</a>
          <p className="mt-3 text-sm leading-relaxed">Having trouble with Google Forms? <a href="mailto:admin@letsgobird.com?subject=First%20Flock%20beta%20request" className="font-semibold underline underline-offset-4">Email us instead</a> with iPhone or Android. For Android, use your Google Play email.</p>
        </div>
      </section>

      <section className="rounded-[2rem] bg-[#06272D] px-4 py-9 text-white sm:p-10">
        <p className="text-center font-mono text-sm uppercase tracking-widest text-[#CBFF38]">Inside the Birdex</p>
        <h2 className="mt-3 text-center font-display text-2xl font-bold sm:text-4xl">Meet the birds behind the cards</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-[#C9E7E3]">See a first find, a familiar visitor and a mystery worth a second look. These previews use sample scores.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-4">
          {[
            { image: "norcar", bird: "Northern Cardinal", label: "First find", detail: "96% confidence", credit: "Public domain", url: "https://www.inaturalist.org/observations/334121116", license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
            { image: "blujay", bird: "Blue Jay", label: "Repeat visitor", detail: "89% confidence, blue tier", credit: "Rhododendrites", url: "https://commons.wikimedia.org/wiki/File:Blue_jay_in_PP_(30960).jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
            { image: "bkcchi", bird: "Black-capped Chickadee", label: "Possible match", detail: "42% confidence, send for review", credit: "Blake Ross", url: "https://www.inaturalist.org/observations/93952311", license: "CC BY", terms: "https://creativecommons.org/licenses/by/4.0/" },
          ].map(card => (
            <figure key={card.image} className="mx-auto w-full max-w-xs">
              <img src={`/birdex/${card.image}.webp`} width={720} height={1152} loading="lazy"
                alt={`${card.bird} Birdex preview, ${card.detail}`} className="block h-auto w-full motion-safe:transition-transform motion-safe:hover:-translate-y-1" />
              <figcaption className="mt-4 text-center">
                <strong>{card.label}</strong>
                <p className="mt-1 text-xs leading-relaxed text-[#C9E7E3]">
                  <a href={card.url} className="underline">{card.credit}</a> · <a href={card.terms} className="underline">{card.license}</a> · Cropped
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-[#ffdb74] p-8 text-center text-[#103D36]">
        <h2 className="font-display text-2xl font-bold">What’s hiding in your camera roll?</h2>
        <p className="my-4">Bring your mystery bird to the First Flock on iPhone or Android.</p>
        <a href="#beta" className="inline-flex rounded-2xl bg-[#103D36] px-6 py-3 font-bold text-white hover:underline">Sign up for the beta</a>
      </section>
    </>
  );
}
