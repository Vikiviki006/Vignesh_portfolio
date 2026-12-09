import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, ChevronDown, Github, Linkedin, Search } from "lucide-react";
import { experience, github, leetcode, linkedin, projects, publications, skills } from "./portfolio-data";
import "./portfolio.css";

const navigation = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Research", "#research"],
  ["Contact", "#contact"],
];

const Index = () => (
  <div className="portfolio" id="top">
    <a className="portfolio-skip" href="#main">Skip to content</a>
    <div className="portfolio-masthead">
      <header className="portfolio-header portfolio-wrap">
        <a className="portfolio-brand" href="#top" aria-label="Vignesh K, home"><span>VK</span> Vignesh K</a>
        <nav aria-label="Portfolio">
          {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <button className="portfolio-resume" onClick={() => window.print()}>
          <ArrowDownToLine size={15} aria-hidden="true" /> Save résumé
        </button>
      </header>
    </div>
    <main id="main">
      <div className="portfolio-masthead">
        <section className="portfolio-hero portfolio-wrap" aria-labelledby="portfolio-title">
          <div className="portfolio-intro">
            <p className="portfolio-kicker"><span /> AI / ML &amp; Full-Stack Developer</p>
            <h1 id="portfolio-title">Vignesh <em>K</em></h1>
            <p className="portfolio-lead">I build AI applications from model to interface.</p>
            <p className="portfolio-summary">My work spans retrieval-augmented assistants, predictive models, and full-stack applications built with React and FastAPI.</p>
            <div className="portfolio-actions">
              <a className="portfolio-primary" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="portfolio-secondary" href="#video-ctrl-finder">Video search case study <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portfolio-portrait">
            <div className="portfolio-photo">
              <img src="/Vignesh%20K.png" alt="Vignesh K" width="1298" height="1766" fetchPriority="high" />
            </div>
          </figure>
        </section>
        <dl className="portfolio-facts portfolio-wrap">
          <div><dt>Education</dt><dd>8.7 CGPA <span>·</span> 9.0 Honors GPA</dd></div>
          <div><dt>Research</dt><dd>3 publications</dd></div>
          <div><dt>Experience</dt><dd>Payoda Technology</dd></div>
        </dl>
      </div>

      <section className="portfolio-section portfolio-wrap" id="projects" aria-labelledby="projects-heading">
        <div className="portfolio-section-heading">
          <div><h2 id="projects-heading">Projects</h2><p className="portfolio-section-intro">Explore the problems, technical decisions, and source code behind my work.</p></div>
          <a className="portfolio-text-link" href={github}>All repositories <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="portfolio-projects">
          {projects.map((project) => (
            <article
              className={project.workflow ? "portfolio-project portfolio-project-featured" : "portfolio-project"}
              id={project.slug}
              key={project.repository}
            >
              <div className="portfolio-project-content">
                <div className="portfolio-project-meta"><span>{project.category}</span><span>{project.date}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.workflow && <p className="portfolio-project-problem"><strong>The problem</strong> Finding one interface state in a long recording means scrubbing through the timeline. A text query gives users a direct way to find relevant frames.</p>}
                <ul className="portfolio-tags" aria-label="Technologies">
                  {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <a className="portfolio-text-link" href={`${github}/${project.repository}`} aria-label={`View ${project.title} source code`}>View source <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              {project.workflow && (
                <div className="portfolio-workflow">
                  <h4><Search size={18} aria-hidden="true" /> Video search architecture</h4>
                  <ol>
                    {project.workflow.map((step, index) => (
                      <li key={step.title}>
                        <details open={index === 0}>
                          <summary><strong>{step.title}</strong><ChevronDown size={16} aria-hidden="true" /></summary>
                          <p>{step.detail}</p>
                        </details>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="portfolio-band">
        <section className="portfolio-section portfolio-wrap portfolio-split" id="experience" aria-labelledby="experience-heading">
          <div><h2 id="experience-heading">Experience</h2></div>
          <div className="portfolio-entries portfolio-timeline">
            {experience.map((job) => (
              <article className="portfolio-entry" key={job.company}>
                <p className="portfolio-eyebrow">{job.date}</p>
                <h3>{job.company}</h3>
                <p className="portfolio-role">{job.role}</p>
                <ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="portfolio-section portfolio-wrap portfolio-split" id="research" aria-labelledby="research-heading">
        <div><p className="portfolio-eyebrow">Publications</p><h2 id="research-heading">Research</h2></div>
        <div className="portfolio-entries">
          {publications.map((publication) => (
            <article className="portfolio-entry" key={publication.title}>
              <p className="portfolio-eyebrow">{publication.publisher} · {publication.date}</p>
              <h3>{publication.title}</h3>
              <p>{publication.description}</p>
              <a className="portfolio-text-link" href={publication.url}>{publication.linkLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </section>

      <div className="portfolio-band">
        <section className="portfolio-section portfolio-wrap portfolio-background" id="background" aria-label="Education, skills, and recognition">
          <div>
            <h2>Education</h2>
            <article className="portfolio-entry">
              <p className="portfolio-eyebrow">2023 – Present</p>
              <h3>KPR Institute of Engineering and Technology</h3>
              <p>B.E. Computer Science and Engineering (AI &amp; ML)</p>
              <p>8.7 CGPA · 9.0 Honors GPA</p>
            </article>
            <article className="portfolio-entry">
              <h3>Jai Saradha Matric Higher Secondary School</h3>
              <p>Class XII · 91.5% &nbsp; | &nbsp; Class X · 91.5%</p>
            </article>
            <h2 className="portfolio-recognition">Recognition</h2>
            <ul className="portfolio-recognition-list">
              <li>AlgoUniversity Tech Fellowship 2025 · AlgoUniversity</li>
              <li>Student Jury, Mobility 2.0 24-hour Hackathon · IEEE VTS</li>
            </ul>
          </div>
          <div>
            <h2>Technical skills</h2>
            <dl className="portfolio-skills">
              {skills.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.items}</dd></div>)}
            </dl>
          </div>
        </section>
      </div>
    </main>
    <footer className="portfolio-dark portfolio-footer" id="contact">
      <div className="portfolio-wrap">
        <div className="portfolio-footer-main">
          <div><p className="portfolio-kicker"><span /> Contact</p><h2>Let’s connect.</h2></div>
          <div className="portfolio-socials">
            <a href={linkedin}><Linkedin size={19} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={github}><Github size={19} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={leetcode}>LeetCode <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portfolio-footer-bottom"><span>Vignesh K</span><a href="#top">Back to top <ArrowRight size={15} aria-hidden="true" /></a></div>
      </div>
    </footer>
  </div>
);

export default Index;
