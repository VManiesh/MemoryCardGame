import { useState, useEffect } from "react";
import Play from "./Play.jsx";
import StatusScreen from "./StatusScreen.jsx";
import getAllImages from "./apis/getImagesFromList";

const imageTitles = [
  "Apple",
  "Banana",
  "Orange",
  "Strawberry",
  "Grape",
  "Mango",
  "Pineapple",
  "Watermelon",
  "Blueberry",
  "Kiwi",
  "Pear",
  "Cherry",
  "Papaya",
  "Pomegranate",
];

function shuffleArray(arr = imageTitles) {
  let i = arr.length,
    j,
    temp;
  while (--i > 0) {
    j = Math.floor(Math.random() * (i + 1));
    temp = arr[j];
    arr[j] = arr[i];
    arr[i] = temp;
  }
}

shuffleArray();

export default function App() {
  const [highScore, setHighScore] = useState(0);
  const [curScreen, changeCurScreen] = useState("start");
  const [imagesList, setImage] = useState({});

  useEffect(() => {
    getAllImages(imageTitles, setImage);
  }, []);

  switch (curScreen) {
    case "play":
      return (
        <Play
          highScore={highScore}
          setHighScore={setHighScore}
          changeCurScreen={changeCurScreen}
          imageTitles={imageTitles}
          shuffleArray={shuffleArray}
          imagesList={imagesList}
        />
      );
    case "win":
      return <StatusScreen changeCurScreen={changeCurScreen} status={"win"} />;
    case "lose":
      return <StatusScreen changeCurScreen={changeCurScreen} status={"lose"} />;
    case "start":
      return (
        <StatusScreen changeCurScreen={changeCurScreen} status={"start"} />
      );
  }
}
