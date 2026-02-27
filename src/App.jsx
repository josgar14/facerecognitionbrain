// import { useState } from 'react'
import Navigation from "./components/Navigation/Navigation.jsx";
import Logo from "./components/Logo/Logo.jsx";
import ImageLinkForm from "./components/ImageLinkForm/ImageLinkForm.jsx";
import Rank from "./components/Rank/Rank.jsx";
import "./App.css";
import ParticlesBg from "particles-bg";

function App() {
  return (
    <>
      <Navigation />
      <Logo />
      <Rank/>
      <ImageLinkForm />
      {/*<FaceRecognition/> */}
      <ParticlesBg type="circle" bg={ true } />
    </>
  );
}

export default App;
