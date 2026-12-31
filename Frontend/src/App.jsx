import React, { use } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ContentArea from "./components/ContentArea"
import { useState } from "react";
function App(){
    const [showform,setshowform]=useState(false)
    

    return(<>
        <Navbar/>
        <div className="flex">
            <Sidebar openForm={()=>setshowform(!showform)}></Sidebar>
            <ContentArea showform={showform} oncloseform={()=>setshowform(false)}/>
        </div>
        </>
    )
};
export default App;