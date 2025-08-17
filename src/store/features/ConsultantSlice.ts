

import { createSlice, PayloadAction } from '@reduxjs/toolkit';


type ModelState = {
    queryEndpoint :string
}


// Initial state
const initialState: ModelState = {
    queryEndpoint : ''
};

// Slice
const consultantSlice = createSlice({
  name: 'consultant',
  initialState,
  reducers: {
    setQueryEndpoint: (state, action: PayloadAction<string>) => {
        state.queryEndpoint = action.payload;
    },
  },
});

// Export actions and reducer
export const {
    setQueryEndpoint
} = consultantSlice.actions;

export default consultantSlice.reducer;
