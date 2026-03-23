import { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import CardContainer from "./components/CardContainer";

function App() {
  return (
    <>
      <NavBar score={0} highScore={10} />
      <CardContainer />
    </>
  );
}

export default App;
