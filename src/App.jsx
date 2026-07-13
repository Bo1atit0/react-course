import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Todo from "./components/Todo";
import TodoHeader from "./components/TodoHeader";
import PopUp from "./components/PopUp";
import Counter from "./components/Counter";

function App() {
  return (
    <>
      <TodoHeader />
      <Todo task="Task1" description="Task 1 description" />
      <Todo task="Task2" description="Task 2 description" />
      <Counter/>
    </>
  );
}

export default App;
