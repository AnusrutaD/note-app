import React, { useState } from 'react'
import Note from './components/Note';
import RecentNotes from './components/RecentNotes';
import AddNewNote from './components/AddNewNote';


const App = () => {
  
  const [task, setTask] = useState([]);  

  return (
    <div className='h-screen w-screen lg:flex bg-gray-800 text-[#F7F9D9]'>

      <AddNewNote task={task} setTask={setTask}/>
      
      <RecentNotes task={task} setTask={setTask}/>
    </div>
  )
}

export default App