import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect, createContext } from "react";
import Home from "./components/common/Home";
import Login from "./components/common/Login";
import Register from "./components/common/Register";
import ItemDetails from "./components/common/ItemDetails";
import Dashboard from "./components/common/Dashboard";
import ProtectedRoute from "./components/common/ProtectedRoute"; 

export const UserContext = createContext();

function App() {
  const [userData, setUserData] = useState();
  const [userLoggedIn, setUserLoggedIn] = useState(false);

 const getData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");
      if (user && token) {
        setUserData(user);
        setUserLoggedIn(true);
      } else {
        setUserData(null);
        setUserLoggedIn(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <UserContext.Provider value={{ userData, userLoggedIn }}>
      <div className="flex flex-col min-h-screen">
        <Router>
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/item-details/:itemId" element={<ItemDetails />} />

              {/* 🔒 Protected Route */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="bg-muted text-center py-4 border-t">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} RentEase. All rights reserved.
            </p>
          </footer>
        </Router>
      </div>
    </UserContext.Provider>
  );
}

export default App;
