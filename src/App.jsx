import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Beyond from "./components/Beyond";
import Contact from "./components/Contact";
import "./styles.css";

function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Projects />
      <Beyond />
      <Contact />
    </div>
  );
}

export default App;
