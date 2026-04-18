import { useState } from "react";
import Banner from "./components/Banner/Banner"
import Counter from "./components/Counter/Counter"
import Navbar from "./components/Navbar/Navbar"
import Cards from "./components/Cards/Cards";


const cardsPromise = fetch("/data.json").then(res => res.json());

function App() {
  const [count, setCount] = useState(0);
  console.log(cardsPromise);

  return (
    <div>
      <p>
        {count}
      </p>
      <Navbar
        count={count}
      ></Navbar>
      <Banner
        count={count}
      ></Banner>
      <Counter
        count={count} setCount={setCount}
      ></Counter>
      <Cards cardsPromise={cardsPromise}></Cards>
    </div>
  )
}

export default App
