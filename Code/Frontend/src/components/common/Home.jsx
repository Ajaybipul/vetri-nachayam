import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import AllItems from "./AllItems";

const Home = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleItemClick = (itemId) => {
    if (token) {
      navigate(`/item-details/${itemId}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <>
      {/* Navbar */}
      <header className="w-full shadow-md bg-white">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <h2 className="text-2xl font-bold text-emerald-700">RentEase</h2>

          <NavigationMenu>
            <NavigationMenuList className="flex space-x-6">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/"
                    className="text-gray-700 hover:text-emerald-700 transition"
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-emerald-700 transition"
                  >
                    Login
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    to="/register"
                    className="text-gray-700 hover:text-emerald-700 transition"
                  >
                    Register
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-emerald-50 py-20">
        <div className="container mx-auto flex flex-col items-center text-center px-6">
          <p className="text-3xl md:text-4xl font-semibold text-gray-800 leading-snug">
            Revitalizing Lives, <br /> Rebuilding Communities:{" "}
            <span className="text-emerald-700">RentEase</span>
          </p>
          <Link to="/register">
            <Button className="mt-6 px-6 py-3 text-lg rounded-2xl bg-emerald-600 hover:bg-emerald-700">
              Want to sell? Click here
            </Button>
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="container mx-auto px-6 my-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Our Products to Sell
        </h2>

        {/* Passing the click handler down */}
        <AllItems onItemClick={handleItemClick} />
      </section>
    </>
  );
};

export default Home;
