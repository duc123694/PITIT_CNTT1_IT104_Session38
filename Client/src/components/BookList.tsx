import React, { useEffect, useState } from "react";
import type { Student } from "../redux/action/BookType";
import { useDispatch, useSelector } from "react-redux";
import { Button, Modal } from "antd";
import { deleteBook, updateBook } from "../redux/slice/book.slice";
import { getInputValue } from "../redux/slice/form.slice";
type StudentProp = {
  students: Student[];
};
export default function StudentList({ students }: StudentProp) {
  const value = useSelector((state) => state.form);
  const [index, setIndex] = useState(0);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    dispatch(
      updateBook({
        id: index,
        name: value.name,
        author: value.author,
        published: value.published,
        genre: value.genre,
      }),
    );
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useEffect(() => {}, [students]);
  return (
    <div className="student-list">
      {students.map((s) => (
        <div key={s.id} className="student-card">
          <div className="student-info">
            <h3>{s.name}</h3>
            <p style={{ color: "gray" }}>
              {s.author} • {s.published} • {s.genre}
            </p>
          </div>
          <div className="student-actions">
            <Button
              className="icon-btn"
              onClick={() => {
                showModal();
                dispatch(getInputValue({ field: "id", value: s.id }));
                dispatch(getInputValue({ field: "name", value: s.name }));
                dispatch(getInputValue({ field: "author", value: s.author }));
                dispatch(
                  getInputValue({ field: "published", value: s.published })
                );
                dispatch(getInputValue({ field: "genre", value: s.genre }));
                setIndex(s.id);
              }}
            >
              ✏️
            </Button>
            <button
              className="icon-btn"
              onClick={() => {
                if (confirm("U really want to delete this book?")) {
                  dispatch(deleteBook({ id: s.id }));
                }
              }}
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
      <Modal
        title="Edit Book"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <label>Name</label>
        <input
          type="text"
          value={value.name}
          style={{
            display: "flex",
            width: "95%",
            padding: "4px",
            borderRadius: "5px",
          }}
          onChange={(e) =>
            dispatch(getInputValue({ field: "name", value: e.target.value }))
          }
        />
        <label>Author</label>
        <input
          type="text"
          value={value.author}
          style={{
            display: "flex",
            width: "95%",
            padding: "4px",
            borderRadius: "5px",
          }}
          onChange={(e) =>
            dispatch(getInputValue({ field: "author", value: e.target.value }))
          }
        />
        <label>Published</label>
        <input
          type="text"
          value={value.published}
          style={{
            display: "flex",
            width: "95%",
            padding: "4px",
            borderRadius: "5px",
          }}
          onChange={(e) =>
            dispatch(
              getInputValue({ field: "published", value: e.target.value })
            )
          }
        />
        <label>Genre</label>
        <input
          type="text"
          value={value.genre}
          style={{
            display: "flex",
            width: "95%",
            padding: "4px",
            borderRadius: "5px",
          }}
          onChange={(e) =>
            dispatch(getInputValue({ field: "genre", value: e.target.value }))
          }
        />
      </Modal>
    </div>
  );
}
