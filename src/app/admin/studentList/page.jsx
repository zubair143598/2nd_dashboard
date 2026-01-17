"use client";

import { useState } from "react";

import Modal from "../../../components/modals/Modal";
import AddStudent from "../../../components/dashboard/AddStudent";
import GetStudentList from "../../../components/dashboard/GetStudentList";

export default function StudentList() {
  const [open, setOpen] = useState(false);


  return (
    <div className="bg-white p-4 rounded shadow">
      <button
        onClick={() => setOpen(true)}
        className="bg-yellow-400 text-black px-4 py-2 mb-6 rounded font-semibold"
      >
        + ADD NEW STUDENT
      </button>

      <GetStudentList />

      {/* Modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <AddStudent closeForm={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
