import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import CardContainer from "./components/CardContainer";
import getAllImages from "./apis/getImagesFromList";

// prettier-ignore
const imageTitles = [
  "image 1",
  "image 2",
  "image 3",
  "image 4",
  "image 5",
  "image 6",
];

shuffleArray();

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

function Play({ changeCurScreen, highScore, setHighScore }) {
  const [gamekey, setGamekey] = useState(1);
  const [imagesList, setImage] = useState({});
  const [score, setScore] = useState(0);
  // Stores all the cards that are clicked this round by the user
  const [currentStore, setCurrentStore] = useState([]);

  useEffect(() => {
    getAllImages(imageTitles, setImage);
  }, []);

  function checkWin(curscore) {
    if (curscore < imageTitles.length) return;

    changeCurScreen("win");
  }

  function handleCardClick(title) {
    if (currentStore.includes(title)) {
      // Game resets because it is lost
      setGamekey(gamekey + 1);
      setScore(0);
      setCurrentStore([]);

      changeCurScreen("lose");
    }

    // Game continues as the entry does not exist
    shuffleArray();
    setCurrentStore([...currentStore, title]);
    if (score + 1 > highScore) setHighScore(score + 1);
    checkWin(score + 1);

    setScore(score + 1);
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

export default Play;
