import { use, useEffect, useState } from "react";
import { getItem, setItem } from "../../utils/localStorage";


const Cards = ({ cardsPromise }) => {
    // const cardsData = use(cardsPromise);
    // console.log(cardsData);

    const [cardsData, setCardsData] = useState([]);
    const [savedData, setSavedData] = useState([]);


    useEffect(() => {
        fetch("/data.json")
            .then(res => res.json())
            .then(data => setCardsData(data))
    }, []);


    useEffect(() => {
        const prevData = getItem();
        const dataFromDb = [];
        for (const id of prevData) {

            const filterdData = cardsData.find(el => el.id === id);

            if (filterdData) {
                dataFromDb.push(filterdData)
            }

        }
        setSavedData(dataFromDb);

    }, [cardsData])

    console.log(savedData);


    const handleComplete = (id) => {
        setItem(id);

        const findData = savedData.find(item => item === id);

        if (!findData) {

            const cardData = cardsData.find(item => item.id === id)

            setSavedData([...savedData, cardData])
        }

    }




    return (
        <div className="px-10 py-12">
            <h1>Cards</h1>

            <div className="flex justify-between gap-4">
                <div className="card-container grid grid-cols-3 gap-3 w-3/4">
                    {
                        cardsData.map(item => <div className="p-2 bg-amber-200 rounded">
                            <div className="flex justify-between">
                                <h3>{item.title}</h3>
                                <p className="font-bold">
                                    {item.status}
                                </p>
                            </div>
                            <p>{item.description}</p>
                            <button
                                onClick={() => handleComplete(item.id)}
                                className="px-3 py-2 bg-green-300">
                                Complete
                            </button>
                        </div>)
                    }
                </div>
                <div className="w-1/4">
                    <h3>Saved Section</h3>
                    {
                        savedData.map(item => <div className="bg-slate-400 my-3 rounded">
                            <h3>{item.title}</h3>
                        </div>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Cards;