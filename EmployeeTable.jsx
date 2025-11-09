import React, { useState, useCallback } from "react";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  // useCallback to prevent re-creation of function on every render
  const handleAddEmployee = useCallback(() => {
    if (!name || !age || !department) {
      alert("Please fill all the fields before adding!");
      return;
    }

    const newEmployee = { name, age, department };
    setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);

    // Clear input fields
    setName("");
    setAge("");
    setDepartment("");
  }, [name, age, department]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Employee Details Table</h2>

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAddEmployee} style={styles.button}>
          Add Employee
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Age</th>
            <th style={styles.th}>Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="3" style={styles.noData}>
                No employees added yet.
              </td>
            </tr>
          ) : (
            employees.map((emp, index) => (
              <tr key={index}>
                <td style={styles.td}>{emp.name}</td>
                <td style={styles.td}>{emp.age}</td>
                <td style={styles.td}>{emp.department}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// Inline CSS styles
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "600px",
    margin: "auto",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    gap: "10px",
  },
  input: {
    flex: "1",
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    backgroundColor: "#007BFF",
    color: "white",
    padding: "10px",
    textAlign: "left",
  },
  td: {
    padding: "8px",
    borderBottom: "1px solid #ddd",
  },
  noData: {
    textAlign: "center",
    color: "#888",
    padding: "12px",
  },
};

export default EmployeeTable;