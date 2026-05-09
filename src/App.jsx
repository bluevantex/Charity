import React from "react";
import Home from "./page/Home";
import State from "./page/State";
import Auth from "./page/Auth";
import { Route, Routes,  } from "react-router-dom";
import Aboutpage from "./page/Aboutpage";
import Error from "./page/Error";
import Effect from "./page/Effect";
import Todo from "./page/Todo";

const App = () => {
  return <div>
    <Routes>
      <Route  path="/" element = {<Home />} />
      {/* <Route  path=" " element = {<State />} /> */}
      <Route  path="/auth" element = {<Auth />} />
      <Route  path="/aboutPage" element = {<Aboutpage />} />
      <Route  path="*" element = {<Error />} />
      <Route  path="/effect" element ={<Effect />} />
      <Route  path="/todo" element = {<Todo />} />   
    </Routes>


    {/* <Home />
    <State />
    <Auth /> */}
    
  </div>;
};
export default App;
