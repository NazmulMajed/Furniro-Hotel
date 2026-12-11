import React from "react";
import Header from "./componets/home/Header";
import Portfolio from "./componets/Portfolio";
import ImageShow from "./componets/home/ImageShow";

const App = () => {
  return (
    <div>
      <h1>hello home page</h1>
      <Header />
      <ImageShow />
      <Portfolio />
    </div>
  );
};

export default App;
