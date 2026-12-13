export default function Header({ name, role, bio, email }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>
        {role}. {bio}
      </p>
      <a href={`mailto:${email}`}>Contact me</a>
    </header>
  );
}
