// import React from "react";
// import Button from "../../UI/Button";

// const Nav = ({
//   query,
//   setQuery,
//   setShowCreate,
// }) => {

//   const handleChange = (e) => {
//     setQuery(e.target.value);
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         gap: "20px",
//         alignItems: "center",
//         marginBottom: "20px",
//       }}
//     >
//       <h1>Axios CRUD</h1>

//       <input
//         type="text"
//         placeholder="Search by Name or Email..."
//         value={query}
//         onChange={handleChange}
//         style={{
//           padding: "8px",
//           width: "250px",
//         }}
//       />

//       <Button
//         title="ADD +"
//         onClick={() => setShowCreate(true)}
//       />
//     </div>
//   );
// };

// export default Nav;

import React from "react";
import Button from "../../UI/Button";

const Nav = ({
  query,
  setQuery,
  setShowCreate,
}) => {

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      <h1>Axios CRUD</h1>

      <input
        type="text"
        placeholder="Search by Name or Email..."
        value={query}
        onChange={handleChange}
        style={{
          padding: "8px",
          width: "250px",
        }}
      />

      <Button
        title="ADD +"
        onClick={() => setShowCreate(true)}
      />
    </div>
  );
};

export default Nav;