import { useState } from 'react';
import "../../App.css";
import Navbar from "../navbar";
import Profile from "../profile";

export default function Patient() {
    const [currentView, setCurrentView] = useState("vault");

    return (
        <>
            <Navbar
                onProfileClick={() => setCurrentView("profile")}
                onTabClick={(tab) => setCurrentView(tab)}
                activeTab={currentView}
            />
            <div className="dashboard-container">
                {currentView === "vault" && <p>welcome to document portal</p>}
                {currentView === "profile" && <Profile />}
            </div>
        </>
    );
}