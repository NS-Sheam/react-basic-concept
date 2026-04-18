import { useState } from "react";
import Counter from "../components/Counter/Counter";
import Banner from "../components/Banner/Banner";
import Cards from "../components/Cards/Cards";



const cardsPromise = fetch("/data.json").then(res => res.json());

function Home() {
    const [count, setCount] = useState(0);
    console.log(cardsPromise);

    return (
        <div>
            <p>
                {count}
            </p>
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

export default Home
