
import React, { useState } from "react";
import axios from "axios";

const Create = ({ getEmployees, setShowCreate }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/employees",
        {
          name,
          email,
        }
      );

      alert("Employee Added Successfully");

      setName("");
      setEmail("");

      getEmployees();
      setShowCreate(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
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
          Save
        </button>

        <button
          type="button"
          onClick={() =>
            setShowCreate(false)
          }
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default Create;

