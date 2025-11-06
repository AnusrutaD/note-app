import React, {useState} from 'react'

const AddNewNote = (props) => {

    const [title, setTitle] = useState("");
    const [details, setDetails] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const copyTask = [...props.task];
        copyTask.push({ title, details });
        setTitle("");
        setDetails("");
        props.setTask(copyTask);
        // Handle form submission logic here
    }

  return (
    <div>
        <form 
        action="" 
        className='flex gap-4 items-start p-10 flex-col font-medium lg:w-1/2 w-full'
        onSubmit={(e) => handleSubmit(e)}
        >

            <h1 className='text-4xl font-bold'>Add a Note</h1>

            <input 
              type="text" 
              placeholder='Enter Notes Heading'
              className='px-5 py-2 border-2 rounded w-full'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea 
              id='notesDetails'
              name='noteDetails' 
              className='px-5 py-2 h-40 border-2 rounded w-full'
              placeholder='Enter Notes Details'
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            <button 
              type='submit' 
              className='bg-[#F7F9D9] px-5 py-2 text-black rounded hover:bg-gray-200 transition w-full active:scale-95'
            >
              Add Note
            </button>

        </form>
    </div>
  )
}

export default AddNewNote