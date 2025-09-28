import { useDispatch, useSelector } from "react-redux";
import type { Student } from "../redux/action/BookType";
import {filterBookByGenre, filterBookByName, sortBook } from "../redux/slice/book.slice";

export default function StudentFilter() {
  const bookList = useSelector((state) => state.totalStudents);
  const dispatch = useDispatch();
  return (
    <div className="controls">
      <input type="text" placeholder="Tìm theo tên" className="input-search" onChange={(e) => dispatch(filterBookByName({value: e.target.value}))}/>
      <select className="select" onChange={(e) => dispatch(filterBookByGenre({value: e.target.value}))}>
        <option value="">Genre</option>
        {bookList.map((g: Student) => <option value={g.genre}>{g.genre}</option>)}
      </select>
      <select className="select" onChange={(e) => dispatch(sortBook({value: e.target.value}))}>
        <option value="1">Name A → Z</option>
        <option value="2">Name Z → A</option>
      </select>
      <button className="btn btn-clear">CLEAR</button>
    </div>
  );
}
