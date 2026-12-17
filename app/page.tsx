import "./home.css";

const BETA_FORM_URL =
  "https://docs.google.com/forms/d/1HMmlVgNwQaXCXv1a4vzKamCsj_Zcd9MP9ZsAMSGzU3U/viewform";

const FEATURES = [
  { image: "capture", width: 720, height: 815, title: "Find a bird", alt: "Actual iOS Capture screen with Snapshot, Live Listen and Wobbly’s record button", description: "Take a photo, capture a short video, or listen for a call. Not sure about an ID? Ask for a second look." },
  { image: "bird-school", width: 720, height: 644, title: "Unlock your adventure", alt: "Actual iOS field notes and Wobbly’s Bird School entry", description: "Fill your Field Book with real birds, practice with Wobbly, and work toward field expedition stamps at your own pace." },
  { image: "social", width: 720, height: 989, title: "Find your flock", alt: "Actual iOS Social page with friends, activity, leaderboard and challenges", description: "Discover with friends, share your finds, and explore challenges together." },
];

export default function Home() {
  return (
    <div className="lgb-home" id="top">
      <section className="lgb-hero" aria-labelledby="hero-title">
        <div className="lgb-hero-copy">
          <p className="lgb-eyebrow">First Flock · iPhone &amp; Android</p>
          <h1 id="hero-title">Look up.<br />Listen.<br /><span>Discover.</span></h1>
          <p className="lgb-lede">There’s a whole world of birds waiting to be found. Identify birds by sight and sound, unlock your Field Book, and see what’s next with Wobbly.</p>
          <p className="lgb-sub">Got a bird photo you can’t ID? Bring it to our beta, tell us what worked, and help build Let’s Go Bird together.</p>
          <a className="lgb-btn" href="#beta">Join the First Flock <span aria-hidden="true">→</span></a>
          <p className="lgb-mini">Choose iPhone or Android. Invitations are sent separately as spots open.</p>
        </div>
        <figure className="lgb-hero-art">
          <div className="lgb-device">
            <img src="/app-screens/field-book.webp" width={840} height={990} alt="Actual iOS Field Book showing personal species collection progress and the Trail Chorus field expedition stamp" fetchPriority="high" />
          </div>
          <img className="lgb-hero-wobbly" src="/first-flock.png" width={448} height={448} alt="Wobbly, our birding companion" />
          <figcaption>Actual iOS beta · example personal Field Book</figcaption>
        </figure>
      </section>

      <section className="lgb-feature-section" aria-labelledby="inside">
        <div className="lgb-section-heading">
          <h2 id="inside">Your next discovery<br />starts anywhere.</h2>
          <p>At the feeder, on a walk, or on a rainy afternoon. Make each encounter part of your own birding adventure.</p>
        </div>
        <div className="lgb-examples">
          {FEATURES.map(feature => (
            <figure key={feature.image} className="lgb-example">
              <div className="lgb-example-image">
                <img src={`/app-screens/${feature.image}.webp`} alt={feature.alt} width={feature.width} height={feature.height} loading="lazy" />
              </div>
              <figcaption>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="lgb-examples-note">Real app screen excerpts from the iOS beta. Personal progress and available features may vary as we test and improve.</p>
      </section>

      <section className="lgb-winter-feature" aria-labelledby="winter-title">
        <figure className="lgb-winter-screen">
          <img src="/app-screens/winter-watch.webp" width={720} height={944} alt="Actual iOS Maine Winter Watch with three target species and session-only observation progress" loading="lazy" />
        </figure>
        <div>
          <h2 id="winter-title">Make wonder a daily habit.</h2>
          <p>Take on a Maine Winter Watch from a window or sheltered yard, or practice bird clues with Wobbly’s Bird School when the weather keeps you inside.</p>
          <p>Learn, explore, and come back whenever you’re ready.</p>
          <div className="lgb-inline-note">
            <strong>Real discoveries count.</strong>
            <p>Practice stays separate from saved sightings. A model match is a suggestion, not proof of a species or its presence.</p>
          </div>
        </div>
      </section>

      <section className="lgb-beta-section" id="beta" tabIndex={-1}>
        <div>
          <p className="lgb-eyebrow">Built in Maine, together</p>
          <h2>One bird you know.<br />One you don’t.</h2>
          <p>Start with a familiar face at the feeder. Then try that mystery bird from last summer. How close did we get?</p>
          <p>If you know your birds, tell us which ID we missed. If you’re new, tell us where you got stuck. Both help us decide what to fix next.</p>
          <p className="lgb-founder">Lucas · Founder, Let’s Go Bird</p>
        </div>
        <div className="lgb-signup">
          <h2>Pick your beta</h2>
          <h3>iPhone · Apple TestFlight</h3>
          <p>Choose iOS on the signup form. When your invitation arrives, open it on your iPhone and follow the steps to install the beta with TestFlight.</p>
          <h3>Android · Google Play</h3>
          <p>Choose Android and use the email you use for Google Play. We’re looking for 25 testers who can stay enrolled for 14 days after opting in.</p>
          <p className="lgb-fine">Already an internal tester? Wait for a closed-test invitation before leaving the internal test.</p>
          <hr />
          <p className="lgb-fine">We use Google Forms to collect your email and platform so we can follow up about the beta. Joining the list doesn’t enroll you in a test.</p>
          <p className="lgb-fine">Everything else is optional. Please skip exact locations and nest sites. <a href="/privacy#beta-signup">Signup privacy</a></p>
          <a className="lgb-btn" href={BETA_FORM_URL} target="_blank" rel="noopener noreferrer">Open signup form ↗</a>
          <p className="lgb-fallback">Having trouble with Google Forms? <a href="mailto:admin@letsgobird.com?subject=First%20Flock%20beta%20request">Email us instead</a> with iPhone or Android. For Android, use your Google Play email.</p>
        </div>
      </section>
    </div>
  );
}
