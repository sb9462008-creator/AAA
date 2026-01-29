import { useState } from "react";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Head from "./components/Head";
import Body from "./components/body";
import Body2 from "./components/Body2";
import HoverArea from "./components/HoverArea";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
    {showIntro && <Intro onFinish={() => setShowIntro(false)} />}  
        <Navbar/>
        <Intro/>
        <Head/>
        <HoverArea/>
        <Body/>
        <Body2/>
        <FAQ/>
        <Footer/>
    </>
  );
}

export default App;
