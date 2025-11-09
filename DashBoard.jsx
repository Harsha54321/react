import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./Dashboard.css";

function DashboardHome() {
    return <h3>Dashboard Overview</h3>;
}

function Profile() {
    return <h3>User Profile</h3>;
}

function Settings() {
    return <h3>Settings</h3>;
}

function Dashboard() {
    return (
        <div className="dashboard-container">
            <aside className="dashboard-sidebar">
                <h2>Dashboard</h2>
                <ul>
                    <li><Link to="">Overview</Link></li>
                    <li><Link to="profile">Profile</Link></li>
                    <li><Link to="settings">Settings</Link></li>
                </ul>
            </aside>

            <main className="dashboard-main">
                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="settings" element={<Settings />} />
                </Routes>
            </main>
        </div>
    );
}

export default Dashboard;
