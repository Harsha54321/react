import { useState, useContext, createContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import StudentRegistrationForm from './component/StudentRegistrationForm'
import UseeffectHook from './component/UseeffectHook'
import Timer from './component/Timer'
import UserefHook from './component/UserefHook'
import UseReducerHook from './component/UsereducerHook'
import First from './context/First'
import UseCallbackHook from './component/UseCallbackHook'
import EmployeeTable from './component/EmployeeTable'
import './App.css'
import TodoApp from './component/TodoApp'
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from './pages/DashBoard'




export const Pass = createContext()

function App() {
  const name = "kumar"

  return (
    <>
      {/* <TodoApp/> */}
      <Router>
        <div>

          <nav>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : undefined)} end>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : undefined)}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active-link" : undefined)}>
              Contact
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active-link" : undefined)}>
              Dashboard
            </NavLink>
          </nav>


          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/dashboard/*" element={<Dashboard />} />
              <Route path="*" element={<h2>404 - Page Not Found</h2>} />
            </Routes>
          </div>
        </div>
      </Router>

      {/* <BrowserRouter>
        <nav style={{ margin: 10 }}>
          <Link to="/Home" style={{ margin: 5 }}>Home</Link>
          <Link to="/about" style={{ margin: 5 }}>About</Link>
          <Link to="/contact" style={{ margin: 5 }}>Contact</Link>
        </nav>
        <Routes>
          <Route path='/Home' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/Contact' element={<Contact />} />
        </Routes>
      </BrowserRouter>


      <About />
      <Contact /> */}
      {/* <EmployeeTable/>
      <UseCallbackHook/>
      <div className='context'>
        App component
        <Pass.Provider value={name}>
          <First/>
        </Pass.Provider>

      </div>
      <UseReducerHook/>
      <UserefHook/>
      <Timer/>
      <UseeffectHook/>
      <StudentRegistrationForm/> */}
    </>
  )
}

export default App
