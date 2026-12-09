        <h2 className="section-title">Professional experience</h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-company">{item.company}</div>
              <div className="experience-detail">
                <h3>{item.role}</h3>
                <p className="domain-line"><strong>Domain:</strong> {item.domain}</p>
                <p>{item.detail}</p>
                <div className="tools-line">{item.tools}</div>
              </div>
              <time>{item.date}</time>
            </article>
          ))}
        </div>
        <div className="university-row">
          <div>
            <h3>Fairfield University</h3>
            <p>Teaching Assistant · Graduate Assistant, International Studies Program</p>
          </div>
          <p>
            Programming, Python, algorithms, student support and academic
            program coordination.
          </p>
        </div>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-head"><span>03</span><p>PROJECTS</p></div>
        <div className="work-heading">
          <h2 className="section-title">Selected projects</h2>
          <p>Independent projects in forecasting, recommender systems, analytics engineering, computer vision and web development.</p>
        </div>
        <div className="work-list">
          {projects.map((item, i) => (
            <article className="work-item" key={item.name}>
              <span className="work-number">0{i + 1}</span>
              <div>
                <p className="work-type">{item.type.toUpperCase()}</p>
                <h3>{item.name}</h3>
                <p className="work-description">{item.detail}</p>
                <div className="tools-line">{item.tools}</div>
              </div>
              <span className="work-status">Personal project</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="skills">
        <div className="section-head"><span>04</span><p>TOOLKIT</p></div>
        <h2 className="section-title">Skills &amp; tools</h2>
        <div className="skills-list">
          {skills.map(([name, detail], i) => (
            <div className="skill-row" key={name}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="education wrap">
        <div className="section-head"><span>05</span><p>EDUCATION</p></div>
        <div className="education-row">
          <div>
            <h3>M.S. in Data Science</h3>
            <p>Fairfield University · Connecticut, United States · May 2026</p>
          </div>
        </div>
      </section>

      <section className="contact wrap" id="contact">
        <p className="overline">CONTACT</p>
        <h2>Let’s talk about<br />building useful AI.</h2>
        <p className="contact-copy">
          Open to Data Scientist, AI/ML Engineer and GenAI opportunities, and
          conversations about agentic AI, LLM systems, machine learning and
          data science.
        </p>
        <a className="solid-link" href="mailto:obedurrahman984977@gmail.com">
          Email Obed <ArrowUpRight size={16} />
        </a>
        <div className="social-links">
          <a href="mailto:obedurrahman984977@gmail.com"><Mail size={16} /> Email</a>
          <a
            href="https://www.linkedin.com/in/obed-ur-rahman-16377622a/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </section>

      <footer className="wrap">
        <span>© {new Date().getFullYear()} Obed Ur Rahman</span>
        <span>Personal portfolio · Updated December 2026</span>
      </footer>
    </main>
  );
}
