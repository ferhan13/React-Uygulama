
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
  keyword: ""
}

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {

    // Ürün ekleme
    createDataFunc: (state, action) => {
      state.data.push(action.payload);
    },

    // Sıralama
    sortingDataFunc: (state, action) => {
      state.data = [
        ...state.data.sort((a, b) =>
          action.payload === "asc"
            ? a.price - b.price
            : action.payload === "desc"
            ? b.price - a.price
            : 0
        )
      ];
    },

    // Ürün silme
    deleteDataFunc: (state, action) => {
      state.data = state.data.filter(dt => dt.id !== action.payload);
    },

    // Ürün güncelleme
    updateDataFunc: (state, action) => {
      state.data = state.data.map(dt =>
        dt.id === action.payload.id ? { ...dt, ...action.payload } : dt
      );
    },

    // Arama
    searchDataFunc: (state, action) => {
      state.keyword = action.payload;
    },
  },
});

export const {
  createDataFunc,
  deleteDataFunc,
  updateDataFunc,
  sortingDataFunc,
  searchDataFunc,
} = dataSlice.actions;

export default dataSlice.reducer;
