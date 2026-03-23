import { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar score={0} highScore={10} />
    </>
  );
}

export default App;
