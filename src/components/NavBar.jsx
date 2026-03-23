import "./NavBar.css";

export default function NavBar({ score, highScore }) {
  return (
    <nav className="navbar">
      <h2 id="nav-score">Score: {score}</h2>
      <h2 id="nav-highScore">High score: {highScore}</h2>
    </nav>
  );
}
