import { useState } from "react";
import Play from "./Play.jsx";
import StatusScreen from "./StatusScreen.jsx";

export default function App() {
  const [highScore, setHighScore] = useState(0);
  const [curScreen, changeCurScreen] = useState("start");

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
      return <StatusScreen changeCurScreen={changeCurScreen} status={"win"}/>;
    case "lose":
      return <StatusScreen changeCurScreen={changeCurScreen} status={"lose"}/>;
    case "start":
      return <StatusScreen changeCurScreen={changeCurScreen} status={"start"}/>;
  }
}
