import ShowPreparing from "./ShowPreparing";


const CockingItems = ({addItems}) => {
    const totalTime = addItems.reduce(
        (sum, item) => sum + item.preparing_time,
        0
    );

    const totalCalories = addItems.reduce(
        (sum, item) => sum + item.calories,
        0
    );
    return (
        
        <div className=" rounded-lg w-full">
            {
                addItems.map((items,index) => <ShowPreparing key={index} index={index+1} items={items}></ShowPreparing>)
            }
                <p className="text-sm font-semibold text-black py-3 px-4">Total Time : <span>{totalTime}</span></p>
                <p className="pb-3 text-sm font-semibold text-black px-4">Total Calories : <span>{totalCalories}</span></p>
        </div>
    );
};

export default CockingItems;