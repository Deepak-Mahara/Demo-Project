import React from "react";
import { useState } from "react";
import createIcon from "../assets/create.png"

function Sidebar({openForm}){
   
    return(
        <aside className="w-[30%] min-h-screen bg-gray-500 p-6">
            <ul className="flex flex-col gap-4 text-xl m-9">
                <button type="button" onClick={openForm}>
                    <img src={createIcon} alt="create" className="cursor-grab"></img>
                </button>
                <li className="cursor-grab">
                    Starred     
                </li>
                <li>
                    List
                </li>
            </ul>
        </aside>
    )
}
export default Sidebar;