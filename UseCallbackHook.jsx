// import React,{useCallback,useState} from "react";

// export default function UseCallbackHook(){
//     const [students, setStudents]=useState([]);
//     const [name, setName]=useState("");
//     const [age, setAge]=useState("");
//     const [department, setDepartment]=useState("");

//     const handleAddStudent=useCallback(()=>{
        
//         if ( !name || !age || !department ){
//             alert("please fill all fields");
//             return;
//         }  

//         const newStudents={name, age, department};

//         setStudents((prev)=>[...prev, newStudents]);
        
//         setName("");
//         setAge("");
//         setDepartment("");

//     },[name, age, department]);

//     return(
//         <div style={{margin:"20px"}}>
//             <h2>Student Details Table</h2>
//             <div style={{marginBottom:"15px"}}>
//                 <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
//                 <input type="number" placeholder="Age" value={age} onChange={(e)=>setAge(e.target.value)} />
//                 <input type="text" placeholder="Department" value={department} onChange={(e)=>setDepartment(e.target.value)} />
//                 <button onclick={handleAddStudent}>Add Student</button>
                
//             </div>

//             <table border="1" cellPadding="8">
//                 <thead>
//                     <tr>
//                         <th>Student Name</th>
//                         <th>Age</th>
//                         <th>Department</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {students.map((students, index)=>(
//                         <tr key={index}>
//                             <td>{students.name}</td>
//                             <td>{students.age}</td>
//                             <td>{students.department}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     )
// }


import React, { useState, useCallback } from "react";

function UseCallbackHook() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  const handleAddEmployee = useCallback(() => {
    if (!name || !age || !department) return alert("Please fill all fields");

    const newEmployee = { name, age, department };
    setEmployees((prev) => [...prev, newEmployee]);

    setName("");
    setAge("");
    setDepartment("");
  }, [name, age, department]);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Employee Details Table</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <button onClick={handleAddEmployee}>Add Employee</button>
      </div>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.age}</td>
              <td>{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UseCallbackHook;