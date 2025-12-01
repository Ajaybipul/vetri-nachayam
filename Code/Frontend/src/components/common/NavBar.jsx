import React, { useContext } from "react";
import { UserContext } from "../../App";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";

const NavBar = ({ setSelectedComponent }) => {
  const { userData } = useContext(UserContext); 
  const navigate = useNavigate();

  if (!userData) {
    return null; 
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login"); 
  };

  const handleOptionClick = (component) => {
    setSelectedComponent(component);
  };

  return (
    <header className="w-full shadow-md bg-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Brand */}
        <h3 className="text-2xl font-bold text-emerald-700">RentEase</h3>

        {/* Navigation */}
        <NavigationMenu>
          <NavigationMenuList className="flex space-x-6">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <NavLink
                  onClick={() => handleOptionClick("home")}
                  className="text-gray-700 hover:text-emerald-700 transition"
                >
                  Home
                </NavLink>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {userData?.type === "seller" && (
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <NavLink
                    onClick={() => handleOptionClick("allItem")}
                    className="text-gray-700 hover:text-emerald-700 transition"
                  >
                    Items
                  </NavLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            )}
          </NavigationMenuList>
        </NavigationMenu>

        {/* User + Logout */}
        <div className="flex items-center gap-4">
          <h5 className="text-gray-800">Hi {userData?.name}</h5>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-red-500 text-red-600 hover:bg-red-50"
            size="sm"
          >
            Log Out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
