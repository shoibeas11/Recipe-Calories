
const showPreparing = ({items, index}) => {
    const {recipe_name,preparing_time,calories,} = items;
    
    return (
        <div>
            <div className="w-[100%]">
                    <table className="bg-gray-100 w-[100%] rounded-xl mb-3">
                    <tbody className="w-[100%]">
                        <tr className=" w-full">
                            <td className="py-4 px-1 w-[2%]  text-black">{index}</td>
                            <td className="py-2 w-[15%]  text-sm text-gray-400">{recipe_name}</td>
                            <td className="py-2 w-[8%] text-sm text-gray-400">{preparing_time} <span>minutes</span> </td>
                            <td className="py-2 pl-2 w-[18%] text-sm text-gray-400">{calories} <span>Calories</span> </td>
                        </tr>
                    </tbody>
                </table>
                
            </div>
            
        </div>
    );
};

export default showPreparing;