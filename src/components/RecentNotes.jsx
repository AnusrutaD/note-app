import React from 'react'
import Note from './Note'

const RecentNotes = (props) => {
  return (
    <div className='p-10 lg:w-1/2 w-full lg:border-l-2'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
        {props.task.map((note, index) => (
          <Note key={index} note={note} task={props.task} setTask={props.setTask}/>
        ))}
      </div>
      
    </div>
  )
}

export default RecentNotes