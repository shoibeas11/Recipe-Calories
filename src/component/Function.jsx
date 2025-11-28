import ShowItems from "./ShowItems";
import Cooked from "./Cooked";
import { useState } from "react";






const Function = () => {

    const [cook, setCook] = useState([]);
    const handleCook = items => {
        const newCookItems = [...cook, items];
        setCook(newCookItems);
    };

    return (
        <div className="w-full mt-6 flex flex-row justify-center gap-5">
            <ShowItems handleCook = {handleCook}></ShowItems>
            <Cooked cook={cook}></Cooked>
        </div>
    );
};

export default Function;