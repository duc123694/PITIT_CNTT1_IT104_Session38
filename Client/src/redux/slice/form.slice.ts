import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Student } from "../action/BookType";

const form = createSlice({
  name: "add",
  initialState: {id: 0, name: "", author: "", published: 0, genre: ""},
  reducers: {
    getInputValue: (state, action: PayloadAction<{field: keyof Student, value: string | number}>) => {
      state[action.payload.field] = action.payload.value;
    },
  },
});
export const { getInputValue } = form.actions;
export default form.reducer;
