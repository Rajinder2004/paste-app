import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {

  const {id} = useParams();
  console.log(id);
  const allPastes = useSelector( state => state.paste.pastes);

  const paste = allPastes.find( item =>
    item?._id === id
  )
  console.log(paste.title);
  
  
  return (
    <div>
      <div className='flex gap-4 my-3'>
        <input 
          className='bg-[#1a1a1a] w-[45vh] sm:w-[80vh] p-4 border-none outline-none rounded-2xl'
          type="text"
          placeholder='Enter title' 
          value={paste.title}
          disabled
          onChange={ (e) => setTitle(e.target.value)}
        />
        {/* <button
          onClick={createPaste}
        >
          {pasteId ? "Edit My Content" : "Add My Content"}
        </button> */}
      </div>
      <textarea 
        className='bg-[#1a1a1a] w-full rounded-xl p-4 border-none outline-none'
        type="text"
        placeholder='Enter content' 
        value={paste.content}
        disabled
        onChange={ (e) => setValue(e.target.value)}
        rows={20}
      />
    </div>
  )
}

export default ViewPaste