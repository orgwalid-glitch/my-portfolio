import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import TodoApp from "./components/TodoApp";
import WeatherApp from "./components/WeatherApp";
import { profile, projects } from "./data";
import "./styles.css";

export default function App() {
  return (
    <main>
      <Header {...profile} />
      <section id="about">
        <h2>About Me</h2>
        <p>I'm a front-end developer who enjoys building simple, useful web apps with React.</p>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </section>
      <TodoApp />
      <WeatherApp />
      <section id="contact">
        <h2>Contact</h2>
        <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p><a href="https://github.com/orgwalid-glitch">GitHub</a></p>
      </section>
    </main>
  );
}