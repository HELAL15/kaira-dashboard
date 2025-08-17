

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type TPdf = {
  data: string;
  lastModified: number;
  name: string;
  size: number;
  type: string;
};

export type TSinglePdf = TPdf | null;

interface UploadState {
  singleImg: Record<string, string>;
  fileSrc: Record<string, string[]>;
  singlePdf: Record<string, TSinglePdf>;
  pdfSrc: Record<string, TPdf[]>;
}

interface ModelState extends UploadState {
  modelName: string;
  successModel:string;
  rightCalender: boolean;
  leftCalender: boolean;
  activeTabIndex: string;
}

// Initial state
const initialState: ModelState = {
  modelName: '',
  successModel : '',
  singleImg: {},
  fileSrc: {},
  singlePdf: {},
  pdfSrc: {},
  rightCalender: false,
  leftCalender: false,
  activeTabIndex:'1'
};

// Slice
const modelSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setFinalModel: (state, action: PayloadAction<string>) => {
      state.successModel = action.payload;
    },
    setModel: (state, action: PayloadAction<string>) => {
      state.modelName = action.payload;
    },

    // SINGLE IMAGE
    setSingleImg: (state, action: PayloadAction<{ id: string; data: string }>) => {
         const { id, data } = action.payload;
         state.singleImg[id] = data;
    },

    // ADD MULTIPLE IMAGES
    setImg: (state, action: PayloadAction<{ id: string; data: string }>) => {
      const { id, data } = action.payload;
      if (!state.fileSrc[id]) state.fileSrc[id] = [];
      state.fileSrc[id].push(data);
    },

    // DELETE IMAGE
    setDeleteImg: (state, action: PayloadAction<{ id: string; index: number }>) => {
      const { id, index } = action.payload;
      if (state.fileSrc[id]) {
        state.fileSrc[id].splice(index, 1);
      }
    },

    // SINGLE PDF
    setSinglePdf: (state, action: PayloadAction<{ id: string; data: TSinglePdf }>) => {
       const { id, data } = action.payload;
       state.singlePdf[id] = data;
    },

    // ADD MULTIPLE PDFs
    setPdf: (state, action: PayloadAction<{ id: string; data: TPdf }>) => {
      const { id, data } = action.payload;
      if (!state.pdfSrc[id]) state.pdfSrc[id] = [];
      state.pdfSrc[id].push(data);
    },

    // DELETE PDF
    setDeletePdf: (state, action: PayloadAction<{ id: string; index: number }>) => {
      const { id, index } = action.payload;
      if (state.pdfSrc[id]) {
        state.pdfSrc[id].splice(index, 1);
      }
    },
    //clear all pdf
    clearPdfs: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.pdfSrc[id] = []; // reset the array to empty
    },
    //clear all img
    clearImgs: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.fileSrc[id] = []; // reset the array to empty
    },

    setRightCalender: (state, action: PayloadAction<boolean>) => {
      state.rightCalender = action.payload;
    },

    setLeftCalender: (state, action: PayloadAction<boolean>) => {
      state.leftCalender = action.payload;
    },
    setActiveTabIndex: (state, action: PayloadAction<string>) => {
      state.activeTabIndex = action.payload;
    }
  },
});

// Export actions and reducer
export const {
  setFinalModel,
  setModel,
  setImg,
  setPdf,
  setRightCalender,
  setLeftCalender,
  setDeleteImg,
  setDeletePdf,
  clearPdfs,
  clearImgs,
  setSingleImg,
  setSinglePdf,
  setActiveTabIndex
} = modelSlice.actions;

export default modelSlice.reducer;
