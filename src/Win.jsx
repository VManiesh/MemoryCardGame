import "./Win.css";

export default function Win({ changeCurScreen, didWin }) {
  function handleClick() {
    changeCurScreen("play");
  }

  const h1Text = didWin ? "You Win!" : "You lose :(";
  const pText = didWin
    ? "Congrats for getting all the cards without repeating them"
    : "Try again";

  return (
    <div className="win">
      <h1>{h1Text}</h1>
      <p>{pText}</p>
      <button onClick={handleClick}>Play again</button>
    </div>
  );
}
