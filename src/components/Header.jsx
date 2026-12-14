export default function Header({ name, role, bio }) {
  return (
    <>
      <nav>
        <strong>{name}</strong>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <header>
        <img src="/me.png" alt={name} />
        <h1>{name}</h1>
        <p>{role}</p>
        <p>{bio}</p>
      </header>
    </>
  );
}