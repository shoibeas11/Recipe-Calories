import { useState } from "react";


const CookedItems = ({cook, handleCookingItem, index}) => {
    const {recipe_name,preparing_time,calories} = cook;

    const [hidden, setHidden] = useState(false);
    if(hidden){
        return null;
    }
    
    
    return (
        <div className="w-[100%]">
                <table className="bg-gray-100 w-[100%] rounded-xl mb-3">
                    <tbody className="w-[100%]">
                        <tr className=" w-full">
                            <td className="py-4 px-3 w-[10%]  text-black">{index}</td>
                            <td className="py-2 w-[30%] text-sm  text-gray-400">{recipe_name}</td>
                            <td className="py-2 w-[15%] text-sm  text-gray-400">{preparing_time} <span>minutes</span> </td>
                            <td className="py-2 pl-2 w-[18%] text-sm  text-gray-400">{calories} <span>Calories</span> </td>
                            <td className="py-2  text-black">
                                <button onClick={() =>{ handleCookingItem(cook); setHidden(true);}} className="text-sm text-black font-semibold py-2 px-3 rounded-full bg-green-300 ml-3">Preparing</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
    );
};

export default CookedItems;