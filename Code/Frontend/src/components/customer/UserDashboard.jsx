import React, { useEffect, useState } from "react";
import axiosInstance from "../common/AxiosInstance";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";

const UserDashboard = () => {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const fetchItems = async () => {
    try {
      const res = await axiosInstance.get("/api/user/getallitems", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log("Fetched Items:", res.data.data);
      setItems(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-IN");
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {items.length > 0 ? (
        items.map((item) => (
          <Card
            key={item._id}
            className="overflow-hidden border shadow-md hover:shadow-lg transition"
          >
            <CardHeader className="p-0">
              <img
                src={`http://localhost:8000${item.photo.path}`}
                alt={item.photo.filename}
                className="w-full h-56 object-cover"
              />
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg font-semibold text-gray-800">
                {item.name}
              </CardTitle>
              <div className="mt-2 text-sm text-gray-600 space-y-1">
                <p>
                  <span className="font-medium">Price:</span> ₹{item.price}
                </p>
                <p>
                  <span className="font-medium">Type:</span> {item.type}
                </p>
                <p className="text-xs text-teal-600">
                  Posted: {formatDate(item.createdAt)}
                </p>
              </div>

              <Button
                onClick={() => navigate(`/item-details/${item._id}`)}
                variant="outline"
                className="mt-4 w-full border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white"
              >
                Contact Now
              </Button>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-center text-gray-500 col-span-full">
          No items available at the moment.
        </p>
      )}
    </div>
  );
};

export default UserDashboard;
