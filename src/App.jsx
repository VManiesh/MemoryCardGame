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

function App() {
  const [imagesList, setImage] = useState({});

  useEffect(() => {
    getAllImages(imageTitles, setImage);
  }, []);

  return (
    <>
      <NavBar score={0} highScore={10} />
      <CardContainer imagesList={imagesList} imageTitles={imageTitles}/>
    </>
  );
}

export default App;
