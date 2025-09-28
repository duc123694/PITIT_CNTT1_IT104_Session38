import React from "react";
import StudentList from "./BookList";
import StudentHeader from "./BookHeader";
import StudentFilter from "./BookFilter";
import { useSelector } from "react-redux";

const StudentManager: React.FC = () => {
  const students = useSelector((state) => state.totalStudents)
  return (
    <div className="manager-container">
      {/* Header */}
      <StudentHeader />
      {/* Filter */}
      <StudentFilter />
      {/* Student List */}
      <StudentList students={students} />
    </div>
  );
};

export default StudentManager;
