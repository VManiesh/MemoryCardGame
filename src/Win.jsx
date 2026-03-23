import "./Win.css";

export default function Win({ changeCurScreen }) {
  function handleClick() {
    changeCurScreen("play");
  }

  return (
    <div className="win">
      <h1>You Win!</h1>
      <p>Congrats for getting all the cards without repeating them</p>
      <button onClick={handleClick}>Play again</button>
    </div>
  );
}
