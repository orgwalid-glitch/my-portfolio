export default function ProjectCard({ title, description, url }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={url}>View project</a>
    </article>
  );
}