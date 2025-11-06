import React from 'react'

const NoteText = (props) => {
  return (
    <div>
      <h1 className='m-2 text-xl font-bold leading-tight wrap-anywhere'>
        {props.note.title}
      </h1>
      <p className='m-2 font-medium leading-tight text-gray-500 wrap-anywhere'>
        {props.note.details}
      </p>
    </div>
  )
}

export default NoteText