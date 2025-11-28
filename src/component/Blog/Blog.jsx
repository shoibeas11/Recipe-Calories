
import { IoTimeOutline } from "react-icons/io5";
import { FaGripfire } from "react-icons/fa6";
import { useState } from "react";


const Blog = ({food, handleCook}) => {
    const {recipe_image, recipe_name, short_description, ingredients, preparing_time, calories} = food;

    const [clicked, setClicked] = useState(false);
    const handleClick = () => {
        if(clicked === false){
            handleCook(food);
            setClicked(true);
        }else{
            alert("You have already added this item!");
        }
    }

    return (
        <div className=" flex flex-col justify-between rounded-lg flex-grow border-2 border-gray-200 ">
            <div>
                <img className="w-[90%] h-[150px] mt-4 ml-4 rounded-lg " src={recipe_image} alt="" />
                <p className=" pl-4 text-2xl pt-3 font-semibold text-black ">{recipe_name}</p>
                <p className=" px-4 text-gray-400 text-sm py-3">{short_description}</p>
                <hr className=" mt-3 ml-4 bg-gray-200 w-[90%] h-[2px]" />
                <p className="pl-4 text-xl py-3 font-semibold text-black">Ingredients : <span>{ingredients.length}</span>
                    <div className="ml-8 mt-2 text-gray-400">
                        {
                            ingredients.map(item => <li className="text-sm py-1">{item}</li>)
                        }
                    </div>
                </p>
                <hr className=" mt-3 ml-4 bg-gray-200 w-[90%] h-[2px]" />
                <p className=" flex flex-row items-center pl-4 pt-3 mb-4 text-black">
                    <span className="pr-2 pt-1 text-gray-400"><IoTimeOutline size={20} color="black" /></span>
                    <span className="pr-2 text-gray-400 text-sm ">{preparing_time}</span>
                    <span className="text-gray-400 text-sm" >minutes</span>

                    <span className="pl-10 pt-1"><FaGripfire size={20} color="black" /></span>
                    <span className="px-2 text-gray-400 text-sm ">{calories}</span>
                    <span className="text-gray-400 text-sm" >Calories</span>
                </p>
            </div>
            <button onClick={handleClick} className=" ml-4 mb-4 w-[150px] py-2 text-base font-semibold bg-green-400 text-black rounded-full">Want to Cook</button>
        </div>
    );
};

export default Blog;