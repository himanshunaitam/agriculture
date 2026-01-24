
// App.jsx
import "./styles/main.css"
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Feature from "./components/Feature/Feature";
import "./styles/animations.css";

import React from 'react'

const App = () => {
  return (
    <div>
     <Navbar/>
     <Hero/>
     <Feature/>
    </div>
  )
}




export default App;
