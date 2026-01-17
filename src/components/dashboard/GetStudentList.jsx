"use client";

import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { FiDownload, FiPrinter, FiEdit, FiMail, FiTrash } from "react-icons/fi";
import { Tooltip, Switch } from "@mui/material";
import EditStudent from "./EditStudent";
import { generateCertificatePdf } from "../../utils/generateCertificatePdf";

const GetStudentList = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);

  // ✅ Toggle approval
  const toggleApproval = async (id, currentValue) => {
    try {
      const response = await fetch(`/api/addStudent/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved: !currentValue }),
      });

      if (response.ok) {
        setRows((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, isApproved: !currentValue } : row
          )
        );
      }
    } catch (error) {
      console.error("Failed to update approval:", error);
    }
  };

  // ✅ Fetch students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/addStudent");
      const result = await response.json();

      if (result.success) {
        const formattedData = result.data.map((student, index) => ({
          ...student,
          id: student._id, // required by DataGrid
          displayId: index + 1,
        }));
        setRows(formattedData);
      }
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ✅ Delete student
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`/api/addStudent/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchStudents();
      } else {
        alert("Failed to delete student");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // ✅ Table columns
  const columns = [
    { field: "displayId", headerName: "#", width: 60 },

    { field: "studentName", headerName: "Student Name", width: 160 },

    {
      field: "referenceNumber",
      headerName: "Reference Number",
      width: 160,
    },

    { field: "code", headerName: "Code", width: 120 },

    {
      field: "issueDate",
      headerName: "Issue Date",
      width: 150,
      renderCell: (params) => new Date(params.value).toLocaleDateString(),
    },

    { field: "email", headerName: "Email", width: 200 },

    { field: "centerName", headerName: "Center Name", width: 160 },

    {
      field: "isApproved",
      headerName: "Approved",
      width: 120,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Switch
          checked={params.row.isApproved}
          color="success"
          onChange={() => toggleApproval(params.row.id, params.row.isApproved)}
        />
      ),
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 220,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-3 justify-center w-full">
          <Tooltip title="Download">
            <button
              onClick={() => generateCertificatePdf(params.row)}
              className="hover:text-blue-600"
            >
              <FiDownload size={18} />
            </button>
          </Tooltip>

          <Tooltip title="Print">
            <button className="hover:text-gray-600">
              <FiPrinter size={18} />
            </button>
          </Tooltip>

          <Tooltip title="Edit">
            <button
              onClick={() =>
                setEditingStudent({
                  ...params.row,
                  _id: params.row.id,
                })
              }
              className="hover:text-yellow-600"
            >
              <FiEdit size={18} />
            </button>
          </Tooltip>

          <Tooltip title="Email">
            <button className="hover:text-green-600">
              <FiMail size={18} />
            </button>
          </Tooltip>

          <Tooltip title="Delete">
            <button
              onClick={() => handleDelete(params.row.id)}
              className="hover:text-red-600"
            >
              <FiTrash size={18} />
            </button>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <>
      <div
        style={{ height: 700, width: "100%" }}
        className="bg-white p-4 rounded-lg shadow"
      >
        <h2 className="text-xl font-bold mb-4">Student Records</h2>

        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10 } },
          }}
          disableRowSelectionOnClick
        />
      </div>

      {/* ✅ Edit Modal */}
      {editingStudent && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <EditStudent
            student={editingStudent}
            onClose={() => setEditingStudent(null)}
            onUpdated={fetchStudents}
          />
        </div>
      )}
    </>
  );
};

export default GetStudentList;
