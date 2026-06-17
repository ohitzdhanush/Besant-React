
import React, { useEffect, useState } from "react";
import axios from "axios";
import Nav from "./components/Layout/Nav.jsx";
import Table from "./components/Profile Table/index";
import Create from "./components/Create/index";
import Edit from "./components/Edit/edit.jsx";
import Pagination from "./components/Pagination";


const Index = () => {
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

const recordsPerPage = 10;

  // GET
  const getEmployees = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/employees"
      );

      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:3000/employees/${id}`
      );

      getEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  // SEARCH
  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name
        .toLowerCase()
        .includes(query.toLowerCase()) ||
      employee.email
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <div>
      <Nav
        query={query}
        setQuery={setQuery}
        setShowCreate={setShowCreate}
      />

      {showCreate && (
        <Create
          getEmployees={getEmployees}
          setShowCreate={setShowCreate}
        />
      )}

      {editEmployee && (
        <Edit
          editEmployee={editEmployee}
          getEmployees={getEmployees}
          setEditEmployee={setEditEmployee}
        />
      )}

      <Table
        employees={filteredEmployees}
        handleDelete={handleDelete}
        handleEdit={setEditEmployee}
      />
    </div>
  );
};

export default Index;

