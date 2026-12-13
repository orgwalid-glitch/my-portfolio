import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import TodoApp from "./components/TodoApp";
import { profile, projects } from "./data";
import "./styles.css";
import WeatherApp from "./components/WeatherApp";

export default function App() {
  return (
    <main>
      <Header {...profile} />
      <section>
        <h2>Projects</h2>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </section>
      <TodoApp />
      <WeatherApp />
    </main>
  );
}