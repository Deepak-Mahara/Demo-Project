import React, { use, useState } from "react";
import "../index.css"
function ContentArea({showform,oncloseform}){
    const [taskName,setTaskName]=useState("")
    const [description,setDescription]=useState("")
    const [date,setDate]=useState("")
    const [tasks, setTasks]=useState([])

    function handleSubmit(){
        let task = {taskName, description,date}
        setTasks((prevItems)=>[...prevItems,task]);
        setTaskName("")
        setDescription("")
        setDate("")
        oncloseform()
    }
    function handleDelete(Name){
        let newArray=tasks.filter((task)=>
            task.taskName!=Name
        )
        setTasks(newArray)
    }


    return(
        <section className="content w-[70%]">
            {showform && (
                <div className="form-overlay inset-0">
                <form className="form-actual bg-pink-300 flex flex-col border-4 border-pink-600"  onSubmit={(e)=>{e.preventDefault();oncloseform();}}>
                    <label>Task name*: <input value={taskName} onChange={(e)=>setTaskName(e.target.value)} className="border-1"type="text" placeholder="enter task name" required></input></label>
                    <label>Description: <input value={description} onChange={(e)=>setDescription(e.target.value)} className="border-1" type="text" placeholder="description"></input></label>
                    <label>Deadline: <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} placeholder="enter the date"></input></label>
                    <button type="button" onClick={handleSubmit}>Submit</button>
                    <button type="button" onClick={oncloseform} className="border-1 cursor-grab">Cancel</button>
                </form>
                </div>
            )}
            <p>Your Tasks</p>
            {
                tasks.map((task) => (
                    <div>
                    <div className="border-2 relative border-amber-700 rounded-md mb-2 bg-orange-300">
                        <p>{task.taskName}</p>
                        <p>{task.description}</p>
                        <div className="absolute right-0 top-0">
                            <p >{task.date}</p>
                            <button type="button" onClick={()=>handleDelete(task.taskName)} className="cursor-pointer">Delete</button>
                        </div>
                    </div>
                    </div>
                ))
            }
        </section>
    )
}
export default ContentArea;