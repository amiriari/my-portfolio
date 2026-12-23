import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Ethos.css";

import before from "../assets/ethos/before.jpg";
import guide from "../assets/ethos/interview-guide.jpg";
import afterAlerts from "../assets/ethos/after-alerts.jpg";
import afterPatient from "../assets/ethos/after-patient.jpg";
import afterScreening from "../assets/ethos/after-screening.jpg";
import storyboard1 from "../assets/ethos/storyboard-1.jpg";
import storyboard2 from "../assets/ethos/storyboard-2.jpg";
import storyboard3 from "../assets/ethos/storyboard-3.jpg";
import draftVideo from "../assets/ethos/draft.mp4";
import draftPoster from "../assets/ethos/draft-poster.jpg";
import final1Video from "../assets/ethos/final-1.mp4";
import final1Poster from "../assets/ethos/final-1-poster.jpg";
import final2Video from "../assets/ethos/final-2.mp4";
import final2Poster from "../assets/ethos/final-2-poster.jpg";
import brandToolkit from "../assets/ethos/brand-toolkit.jpg";

const dashboardFlow = [
  { id: "original", label: "Original dashboard", img: before },
  { id: "interviews", label: "Doctor interviews", img: guide },
  { id: "redesign", label: "Redesign", img: afterAlerts },
];

const animationFlow = [
  { id: "storyboard", label: "Storyboard", img: storyboard2 },
  { id: "draft", label: "First draft", img: draftPoster },
  { id: "final", label: "Final animation", img: final2Poster },
];

const findings = [
  {
    title: "Alerts were hard to find",
    detail: "One doctor had no use for the demographic charts and wanted alerts higher on the page.",
    response: "Alerts now have their own screen, with no charts competing for attention.",
  },
  {
    title: "The numbers were unclear",
    detail: "Doctors were unsure what “screening coverage” meant and which patients each number counted.",
    response: "Screening has its own page, with one labeled rate and a color key.",
  },
  {
    title: "The next step was missing",
    detail: "One doctor asked for a way to message a nurse and clearer buttons for labs and follow-ups.",
    response:
      "Message Nurse and Order to Lab sit above the alerts. Order Labs and Schedule Follow-up sit at the top of each patient record.",
  },
  {
    title: "The layout felt scattered",
    detail: "One doctor rated its clarity 2 out of 5.",
    response: "The menu went from six items to four.",
  },
];

function Flow({ title, steps }) {
  return (
    <div className="flow-track">
      <h3>{title}</h3>
      <ol className="flow-steps">
        {steps.map((step) => (
          <li key={step.id}>
            <a href={`#${step.id}`}>
              <img src={step.img} alt="" />
              <span>{step.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Section({ id, title, children, media }) {
  return (
    <section id={id}>
      <div className="ethos-row">
        <h2>{title}</h2>
        <div className="ethos-text">{children}</div>
      </div>
      {media}
    </section>
  );
}

function Picture({ src, alt, caption, onOpen }) {
  return (
    <figure className="ethos-figure">
      <button
        type="button"
        className="ethos-zoom"
        onClick={() => onOpen({ src, alt })}
        aria-label={`Enlarge image: ${alt}`}
      >
        <img src={src} alt={alt} />
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Clip({ src, poster, label, caption }) {
  return (
    <figure className="ethos-figure">
      <video src={src} poster={poster} controls muted playsInline preload="none" aria-label={label} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Ethos() {
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);

  // coming from the projects page keeps the old scroll position, so start at the top
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (open) dialogRef.current.showModal();
  }, [open]);

  return (
    <article className="ethos-page">
      <Link to="/projects" className="ethos-back">All projects</Link>

      <header>
        <h1 className="ethos-title">Ethos: Redesigning a Clinical AI Dashboard</h1>
        <p className="ethos-lead">
          Ethos uses AI to identify patients at risk of alcohol-associated liver disease. Our team interviewed
          doctors, redesigned the dashboard around their feedback, and created an opening animation for the Ethos
          website.
        </p>
        <dl className="ethos-meta">
          <div>
            <dt>Role</dt>
            <dd>Technology Consultant</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Five consultants, Avenues Consulting Group</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>October to December 2025</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>Figma, Adobe After Effects, Procreate, Google Forms</dd>
          </div>
        </dl>
      </header>

      <Section
        id="overview"
        title="Overview"
        media={
          <nav className="ethos-flow" aria-label="Project process">
            <Flow title="Dashboard" steps={dashboardFlow} />
            <Flow title="Website animation" steps={animationFlow} />
          </nav>
        }
      >
        <p>
          I wrote the interview guide, interviewed doctors and designed the dashboard screens with my team, and
          co-created the website animation in Adobe After Effects.
        </p>
      </Section>

      <Section
        id="original"
        title="The original dashboard"
        media={
          <Picture
            onOpen={setOpen}
            src={before}
            alt="Original Ethos dashboard with summary metrics across the top and charts for gender, ethnicity, age and race"
            caption="The dashboard before the redesign."
          />
        }
      >
        <p>
          The home screen opened with five summary metrics, four demographic charts, and a six-item menu. Patient
          alerts sat further down the page.
        </p>
      </Section>

      <Section
        id="interviews"
        title="What doctors told us"
        media={
          <div className="ethos-research">
            <table className="ethos-findings">
              <thead>
                <tr>
                  <th scope="col">What we heard</th>
                  <th scope="col">What we changed</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((f) => (
                  <tr key={f.title}>
                    <td>
                      <strong>{f.title}</strong>
                      {f.detail}
                    </td>
                    <td data-label="What we changed">{f.response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Picture
              onOpen={setOpen}
              src={guide}
              alt="First page of the interview guide, with an introduction script and questions about the main dashboard"
              caption="Page one of the interview guide."
            />
          </div>
        }
      >
        <p>
          We interviewed two transplant hepatologists (liver specialists) and one anesthesiologist. Our
          guide asked each doctor to walk through the dashboard and think out loud. Four problems stood out.
        </p>
      </Section>

      <Section
        id="redesign"
        title="The redesign"
        media={
          <>
            <Picture
              onOpen={setOpen}
              src={afterAlerts}
              alt="Redesigned alerts screen with Message Nurse, Request Data and Order to Lab buttons above a list of high-risk patients"
              caption="Alerts screen, with the main actions above the patient list. All patient data shown is sample data."
            />
            <div className="ethos-pair ethos-pair-patient">
              <Picture
                onOpen={setOpen}
                src={afterPatient}
                alt="Patient record with a risk score, the top five contributing factors, and buttons to refer, order labs or schedule a follow-up"
                caption="Patient record, showing the factors behind each risk score."
              />
              <Picture
                onOpen={setOpen}
                src={afterScreening}
                alt="Screening rate shown as one ring chart labeled 75 percent, with a key for screened and not yet screened"
                caption="Screening rate, shown as one labeled number."
              />
            </div>
          </>
        }
      >
        <p>
          The new design puts high-risk patients and the actions a doctor can take on the same screen.
        </p>
        <p>
          Ethos did not want the AI to refer patients automatically. The design shows each risk score with its
          contributing factors, and the doctor decides what happens next.
        </p>
      </Section>

      <Section
        id="storyboard"
        title="Animation storyboard"
        media={
          <div className="ethos-trio">
            <Picture
              onOpen={setOpen}
              src={storyboard1}
              alt="Storyboard part 1, six frames of the logo rippling like water"
              caption="Part 1: The logo ripples."
            />
            <Picture
              onOpen={setOpen}
              src={storyboard2}
              alt="Storyboard part 2, six frames of a purple orb growing until it fills the screen"
              caption="Part 2: The orb grows and glows."
            />
            <Picture
              onOpen={setOpen}
              src={storyboard3}
              alt="Storyboard part 3, six frames of the words ethos connects sliding in before the website appears"
              caption="Part 3: The website appears."
            />
          </div>
        }
      >
        <p>
          Ethos also needed an opening animation for its website. Its brand is inspired by water, so the concept
          starts with a ripple: the dot in the logo floats away, grows into a glowing orb, and opens into the
          words “ethos connects.”
        </p>
        <p>A teammate illustrated the storyboard, and the two of us animated it together.</p>
      </Section>

      <Section
        id="draft"
        title="First draft and feedback"
        media={
          <div className="ethos-pair ethos-pair-draft">
            <Clip
              src={draftVideo}
              poster={draftPoster}
              label="First draft of the animation in black and white"
              caption="First draft, November 2025."
            />
            <div>
              <h3>Feedback we received</h3>
              <ul>
                <li>Make the ripple sharper.</li>
                <li>Turn the dot purple and keep the focus on it.</li>
                <li>Move the orb to the center and have it pulse like a heartbeat.</li>
              </ul>
            </div>
          </div>
        }
      >
        <p>The first version, built in black and white, followed the storyboard. We then collected feedback on it.</p>
      </Section>

      <Section
        id="final"
        title="Final animation"
        media={
          <>
            <div className="ethos-pair">
              <Clip
                src={final1Video}
                poster={final1Poster}
                label="Final animation that opens with the Ethos logo"
                caption="Version 1: Opens with the logo."
              />
              <Clip
                src={final2Video}
                poster={final2Poster}
                label="Final animation that opens with the words ethos connects"
                caption="Version 2: Opens with “ethos connects.”"
              />
            </div>
            <Picture
              onOpen={setOpen}
              src={brandToolkit}
              alt="Ethos branding toolkit with brand identity, typography, colors, the orb and the wave lines"
              caption="Our team’s branding toolkit, which includes the orb from the animation."
            />
          </>
        }
      >
        <p>
          In the final versions, the dot becomes a purple orb that pulses below the headline. We made two
          versions of the opening.
        </p>
      </Section>

      <Section id="result" title="Outcome and next steps">
        <p>Ethos used our designs.</p>
        <p>
          With more time, I would test the new screens with more doctors and measure how quickly they find the
          patient who needs help first. I would also show the source of each risk score, so doctors can verify the
          AI’s reasoning.
        </p>
      </Section>

      <Link to="/projects" className="ethos-back ethos-back-end">All projects</Link>

      <dialog
        ref={dialogRef}
        className="ethos-dialog"
        onClose={() => setOpen(null)}
        onClick={() => dialogRef.current.close()}
      >
        <button type="button" className="ethos-close">Close</button>
        {open && <img src={open.src} alt={open.alt} />}
      </dialog>
    </article>
  );
}
