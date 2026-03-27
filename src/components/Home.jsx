import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToPaste, updateToPaste } from '../redux/pasteSlice';
import { useSearchParams } from 'react-router-dom'

const Home = () => {

    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const dispatch = useDispatch();
    const [searchPrarams, setSearchparams] = useSearchParams();
    const pasteId = searchPrarams.get("pasteId");

    const allPastes = useSelector( state => state.paste.pastes)

    useEffect( () =>{
      const paste = allPastes.find( (paste) =>
        paste?._id === pasteId
      )
      setTitle(paste?.title);
      setValue(paste?.content);
    }, [pasteId])

    function createPaste(){
      const paste ={
        title: title,
        content: value,
        _id: pasteId ||
              Date.now().toString(36),
        createdAt: new Date().toISOString(),
      }

      if(!title || !value) return;

      if(pasteId){
        dispatch(updateToPaste(paste));
      } else{
        dispatch(addToPaste(paste));
      }

      setTitle('');
      setValue('');
      setSearchparams({});
    }

  return (
    <div>
      <div className='flex gap-4 my-3'>
        <input 
          className='bg-[#1a1a1a] w-[20vh] sm:w-[60vh] p-4 border-none outline-none rounded-2xl'
          type="text"
          placeholder='Enter title' 
          value={title}
          onChange={ (e) => setTitle(e.target.value)}
        />
        <button
          onClick={createPaste}
        >
          {pasteId ? "Edit My Content" : "Add My Content"}
        </button>
      </div>
      <textarea 
        className='bg-[#1a1a1a] w-full rounded-xl p-4 border-none outline-none'
        type="text"
        placeholder='Enter content' 
        value={value}
        onChange={ (e) => setValue(e.target.value)}
        rows={20}
      />
    </div>
  )
}

export default Home