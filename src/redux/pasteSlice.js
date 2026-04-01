import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

const initialState = {
  pastes: localStorage.getItem("pastes")
         ? JSON.parse(localStorage.getItem("pastes")) : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state, action) => {
      const paste = action.payload;

      const exists = state.pastes.filter( (item) => 
        item.title === paste.title
      )
      
      if(exists.length>0){
        toast("Paste Already Created")
      } else{
        state.pastes.push(paste);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("Paste added")
      }
    },
    updateToPaste: (state, action) => {
      const paste = action.payload;

      const index = state.pastes.findIndex( item =>
        item._id === paste._id
      )

      state.pastes[index] = paste;
      localStorage.setItem("pastes", JSON.stringify(state.pastes))
      toast.success("Paste Updated")
    },
    resetAllPaste: (state, action) => {

    },
    removeFromPaste: (state, action) => {
      const pasteId = action.payload;
      

      const index = state.pastes.findIndex( paste => 
        paste._id === pasteId
      )

      state.pastes.splice(index, 1);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast.success("Paste Deleted");
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer