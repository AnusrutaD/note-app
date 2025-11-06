import React, { useState } from 'react'
import { Trash2 } from 'lucide-react';
import NoteText from './NoteText';

const Note = (props) => {

    const handleDeleteNote = (index) => {
      const copyTask = [...props.task];
      copyTask.splice(index, 1);
      props.setTask(copyTask);
    }

    return (
      <div className="relative h-52 w-40 bg-cover rounded-2xl py-6 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black p-2">
        <NoteText note={props.note}/>
        <button onClick={() => handleDeleteNote(props.index)} className='absolute bottom-2 right-2  p-1 rounded-full hover:transition active:scale-90'>
          <Trash2 size={20} strokeWidth={3} />
        </button>
      </div>
    )
}

export default Note