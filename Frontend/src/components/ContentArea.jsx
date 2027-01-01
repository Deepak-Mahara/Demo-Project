import React, { use, useState } from "react";
import "../index.css"
function ContentArea({showform,oncloseform,handleEdit}){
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
 
    
    function onEdit(handleEdit,task){
       
        handleEdit(true)
    }


    return(
        <section className="content w-[70%]">
            {showform && (
                <div className="form-overlay inset-0">
                <form className=" form-actual bg-pink-300 flex flex-col border-4 border-pink-600"  onSubmit={(e)=>{e.preventDefault();oncloseform();}}>
                    <label>Task name*: <input value={taskName} onChange={(e)=>setTaskName(e.target.value)} className="border-1"type="text" placeholder="enter task name" required></input></label>
                    <label>Description: <input value={description} onChange={(e)=>setDescription(e.target.value)} className="border-1" type="text" placeholder="description"></input></label>
                    <label>Deadline: <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} placeholder="enter the date"></input></label>
                    <div className="flex mt-3 justify-between">
                    <button type="button" onClick={handleSubmit} className="pl-10 pr-10 border-1 cursor-grab">Submit</button>
                    <button type="button" onClick={oncloseform} className="pl-10 pr-10 border-1 cursor-grab">Cancel</button>
                    </div>
                </form>
                </div>
            )}
            <p>Your Tasks</p>
            {
                tasks.map((task) => (
                    
                    <div className="border-2 relative border-amber-700 rounded-md mb-2 bg-orange-300">
                        <p>Task- {task.taskName}</p>
                        <p>Description- {task.description}</p>
                        <div className="absolute right-0 top-0">
                            <p >Deadline- {task.date}</p>
                            <div className="flex gap-4 ">
                            <button type="button" onClick={()=>onEdit(handleEdit,task.taskName)} className="cursor-pointer">Edit</button>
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