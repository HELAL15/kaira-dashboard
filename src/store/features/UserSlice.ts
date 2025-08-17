import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FieldValues } from 'react-hook-form';

// Define the User State
interface UserState {
  email?: FieldValues;
  data:  FieldValues;
  isAuthenticated: boolean;
  loading: boolean;
  img?: string;
  
}
interface TableItem {
  key: string;
  number: string;
  category: string;
  item: string;
  cost: string;
  price: string;
  total: string;
}
// Initial state
const initialState: UserState = {
  data: [],
  isAuthenticated: false,
  loading: false,
  img:'',
};

// Create the User Slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<TableItem[]>) => {
      state.data = action.payload;
      state.isAuthenticated = true;
    },
    removeUser: (state) => {
      state.data = [];
      state.isAuthenticated = false;
    },
    setUnAuthed : (state) => {
      state.isAuthenticated = false;
    },
     setImage : (state,action) => {
      state.img = action.payload;
    },
   
  },
});

// Export actions and reducer
export const { setUser, removeUser , setUnAuthed, setImage } = userSlice.actions;
export default userSlice.reducer;