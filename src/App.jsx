import "./App.css";
import Counter from './Counter';
import Batsman from "./Batsman";

function App() {
  function handleClick() {
    alert('I am clicked');
  }

  const handleClick3 = () => {
    alert('clicked 3');
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onClick="handleClick()">Click</button> */}
      <button onClick={handleClick}>Click</button>
      <button onClick={handleClick3}>Click me 3</button>
    </>
  );
}

export default App;
