import Header from "./Header";
import Footer from "./Footer"
import { useState } from 'react';

export default function App({ ref, ...props }) {
  const [counter, setCounter] = useState(14);
  function add() {
    counter < 20 && setCounter(counter+1) 
  }
  function remove(params) {
    counter > 1 && setCounter(counter-1)
  }

  return (
    <>
      <Header />
      <h1>Hello world !</h1>
      <h2>react counter {counter}</h2>
      <button onClick={add}> + {counter}</button> <button onClick={remove}> - {counter} </button>
      <Footer />
    </>
  );
}
