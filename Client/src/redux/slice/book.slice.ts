import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Student } from "../action/BookType";
const initialState = [
  {
    id: 1,
    name: "A Brief History of Time",
    author: "Stephen Hawking",
    published: 1988,
    genre: "Science",
  },
  {
    id: 2,
    name: "Sapiens",
    author: "Yuval Noah Harari",
    published: 2011,
    genre: "History",
  },
  {
    id: 3,
    name: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    published: 1925,
    genre: "Novel",
  },
] as Student[];
const students = createSlice({
  name: "add",
  initialState,
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.push(action.payload);
    },
    deleteBook: (state, action: PayloadAction<{ id: number }>) => {
      state.splice(action.payload.id - 1, 1);
    },
    updateBook: (
      state,
      action: PayloadAction<{
        id: number;
        name: string;
        author: string;
        published: number;
        genre: string;
      }>
    ) => {
      state[action.payload.id - 1].name = action.payload.name;
      state[action.payload.id - 1].author = action.payload.author;
      state[action.payload.id - 1].published = action.payload.published;
      state[action.payload.id - 1].genre = action.payload.genre;
    },
    filterBookByName: (state, action: PayloadAction<{ value: string }>) => {
      if (action.payload.value) {
        return state.filter((books) =>
          books.name.includes(action.payload.value)
        );
      } else {
        return initialState;
      }
    },
    filterBookByGenre: (state, action: PayloadAction<{ value: string }>) => {
      if (action.payload.value) {
        return state.filter((book) => book.genre === action.payload.value);
      } else {
        return initialState;
      }
    },
    sortBook: (state, action: PayloadAction<{ value: string }>) => {
      if(action.payload.value === "1"){
        return state.sort((a, b) => Number(a.name.toLowerCase().charCodeAt(0)) - Number(b.name.toLowerCase().charCodeAt(0)));
      }else{
        return state.sort((a, b) => Number(b.name.toLowerCase().charCodeAt(0)) - Number(a.name.toLowerCase().charCodeAt(0)));
      }
    }
  },
});
export const { addStudent, deleteBook, updateBook, filterBookByName, filterBookByGenre, sortBook } =
  students.actions;
export default students.reducer;
