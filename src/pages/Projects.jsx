import { Link } from "react-router-dom";
import "./Projects.css";
import slacPoster from "../assets/slac_poster.jpg";

export default function Projects() {
  return (
    <div className="projects-page">
      <h1 className="projects-title">PROJECTS</h1>

      <div className="project-entry">
        <div className="project-text">
          <p className="project-org">Ethos | 2025</p>
          <Link to="/projects/ethos" className="case-study-btn">View case study</Link>
          <p className="project-role">technology consultant, avenues consulting group</p>

          <p className="project-description">
            i worked with my team at Avenues Consulting Group, in collaboration with Ethos, an AI-enabled medical platform focused on early identification and intervention of alcohol-associated liver disease, to conduct a user validation study and translate clinician feedback into actionable design improvements.
          </p>
          <p className="project-description">
            through user interviews with transplant hepatologists and anesthesiologists, we identified key pain points around navigation clarity and action visibility. findings were translated into Figma prototypes and technical mockups, including a redesigned left-rail navigation, cleaner patient dashboard visuals, and a risk-based alert system. deliverables also included a branding toolkit and a webpage landing animation built in Adobe After Effects, reinforcing Ethos's core identity of empathy, insight, and transformation.
          </p>

          <div className="project-meta">
            <p><span className="meta-label">skills</span> UI/UX design, user research, usability testing, technical consulting</p>
            <p><span className="meta-label">tools</span> Figma, Adobe After Effects, Procreate, Google Forms</p>
          </div>
        </div>

        <div className="project-slideshow">
          <iframe
            src="https://www.canva.com/design/DAG6CJhrM-8/7uKRS8-fEg8Abvrrkm3WCA/view?embed"
            allowFullScreen
            allow="fullscreen"
            title="Ethos Slideshow"
            className="canva-embed"
          />
        </div>

        <div className="project-text">
          <p className="project-org">Los Angeles Tomorrow | 2025</p>
          <p className="project-role">technology consultant, avenues consulting group</p>

          <p className="project-description">
            i worked with my team at Avenues Consulting Group, in collaboration with Los Angeles Tomorrow, a nonprofit accelerating community-powered public space improvements across LA County, to deliver a multi-track consulting project spanning market analysis, digital strategy, and interactive data visualization.
          </p>
          <p className="project-description">
            through a benchmark analysis of LA-area community events, we identified gaps in cultural inclusivity, accessibility, and mission alignment, and proposed original event concepts rooted in equity and engagement. on the tech side, i built an interactive map visualizing public space distribution across Los Angeles to highlight spatial disparities and support advocacy efforts. i also designed a reusable branding toolkit and LinkedIn post templates, covering topics like the Eaton Fire recovery and LA Metro public spaces, to scale LAT's digital storytelling across government orgs, private organizations, and community professionals.
          </p>

          <div className="project-meta">
            <p><span className="meta-label">skills</span> data visualization, market analysis, digital strategy, brand design</p>
            <p><span className="meta-label">tools</span> Figma, Google Maps API, Canva, HTML/CSS/JavaScript, LinkedIn</p>
          </div>
        </div>

        <div className="project-slideshow">
          <iframe
            src="https://www.canva.com/design/DAHGz6KVNfs/uGNhHJHzbHVqdYIxLI4eAg/view?embed"
            allowFullScreen
            allow="fullscreen"
            title="Los Angeles Tomorrow Slideshow"
            className="canva-embed"
          />
        </div>

        <div className="project-text">
          <p className="project-org">Ichioka &amp; Nakao Foundation | 2024</p>
          <p className="project-role">technology consultant, avenues consulting group</p>

          <p className="project-description">
            i worked with my team at Avenues Consulting Group, in collaboration with the Ichioka &amp; Nakao Charitable Foundation, a nonprofit dedicated to supporting grantees and funded institutions, to design and deliver a fully functional website from the ground up.
          </p>
          <p className="project-description">
            the project followed an iterative, user-research-driven process: we built three initial mockups, then ran a survey across 46+ respondents to gather feedback on layout, navigation, accessibility, and visual tone. using those results, we selected and refined the winning design, improving motion flow, component consistency, and overall accessibility, into a live, deliverable website featuring a homepage, grantees directory, about us, and contact sections. the final site strengthened donor engagement and gave the foundation a clear, mission-aligned digital presence.
          </p>

          <div className="project-meta">
            <p><span className="meta-label">skills</span> web design, UX research, iterative prototyping, accessibility</p>
            <p><span className="meta-label">tools</span> Figma, Google Forms, Google Sites, Wix</p>
          </div>
        </div>

        <div className="project-slideshow">
          <iframe
            src="https://www.canva.com/design/DAHGzwxuChA/euOwOPY9vEIigsUqp2b6Ug/view?embed"
            allowFullScreen
            allow="fullscreen"
            title="Ichioka & Nakao Foundation Slideshow"
            className="canva-embed"
          />
        </div>

        <div className="project-text">
          <p className="project-org">Aridia | 2025</p>
          <p className="project-role">developer</p>

          <p className="project-description">
            i co-built Aridia, a React + Python productivity app designed around the psychology of momentum, the idea that tasks become easier once started. the app was built to help students break through inertia and prioritize their work more intentionally.
          </p>
          <p className="project-description">
            i led the frontend development, implementing a weighted scoring algorithm to surface task suggestions based on motivation, energy, and deadlines. i also designed the UI components for task creation and editing, and ran early-stage user surveys to gather feedback on usability and feature direction.
          </p>

          <div className="project-meta">
            <p><span className="meta-label">skills</span> full-stack development, algorithm design, UX research, product development</p>
            <p><span className="meta-label">tools</span> Figma, React, Python, JavaScript, HTML/CSS, Google Forms</p>
          </div>
        </div>

        <div className="project-slideshow">
          <iframe
            src="https://www.canva.com/design/DAGgcNLfJoM/zTubt5hAv9k36CpFnN4x8g/view?embed"
            allowFullScreen
            allow="fullscreen"
            title="Aridia Slideshow"
            className="canva-embed"
          />
        </div>

        <div className="project-text">
          <p className="project-org">SLAC National Accelerator Laboratory | 2024</p>
          <p className="project-role">machine learning research internship</p>

          <p className="project-description">
            i worked with my mentor Derek Mendez and the Structural and Molecular Biology group at SSRL to develop AI-driven tools for X-ray diffraction analysis, using deep learning to automate beam center prediction in diffraction images.
          </p>
          <p className="project-description">
            through training ResNet architectures on 10,080 simulated diffraction images, our models achieved 2.88-pixel beam center accuracy on real experimental data. we optimized GPU-accelerated inference to run at 2.9 milliseconds per image, 45x faster than CPU, enabling near-real-time feedback for crystallographers. findings were presented as a research poster and written up as a formal internship paper.
          </p>

          <div className="project-meta">
            <p><span className="meta-label">skills</span> machine learning, computer vision, model training &amp; evaluation</p>
            <p><span className="meta-label">tools</span> PyTorch, ResNet, Python, GitHub, Bash, GPU/CPU workflows</p>
          </div>

          <a href="/slac_research_paper.pdf" target="_blank" rel="noopener noreferrer" className="paper-link">
            read the research paper →
          </a>
        </div>

        <img src={slacPoster} alt="SLAC diffraction AI research poster" className="project-poster" />
      </div>
    </div>
  );
}
