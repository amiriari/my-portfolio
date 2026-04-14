import "./About.css";
import uscFriends from "../assets/usc_friends.jpg";
import afghanBanquet from "../assets/afghan_banquet.jpg";
import avenuesFriends from "../assets/avenues_friends.jpg";
import rockClimbing from "../assets/rockclimbing.jpg";
import snowboarding from "../assets/snowboarding.jpg";
import firstPresentation from "../assets/first_presentation.jpg";
import laTm from "../assets/la_tm.jpg";
import teaching from "../assets/teaching.jpg";

const profilePhoto = "https://www.figma.com/api/mcp/asset/c8cb72f0-f80a-4124-8259-8ffafde37c6b";

const polaroids = [
  { src: uscFriends,     caption: "with usc friends!",        rotate: "-2deg"  },
  { src: afghanBanquet,  caption: "afghan banquet!",           rotate: "2.5deg" },
  { src: avenuesFriends, caption: "avenues friends!",          rotate: "-1.5deg"},
  { src: rockClimbing,   caption: "attempting to rock climb",  rotate: "3deg"   },
  { src: snowboarding,       caption: "snowboarding!",             rotate: "-2.5deg"},
  { src: firstPresentation,  caption: "first presentation!",       rotate: "2deg"   },
  { src: laTm,               caption: "la tmrw presentation!",     rotate: "-1deg"  },
  { src: teaching,           caption: "teaching tech curriculum!", rotate: "3deg"   },
];

function PolaroidStrip() {
  const doubled = [...polaroids, ...polaroids];
  return (
    <div className="polaroid-window">
      <div className="polaroid-track">
        {doubled.map((p, i) => (
          <div
            key={i}
            className="polaroid"
            style={{ transform: `rotate(${p.rotate})` }}
          >
            <img src={p.src} alt={p.caption} className="polaroid-photo" />
            <p className="polaroid-caption">{p.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="about-page">
      <h1 className="about-title">ABOUT ME</h1>
      <div className="about-body">
        <div className="about-left">
          <img src={profilePhoto} alt="Ariana" className="about-photo" />
          <div className="about-text">
            <p>hi i'm Ariana! a Computer Science and Business Administration student at USC Viterbi. i genuinely love both, and i'm always looking for the overlap between the two.</p>
            <p>my work spans research, full-stack development, and tech consulting. i take the aesthetic of a project just as seriously as the technical side.</p>
            <p>outside of work, i love cooking—everything from trying new recipes to making traditional Afghan food that reminds me of home. i'm into fashion and thrifting, and on the active side i swim, snowboard, do aerial yoga and pilates, and i've recently started rock climbing (very much a work in progress). i'm also a beginner classical guitarist, emphasis on beginner, but committed!</p>
          </div>
        </div>
        <div className="about-right">
          <PolaroidStrip />
        </div>
      </div>
    </div>
  );
}
