
import React, { useEffect, useState } from "react";
import axios from "axios";

const Edit = ({
  editEmployee,
  getEmployees,
  setEditEmployee,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editEmployee) {
      setName(editEmployee.name);
      setEmail(editEmployee.email);
    }
  }, [editEmployee]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.put(
        `http://localhost:3000/employees/${editEmployee.id}`,
        {
          id: editEmployee.id,
          name,
          email,
        }
      );

      alert("Employee Updated Successfully");

      getEmployees();

      setEditEmployee(null);

      setName("");
      setEmail("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Edit Employee</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Update
        </button>

        <button
          type="button"
          onClick={() =>
            setEditEmployee(null)
          }
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default Edit;

