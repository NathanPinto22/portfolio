export default function About() {
  return (
    <section id="about">
      <div className="wrapper">
        <article>
            <div className="title">
              <h3>Who's this guy?</h3>
              <p className="separator" />
            </div>
            <div className="desc">
              <h4 className="subtitle">My name is Yago.</h4>
              <p>
                I am a web developer and UX designer based in the beautiful west coast of Spain,
                Galicia.
              </p>
              <p>
                I really enjoy solving problems as well as making things pretty and easy to use. I
                can't stop learning new things; the more, the better. I also love photography, a hobby
                I'm taking along since the good old film cameras. Oh, and rice with milk; I have a
                passion for rice with milk!
              </p>
            </div>
            <div className="desc">
              <h4 className="subtitle">I'm a programmer.</h4>
                <p>
                  For the front-end I usually work with Javascript, either standalone or including
                    popular frameworks like ReactJS and VueJS. I also make the web pretty by using Sass,
                    CSS and, whenever needed, any of their friends: Bootstrap, Bulma, etc.
                </p>
                <p>
                  For the back-end I also work with Javascript (NodeJS, Express, MongoDB, etc). But, of
                  course, whenever the project requires PHP, I do PHP as well (Wordpress, Laravel, etc).
                </p>
            </div>
        </article>
      </div>
    </section>
  );
}