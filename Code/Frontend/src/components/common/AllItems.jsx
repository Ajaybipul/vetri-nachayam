import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./AxiosInstance";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";

const AllItems = () => {
  const [items, setItems] = useState([]);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterType, setFilterType] = useState("");
  const navigate = useNavigate();

  const allItems = async () => {
    try {
      const res = await axiosInstance.get("/api/user/getallitems");
      setItems(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    allItems();
  }, []);

  const changeDate = (d) => {
    const date = new Date(d).toLocaleString("en-US", { timeZone: "UTC" });
    return `${date}`;
  };

  const handleViewDetails = (id) => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(`/item-details/${id}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="mt-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Input
          type="text"
          placeholder="Search by title..."
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
          className="w-64"
        />
        <Select onValueChange={(value) => setFilterType(value)}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Select Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="House hold">House hold</SelectItem>
            <SelectItem value="Auto Mobiles">Auto Mobiles</SelectItem>
            <SelectItem value="Accessories">Accessories</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Items List */}
      <div className="grid mt-8 gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items && items.length > 0 ? (
          items
            .filter(
              (item) =>
                filterTitle === "" ||
                item.name.toLowerCase().includes(filterTitle.toLowerCase())
            )
            .filter(
              (item) => filterType === "" || item.type.includes(filterType)
            )
            .map((item) => (
              <Card
                key={item._id}
                className="overflow-hidden border shadow-md hover:shadow-lg transition"
              >
                <CardHeader className="p-0">
                  <img
                    src={`http://localhost:8000${item.photo.path}`}
                    alt={item.photo.filename}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </CardTitle>
                  <div className="mt-2 text-sm text-gray-600 space-y-1">
                    <p>
                      <span className="font-medium">Price (₹):</span>{" "}
                      {item.price}
                    </p>
                    <p>
                      <span className="font-medium">Type:</span> {item.type}
                    </p>
                    <p className="text-xs text-teal-600">
                      {changeDate(item.createdAt)}
                    </p>
                  </div>

                  <Button
                    onClick={() => handleViewDetails(item._id)}
                    variant="outline"
                    className="mt-4 w-full border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No items available at the moment
          </p>
        )}
      </div>
    </div>
  );
};

export default AllItems;
