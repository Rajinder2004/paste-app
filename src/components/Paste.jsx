import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Pencil } from 'lucide-react';
import { Trash } from 'lucide-react';
import { Copy } from 'lucide-react';
import { Share2 } from 'lucide-react';
import { MessageCircleCode } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { removeFromPaste } from '../redux/pasteSlice';

const Paste = () => {

  const [searchTitle, setSearchTitle] = useState('');
  const pastes = useSelector( state => state.paste.pastes);
  const dispatch = useDispatch();

  const filteredPaste = pastes.filter( paste => {
    return paste.title.toLowerCase().includes(searchTitle.toLowerCase())
  })

  function removePaste(pasteId){
    dispatch(removeFromPaste(pasteId))
  }

  const handleShare = async (paste) => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: paste.title,
        text: paste.content,
        url: `${window.location.origin}/pastes/${paste._id}`,
      });
    } catch (err) {
      console.log(err);
    }
  }
};

  return (
    <div className='flex flex-col mb-4'>
      <input 
        className=' bg-[#1a1a1a] min-w-[300px] sm:min-w-[600px]   p-4 rounded-xl mt-4 border-none outline-none'
        type="text" 
        placeholder='Enter Title'
        value={searchTitle}
        onChange={ (e) => setSearchTitle(e.target.value)}
      />

      {
        filteredPaste.length>0 ?
        filteredPaste.map( (paste) => {
          return <div key={paste._id} className='flex flex-col gap-4 items-center max-w-[340px] sm:max-w-[600px] w-[320px] sm:w-[600px] px-3 py-3 
                               border-[1px] border-solid border-gray-400
                               rounded-xl bg-[#333] mt-4
                               transition-transform duration-300 ease-in-out
                               hover:scale-97 
                    '>
                    <div>
                      <h1 className='font-bold !text-[25px] my-2'>{paste.title}</h1>
                      <p className='text-justify hyphens-auto leading-tight line-clamp-2'>{paste.content}</p>
                    </div>
             
                    <div className='flex gap-2'>
                      <button>
                        <NavLink to={`/?pasteId=${paste?._id}`}>
                          <Pencil size={16} strokeWidth={3} />
                        </NavLink>
                      </button>
                      <button
                        onClick={() => removePaste(paste._id)}
                       >
                        <Trash size={16} strokeWidth={3} />
                      </button>
                      <button 
                        onClick={ () => {
                          const content = paste?.content
                          navigator.clipboard.writeText(content)
                        }}
                      >
                        <Copy size={16} strokeWidth={3} />
                      </button>
                      <button 
                        onClick={ () => handleShare(paste)}
                      >
                        <Share2 size={16} strokeWidth={3} />
                      </button>
                      <button >
                        <NavLink to={`/pastes/${paste._id}`}>
                          <MessageCircleCode size={16} strokeWidth={3} />
                        </NavLink>
                      </button>
                  </div>
            </div>
        }) : <div className='flex justify-center mt-10'><p>No content....</p></div>
      }
    </div>
  )
}

export default Paste