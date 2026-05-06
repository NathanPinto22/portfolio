import tesseractIcon from "/src/assets/tesseract.jpg";
import cubeoxIcon from "/src/assets/tesseract.jpg";

export default function Projects() {
  return (
    <section className="projects bitcount-grid-double-titlefont" id="projects">
      <p style={{"font-weight": "light", "font-size": "2.5rem"}}>Recent Projects</p>

      {/* TESSERACT */}
      <div className="project-row">
        <img src={tesseractIcon} className="project-icon large" />

        <div className="project-card featured">
          <h3>TESSERACT</h3>
          <p>
            Tesseract is a mind-bending game of observation and logic—spot
            patterns, think ahead, and make the right call every time.
          </p>
          <p className="tech">
            Tech stack: React-Native(CLI), Node.js, Supabase(Postgres)
          </p>
        </div>
      </div>

      {/* CUBEOX */}
      <div className="project-row reverse">
        <div className="project-card">
          <h3>CubeOX</h3>
          <p>
            A twist on tic-tac-toe in 3D—play across a rotating cube where every
            move changes the game.
          </p>
          <p className="tech">Tech stack: React, Threejs</p>
        </div>

        <img src={cubeoxIcon} className="project-icon" />
      </div>
    </section>
  );
}
