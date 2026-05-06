import Project from './Project.jsx'

const projects = [
  {
    title: 'Anonymous Message Board.',
    img: 'https://raw.githubusercontent.com/yagoestevez/fcc-portfolio/master/src/Components/Projects/Images/AnonMsgBoard.jpg',
    tech: 'js css react node',
    link: 'https://yagoestevez-anon-msg-board.glitch.me/',
    repo: 'https://github.com/yagoestevez/anonymous-message-board',
    content: (
      <>
        <small>
          Built using Node, Express, MongoDB, CSS + Bulma, React.js and React Router.
        </small>
        <p>
          This is a full-stack website that lets users read and post anonymous messages and replies.
        </p>
      </>
    ),
  },
  {
    title: 'Stock Price Checker.',
    img: 'https://raw.githubusercontent.com/yagoestevez/fcc-portfolio/master/src/Components/Projects/Images/StockPriceChecker.jpg',
    tech: 'js node css',
    link: 'https://yagoestevez-stock-price-checker.glitch.me/',
    repo: 'https://github.com/yagoestevez/fcc-stock-price-checker',
    content: (
      <>
        <small>
          Built using Node, Express, MongoDB, JS + jQuery + Axios, CSS + Bootstrap and Pug.
        </small>
        <p>
          A full-stack website to check the current value of any requested stock in the market.
        </p>
      </>
    ),
  },
  {
    title: 'Personal Library.',
    img: 'https://raw.githubusercontent.com/yagoestevez/fcc-portfolio/master/src/Components/Projects/Images/PersonalLibrary.jpg',
    tech: 'js node css',
    link: 'https://yagoestevez-personal-library.glitch.me/',
    repo: 'https://github.com/yagoestevez/fcc-personal-library',
    content: (
      <>
        <small>
          Built using Node, Express, MongoDB, JS + jQuery, CSS + Bootstrap and Pug.
        </small>
        <p>
          A full-stack website to store book titles and comments into a remote database.
        </p>
      </>
    ),
  },
  // 👉 add the rest exactly the same way
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="projects-container">
        <div className="heading">
          <h3 className="title">My Works</h3>
          <p className="separator" />
          <p className="subtitle">
            Here's a list of <u>most</u> of the projects I've been working on lately.
          </p>
        </div>

        {/* 💥 Impact origin */}
        <div className="projects-wrapper">
          {projects.map((project, index) => (
            <Project
              key={project.title}
              title={project.title}
              img={project.img}
              tech={project.tech}
              link={project.link}
              repo={project.repo}
              shardIndex={index}
              total={projects.length}
            >
              {project.content}
            </Project>
          ))}
        </div>
      </div>
    </section>
  )
}
