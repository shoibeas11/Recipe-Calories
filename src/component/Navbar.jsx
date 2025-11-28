import { IoIosContact } from "react-icons/io";
import React from 'react';const Navbar = () => {
    return (
        <div className='w-full h-[70px] flex flex-row justify-around items-center'>
            <p className='text-2xl font-bold text-black'>Recipe Calories</p>
            <ul className='flex flex-row gap-8 text-gray-400 font-semibold'>
                <li>Home</li>
                <li>Recipes</li>
                <li>About</li>
                <li>Search</li>
            </ul>
            <div className='flex flex-row items-center justify-center gap-4'>
                <input className='w-[150px] h-[40px] rounded-2xl bg-slate-200 pl-3  outline-none ' type="text" placeholder='search' />
                <button className='w-[40px] h-[40px] rounded-full bg-green-500 flex flex-1 justify-center items-center '><IoIosContact size={35} /></button>
            </div>
        </div>
    );
};

export default Navbar;