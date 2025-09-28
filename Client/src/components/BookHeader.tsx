import { useDispatch, useSelector } from "react-redux";
import { addStudent } from "../redux/slice/book.slice";
import { Button, Modal } from "antd";
import { useState } from "react";
import { getInputValue } from "../redux/slice/form.slice";
export default function StudentHeader() {
  const value = useSelector((state) => state.form);
  const listStudent = useSelector((state) => state.totalStudents);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    dispatch(
      addStudent({
        id: Number(listStudent[listStudent.length - 1].id) + 1,
        name: value.name,
        author: value.author,
        published: value.published,
        genre: value.genre,
      })
    );
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      <div>
        <h1 className="title">📚 Book Library Manager</h1>
        <Button className="btn btn-add" onClick={showModal}>
          ADD BOOK
        </Button>
      </div>
      <Modal
        title="Add Book"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <label>Name</label>
        <input
          type="text"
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
    </>
  );
}
