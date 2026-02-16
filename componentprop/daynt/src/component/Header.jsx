export default function Header(props,card) {
  return (
    <header>
      {card}
      <h1 className="Header" style={{ color: "Red" }}>{props.title}</h1>
      <nav>
        <a href="#home">Home </a>
        <a href="#about">About </a>
        <a href="#contact">Contact </a>
      </nav>
    </header>
  );
}
