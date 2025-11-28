import CookedItems from "./Blog/CookedItems";
import { useState } from "react";
import CockingItems from "./CockingItems";
const Cooked = ({cook}) => {


    const [cooking, setCooking] = useState([]);
    const handleCookingItem = (cockedItems) =>{
        const addCooking = [...cooking, cockedItems];
        setCooking(addCooking);
    }

    return(
    
        <div className="w-1.5/5 border-2 border-gray-200 rounded-lg flex flex-col items-center mb-20">
            <p className="text-black text-xl font-bold pt-3">Want to cook : <span>{cook.length}</span></p>
            <hr className=" mt-2 bg-gray-200 w-[90%] h-[2px]" />
            <p className="py-3 text-sm text-gray-500 font-semibold">
                <span className="pr-16">Name</span>
                <span className="pr-12">Time</span> 
                <span className="pr-16">Calories</span>
            </p>
            {
                cook.map((item,index) => <CookedItems key={item.recipe_id} cook={item} handleCookingItem = {handleCookingItem} index = {index+1} ></CookedItems>)
            }


            <p className="text-black text-xl font-bold pt-3">Currently Cooking : <span>{cooking.length}</span></p>
            <hr className=" mt-2 bg-gray-200 w-[90%] h-[2px]" />
            <p className="py-3 text-sm text-gray-500 font-semibold">
                <span className="pr-16">Name</span>
                <span className="pr-12">Time</span> 
                <span className="pr-10">Calories</span>
            </p>
            <CockingItems addItems={cooking}></CockingItems>
            
        </div>
    );
};

export default Cooked;