import { useState } from "react";
import Play from "./Play.jsx";
import Win from "./Win.jsx";

export default function App() {
  const [highScore, setHighScore] = useState(0);
  const [curScreen, changeCurScreen] = useState("play");

  switch (curScreen) {
    case "play":
      return (
        <Play
          highScore={highScore}
          setHighScore={setHighScore}
          changeCurScreen={changeCurScreen}
        />
      );
    case "win":
      return <Win changeCurScreen={changeCurScreen} didWin={true}/>;
    case "lose":
      return <Win changeCurScreen={changeCurScreen} didWin={false}/>;
  }
}
