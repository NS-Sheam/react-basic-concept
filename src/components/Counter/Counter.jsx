

const Counter = ({ count, setCount }) => {


    const handleIncrement = () => {
        const updatedCount = count + 1;
        setCount(updatedCount);
    }

    const handleDecrement = () => {
        const updatedCount = count - 1;
        setCount(updatedCount);
    }

    const handleIncBy10 = (value) => {
        const updatedCount = count + value;
        setCount(updatedCount);
    }

    return (
        <div className="w-screen flex justify-center items-center py-10">
            <div className="w-1/3 bg-amber-200 p-6">
                <p className="text-center text-2xl">{count}</p>
                <div className="flex justify-between items-center">
                    <button
                        onClick={handleIncrement}
                        className="px-3 py-2 rounded bg-blue-400">Increment</button>
                    <button
                        onClick={handleDecrement}
                        className="px-3 py-2 rounded bg-red-400">Decrement</button>

                    <button
                        onClick={() => handleIncBy10(10)}
                        className="px-3 py-2 rounded bg-blue-400">Increment by 10</button>
                </div>
            </div>
        </div>
    );
};

export default Counter;