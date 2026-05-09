import React from 'react'
import { useState } from 'react';
const Todo = () => {

  const [add , setAdd] = useState(false);
  const [radio , setRadio] = useState(false);
  const [addTodo , setAddTodo] = useState([]);
  const [list , setList] = useState("");
  const [taskUpdate , setTaskUpdate] = useState(0)

const dateLogic = new Date();
const dateOptions = {
    month :'long',
    day : "numeric",
    year : "numeric",
    weekday : "long"
}

const displayDate = dateLogic.toLocaleDateString("en-US", dateOptions)

function handleClickAdd() {
    setAdd(true)
}
function handleInput(){
   setRadio(!radio)
   }


  

  function handleInputValue(e){
    setList(e.target.value)
  }

  function handleList() {

    setAddTodo([...addTodo , list]);
     setTaskUpdate(taskUpdate + 1)
  }
  return (

    
      
    <main className='p-14 border'>
      <div className='flex flex-col gap-5  mx-auto h-150   border
      bg-white text-black w-[40%]  rounded-2xl p-10 '>
        <div className='flex justify-between items-center gap-10'>
            <p className='text-2xl text-black'>{displayDate}</p>
            <button className=' rounded-full bg-blue-700 w-10 h-10 p-1 text-white cursor-pointer hover:bg-gray-800
            text-2xl' onClick={handleClickAdd}>+</button>

        </div>
        <div className='displayerDiv'>
          { add && <div className='flex gap-7'>
            <input className='text-2xl' type="text" placeholder='add to list border w-[60%] h-10 rounded-md indent-2 '
            value={list} onChange={handleInputValue}/>
            <button className='border px-2 rounded-xl   cursor-pointer hover:bg-blue-700 hover:text-white' onClick={handleList}>add to  list</button>
            </div>}
        </div>

        <p className='text-blue-500 '>Total task : {taskUpdate}</p>
         
         {addTodo.map((list , index)=> (
              <div className='flex gap-7' key={list}>
          <input  type='radio' checked={radio} onClick={handleInput}></input>
            <span>{list}</span>
            { radio &&
              <button className='hover:bg-red-600 text-white bg-blue-600 p-2  rounded-2xl' >delete task</button>}
            
        </div>
         ))}
        
        <div>  <hr className='w-4/5'/></div>
        </div>
    </main>
  )
}

export default Todo