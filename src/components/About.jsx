export default function About() {
  return (
    <section id="about" className="about bitcount-grid-double-titlefont">
      <p className="code-call"><span style={{ color: '#60a5fa' }}>intro</span><span style={{ color: '#e5e7eb' }}>(</span><span style={{ color: '#22d3ee' }}>"Nathan Pinto"</span><span style={{ color: '#e5e7eb' }}>)</span>;</p>

      <p className="roles">
        <span className="role">Full Stack Developer</span> | 
        <span className="role"> Backend Engineer</span> | 
        <span className="role"> React Native Developer</span>
      </p>

      <p className="desc ">
        I’m a Computer Engineering student and{" "}
        <span className="highlight">software developer</span> based in Goa. I
        build full stack applications, backend{" "}
        <span className="highlight">APIs</span>, Android apps, and{" "}
        <span className="highlight">AI-driven systems</span>, with a strong focus
        on <span className="highlight">scalability</span>,{" "}
        <span className="highlight">performance</span>, and real-world problem
        solving.
      </p>

      {/* 👇 FUNCTION BLOCK */}
      <pre className="code-block">
{`function intro(name) {
  if (name === "Nathan Pinto") {
    return {
      focus: ["Full Stack Developer", "Backend Engineer", "React Native Developer"],
      skills: ["React", "Node.js", "Python", "Supabase", "C/C++", "AI/ML", "PHP", "SQL"],
      interests: ["CTFs", "Competitive Coding", "App Design and Development"]
    };
  }

  return null;
}`}
      </pre>
      <div className="skills-card">
        <h3>Skills & Technologies</h3>

        <div className="skills-grid">
            {[
            "React", "Node.js", "Python", "Supabase",
            "PostgreSQL", "MongoDB", "Flask", "FastAPI",
            "React Native", "Three.js", "Git", "Figma"
            ].map((skill, i) => (
            <span key={i} className="skill-tag">
                {skill}
            </span>
            ))}
        </div>
        </div>
    </section>
  );
}