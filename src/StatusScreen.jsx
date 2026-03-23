import "./StatusScreen.css";

export default function StatusScreen({ changeCurScreen, status }) {
  function handleClick() {
    changeCurScreen("play");
  }

  let h1Text;
  let pText;
  let bText = "Play";

  if (status == "win") {
    // Win
    h1Text = "You Win!";
    pText = "Congrats for getting all the cards without repeating them";
    bText += " again";
  } else if (status == "lose") {
    // Lose
    h1Text = "You lose :(";
    pText = "Try again";
    bText += " again";
  } else {
    // Start
    h1Text = "Memory game";
    pText =
      "Click on cards, but dont click them more than once. Try to win by completing all cards without repeating any of them";
  }

  return (
    <div className="win">
      <h1>{h1Text}</h1>
      <p>{pText}</p>
      <button onClick={handleClick}>{bText}</button>
    </div>
  );
}
