import React from "react";

function Navbar(){
    return(
        <nav className="flex items-center justify-between px-20 py-10 text-xl bg-blue-300">
            <div className="logo font-bold">
                Taskii
            </div>
            <ul className="flex gap-8 ">
                <li className="cursor-grab hover:text-black">Home</li>
                <li className="cursor-grab hover:text-black">About</li>
            </ul>
        </nav>

    );
}
export default Navbar;