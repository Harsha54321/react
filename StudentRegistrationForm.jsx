import React, { useState } from "react";

export default function Input() {
    const [name, setName]=useState("");
    const [isChecked, setIsChecked]=useState(false);
    const [form, setForm] = useState({
        username: "",
        fathername:"",
        email: "",
        password: "",
        terms: false,
    });
    const [error, setError] = useState("");
    const handleInput = (e) => {
        const { name, type, value, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };
    const handleSubmut = (e) => {
        e.preventDefault();
        if (!form.username || !form.email || !form.password) {
            setError("All fields are required");
            return;
        }
        if (!form.terms) {
            setError("Accept check box");
            return;
        }
        setError("");
        alert("Form data is submitted");
        console.log(form);
    };

    return (
        <div>
            <h1>Controlled text input</h1>
            <input
                type="text"
                value={name}
                placeholder="enter name"
                onChange={(e) => setName(e.target.value)}
            />
            <form onSubmit={handleSubmut}>
                <h2>Register form data</h2>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <input
                    type="text"
                    name="username"
                    placeholder="enter name"
                    value={form.username}
                    onChange={handleInput}
                />
                <br />
                <input
                    type="text"
                    name="fathername"
                    placeholder="enter your fathername"
                    value={form.fathername}
                    onChange={handleInput}
                />
                <br />
                <input
                    type="email"
                    name="email"
                    placeholder="enter email"
                    value={form.email}
                    onChange={handleInput}
                />
                <br />
                <input
                    type="radio"
                    name="email"
                    placeholder="enter email"
                    value={form.email}
                    onChange={handleInput}
                />
                <br />
                <input
                    type="password"
                    name="password"
                    placeholder="enter password"
                    value={form.password}
                    onChange={handleInput}
                />
                <br />
                <p><input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={handleInput} 
                /> Terms&Conditions</p>
                
                <br />
                <button type="submit">Submit</button>
            </form>

        </div>
    );
} 

// import React, { useState } from "react";

// export default function StudentRegistrationForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     gender: "",
//     dob: "",
//     course: "",
//     address: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.name.trim()) newErrors.name = "Name is required";
//     if (!formData.email.includes("@")) newErrors.email = "Valid email required";
//     if (formData.phone.length !== 10)
//       newErrors.phone = "Phone must be 10 digits";
//     if (!formData.gender) newErrors.gender = "Select gender";
//     if (!formData.dob) newErrors.dob = "Date of birth required";
//     if (!formData.course) newErrors.course = "Select a course";
//     if (!formData.address.trim()) newErrors.address = "Address required";
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const formErrors = validate();
//     setErrors(formErrors);
//     if (Object.keys(formErrors).length === 0) {
//       setSubmitted(true);
//       console.log("Submitted Data:", formData);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
//           Student Registration Form
//         </h2>

//         {submitted && (
//           <p className="text-green-600 text-center mb-4 font-medium">
//             ✅ Registration Successful!
//           </p>
//         )}

//         {/* Name */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Full Name</label>
//           <input
//             type="text"
//             name="name"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             value={formData.name}
//             onChange={handleChange}
//           />
//           {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
//         </div>

//         {/* Email */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             value={formData.email}
//             onChange={handleChange}
//           />
//           {errors.email && (
//             <p className="text-red-500 text-sm">{errors.email}</p>
//           )}
//         </div>

//         {/* Phone */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Phone</label>
//           <input
//             type="number"
//             name="phone"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             value={formData.phone}
//             onChange={handleChange}
//           />
//           {errors.phone && (
//             <p className="text-red-500 text-sm">{errors.phone}</p>
//           )}
//         </div>

//         {/* Gender */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Gender</label>
//           <div className="flex gap-4">
//             {["Male", "Female", "Other"].map((g) => (
//               <label key={g}>
//                 <input
//                   type="radio"
//                   name="gender"
//                   value={g}
//                   checked={formData.gender === g}
//                   onChange={handleChange}
//                 />{" "}
//                 {g}
//               </label>
//             ))}
//           </div>
//           {errors.gender && (
//             <p className="text-red-500 text-sm">{errors.gender}</p>
//           )}
//         </div>

//         {/* DOB */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Date of Birth</label>
//           <input
//             type="date"
//             name="dob"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             value={formData.dob}
//             onChange={handleChange}
//           />
//           {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
//         </div>

//         {/* Course */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Course</label>
//           <select
//             name="course"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             value={formData.course}
//             onChange={handleChange}
//           >
//             <option value="">-- Select Course --</option>
//             <option value="B.Tech">B.Tech</option>
//             <option value="B.Sc">B.Sc</option>
//             <option value="B.Com">B.Com</option>
//             <option value="B.A">B.A</option>
//           </select>
//           {errors.course && (
//             <p className="text-red-500 text-sm">{errors.course}</p>
//           )}
//         </div>

//         {/* Address */}
//         <div className="mb-4">
//           <label className="block font-semibold mb-1">Address</label>
//           <textarea
//             name="address"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             rows="3"
//             value={formData.address}
//             onChange={handleChange}
//           />
//           {errors.address && (
//             <p className="text-red-500 text-sm">{errors.address}</p>
//           )}
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }