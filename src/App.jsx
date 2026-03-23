import { useEffect, useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import CardContainer from "./components/CardContainer";
import getAllImages from "./apis/getImagesFromList";

// prettier-ignore
const imageTitles = [
  "image 1",
  "image 2",
  "image 3",
  "image 4",
];

let currentStore = []; // stores all the cards that are clicked this round by the user

function checkWin(curscore) {
  if (curscore < imageTitles.length) return;

  // {add functions later to do the win condition thing}
}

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

function App() {
  const [gamekey, setGamekey] = useState(1);
  const [imagesList, setImage] = useState({});
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    getAllImages(imageTitles, setImage);
  }, []);

  function handleCardClick(title) {
    shuffleArray();

    if (!currentStore.includes(title)) {
      // Game continues as the entry does not exist
      currentStore.push(title);
      if (score + 1 > highScore) setHighScore(score + 1);
      checkWin(score + 1);

      setScore(score + 1);
    } else {
      // Game resets
      setGamekey(gamekey + 1);
      setScore(0);
      currentStore = [];
    }
  }

  return (
    <>
      <NavBar score={score} highScore={highScore} />
      <CardContainer
        key={gamekey}
        imagesList={imagesList}
        imageTitles={imageTitles}
        handleCardClick={handleCardClick}
      />
    </>
  );
}

export default App;
