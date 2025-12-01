import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "./AxiosInstance";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {NavigationMenu, NavigationMenuList, NavigationMenuLink, NavigationMenuItem} from "../ui/navigation-menu"


const Register = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    type: "customer",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data?.name || !data?.email || !data?.password) {
      return toast.error("Please fill all fields");
    }

    axiosInstance
      .post(`/api/user/register`, data)
      .then((response) => {
        if (response.data.success) {
          toast.success(response.data.message);
          navigate("/login");
        } else {
          toast.error(response.data.message);
        }
      })
      .catch((error) => {
        toast.error("Something went wrong. Try again.");
        console.error(error);
      });
  };

  return (
    <>
      {/* Navbar */}
      <header className="w-full shadow-md bg-white">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <h2 className="text-2xl font-bold text-emerald-700">RentEase</h2>

          <NavigationMenu >
            <NavigationMenuList className="flex space-x-6">
              <NavigationMenuItem>
                <Link to="/">
                  <NavigationMenuLink className="text-gray-700 hover:text-emerald-700 transition">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/login">
                  <NavigationMenuLink className="text-gray-700 hover:text-emerald-700 transition">
                    Login
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/register">
                  <NavigationMenuLink className="text-gray-700 hover:text-emerald-700 transition">
                    Register
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>

      {/* Register Form */}
      <div className="flex justify-center items-center min-h-[80vh] bg-emerald-50 px-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-semibold text-emerald-700">
              Register
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={data.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={data.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Register As */}
              <div>
                <Label htmlFor="type">Register As</Label>
                <Select
                  onValueChange={(val) => setData({ ...data, type: val })}
                  defaultValue={data.type}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="seller">Seller</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                Sign Up
              </Button>
            </form>
          </CardContent>
          <CardFooter className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-emerald-700 font-medium hover:underline"
              >
                Sign In
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default Register;
