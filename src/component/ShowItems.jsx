import Blog from "./Blog/Blog";

import { useEffect, useState } from "react";


const ShowItems = ({handleCook}) => {

    const [foods, setFoods] = useState([]);

    useEffect( () => {
        fetch('food.json')
        .then(res => res.json())
        .then(data => setFoods(data))
    } ,[]);

    return (
        <div className="w-3/6 grid grid-cols-2 gap-6 mb-20">
           {
            foods.map(food => <Blog handleCook={handleCook} key={food.recipe_id} food={food}></Blog>)
           }
        </div>
    );
};

export default ShowItems;