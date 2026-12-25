import { createRoot } from 'react-dom/client';
import Home from '../components/disk-home';
import { initialProjects } from '../lib/project-content';
import './detail.css';
const photo = location.pathname.replace(/\/$/, '') === '/photography';
if (photo) document.title = 'Riki Pangestu Aji — Photography';
const slug = location.pathname.split('/')[2];
const coffee = slug === 'caffeine-tracker';
const selected = initialProjects.find((p) => p.slug === slug);
const mail = 'mailto:rikipangestua@gmail.com';
function Detail() {
  const name = selected?.name ?? 'Caffeine Tracker App';
  document.title = name + ' — Riki Pangestu Aji';
  return (
    <main className="story">
      <aside>
        <a
          className="back"
          aria-label="Back to selected project"
          href={'/#' + slug}
        >
          ←
        </a>
        <h1>{name}</h1>
        <div>
          <small>Scope of work</small>
          {selected?.scope ?? '0 → 1, UX Research, Product Design, Development'}
        </div>
        <div>
          <small>Role</small>
          {selected?.role ?? 'Product Design, App Development'}
        </div>
        {coffee && (
          <div className="intro">
            <p>
              Coffee had become part of my daily routine. One cup in the
              morning, sometimes another after lunch.
            </p>
            <p>
              I could remember how many cups I’d had, but I had no idea how much
              caffeine that added up to.
            </p>
            <p>
              That led me to one question. What if tracking caffeine could feel
              as simple as counting drinks?
            </p>
          </div>
        )}
        <nav>
          <a href={mail}>Contact me　↗</a>
          <a href={mail + '?subject=CV%20request'}>Request CV</a>
        </nav>
      </aside>
      <article>
        {coffee ? (
          <Coffee />
        ) : (
          <>
            <h2>{name}</h2>
            <p>
              {selected?.scope} · {selected?.role}
            </p>
            <img className="plain" src="/images/portfolio-disk.png" alt="" />
            <a
              href={
                mail +
                '?subject=' +
                encodeURIComponent(name + ' project walkthrough')
              }
            >
              Request a project walkthrough ↗
            </a>
          </>
        )}
      </article>
    </main>
  );
}
function Coffee() {
  return (
    <>
      <h2>Context</h2>
      <p>
        What if tracking caffeine could feel as simple as tracking the drinks
        themselves? I wanted to find out whether showing people their daily
        intake visually would help them understand how much they consumed.
      </p>
      <p>
        Most people I had in mind could recall their morning coffee or afternoon
        tea. Translating those drinks into milligrams was where the work
        started.
      </p>
      <h2>Problem</h2>
      <p>
        Two drinks can fill the same cup and contain very different amounts of
        caffeine. Looking up each drink and calculating the total by hand adds
        friction to a daily habit. I wanted to make recording a drink quick and
        keep the daily total easy to read.
      </p>
      <h2>Journey</h2>
      <p>
        I started by researching the caffeine content of common drinks. I
        focused on brewed coffee first because that’s what I usually make at
        home.
      </p>
      <p>
        The flow came down to two inputs. Choose a drink and enter its volume.
        Caffeina estimates the caffeine in that serving and adds it to the daily
        total.
      </p>
      <img
        src="/images/cafe-2254.png"
        alt="Choose a drink type, enter its volume, then see the estimated caffeine content."
      />
      <p>
        I wanted people to understand the total at a glance. That led to a
        coffee bean that gradually fills as they record drinks throughout the
        day.
      </p>
      <div>
        I organized the experience around three questions.
        <ul>
          <li>What did I drink?</li>
          <li>How much caffeine have I consumed today?</li>
          <li>What have I consumed over time?</li>
        </ul>
      </div>
      <h2>Output</h2>
      <p>
        I prioritized drink logging, automatic conversion, and the daily
        summary. A personal target and drink history give the daily total more
        context.
      </p>
      <img
        src="/images/cafe-2276.png"
        alt="Feature priorities mapped by importance and immediate versus long-term value."
      />
      <img
        src="/images/cafe-2298.png"
        alt="Caffeina visual identity with Clash Grotesk, Inter, and a warm brown and charcoal palette."
      />
      <p>
        I paired a dark interface with warm brown accents to bring in the
        atmosphere of a café. The bright fill level draws the eye to the daily
        total.
      </p>
      <h3>Log your caffeine intake</h3>
      <p>
        Choose brewed coffee, brewed tea, or soda and enter the serving size.
        Caffeina uses reference data for each drink type to estimate its
        caffeine content in milligrams.
      </p>
      <img
        src="/images/cafe-2301.png"
        alt="Drink selection screens for coffee, takeaway coffee and soda."
      />
      <h3>Set a personal caffeine target</h3>
      <p>
        The prototype uses a personal target to give the daily total a point of
        comparison. The indicator shows how close the user is to that target
        after each drink.
      </p>
      <img
        src="/images/cafe-2303.png"
        alt="Caffeina’s intake indicator, daily tracking interface and caffeine information screens."
      />
      <h2>Conclusion</h2>
      <p>
        Designing Caffeina helped me explore how to present health data in a
        familiar way. The hardest part was deciding how much information someone
        needed at the moment they logged a drink.
      </p>
      <p>
        This was a design challenge, so I don’t have commercial results to
        report. I’d next test whether regular coffee drinkers can log a drink
        without guidance and explain what the coffee bean shows.
      </p>
      <a
        href="https://medium.com/@rikipangestu81/coding-my-own-app-for-the-first-time-1425598467cc"
        target="_blank"
        rel="noreferrer"
      >
        Read how I coded my first app ↗
      </a>
    </>
  );
}
createRoot(document.getElementById('app')!).render(
  coffee || selected ? (
    <Detail />
  ) : (
    <Home projects={initialProjects} standalone photo={photo} />
  ),
);
