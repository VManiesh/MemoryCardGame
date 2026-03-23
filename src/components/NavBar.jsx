import "./NavBar.css";

export default function NavBar({ score = 0, highScore = 0 }) {
  return (
    <nav className="navbar">
      <h2 id="nav-score">Score: {score}</h2>
      <h2 id="nav-highScore">High score: {highScore}</h2>
    </nav>
  );
}
