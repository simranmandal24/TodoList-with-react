import React from 'react'
import Oval from '../assets/oval.png'
import Bin from '../assets/bin.png'
import Correct from '../assets/correct.png'

const TodoItems = ({text,id,isComplete,deleteTodo,toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2'>
        <div onClick={()=>{toggle(id)}}className='flex flex-1 items-center cursor-pointer'>
            <img className='w-7'src={isComplete?Correct:Oval} alt="" />
            <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete ? "line-through":""}`}>{text}</p>
        </div>
        <img  onClick={()=>{deleteTodo(id)}}src={Bin} alt="" className='w-7 cursor-pointer' />

    </div>
  )
}

export default TodoItems