import React, { useState } from "react";
import NavBar from "./NavBar";
import UserHome from "./UserHome";
import UserItems from "../seller/UserItems";

const Dashboard = () => {
  const [selectedComponent, setSelectedComponent] = useState("home");

  const renderSelectedComponent = () => {
    switch (selectedComponent) {
      case "home":
        return <UserHome />;
      case "allItem":
        return <UserItems />;
      default:
        return <UserHome />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <NavBar setSelectedComponent={setSelectedComponent} />
      
      <main className="flex-1 container mx-auto px-6 py-6">
        {renderSelectedComponent()}
      </main>
    </div>
  );
};

export default Dashboard;
