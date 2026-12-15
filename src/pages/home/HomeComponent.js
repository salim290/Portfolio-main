import React from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import About from "../../containers/about/About";
import Skills from "../../containers/skills/Skills";
import Footer from "../../components/footer/Footer";

function Home(props) {
  return (
    <div className="page">
      <Header theme={props.theme} setTheme={props.setTheme} />
      <main>
        <Greeting theme={props.theme} />
        <About theme={props.theme} />
        <Skills theme={props.theme} />
      </main>
      <Footer theme={props.theme} />
    </div>
  );
}

export default Home;
