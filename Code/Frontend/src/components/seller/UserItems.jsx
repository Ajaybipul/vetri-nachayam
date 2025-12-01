import React, { useState, useEffect } from "react";
import axiosInstance from "../common/AxiosInstance";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const UserItems = () => {
  const [userItems, setUserItems] = useState([]);
  const navigate = useNavigate();
  const allItems = async () => {
    try {
      const res = await axiosInstance.get("/api/user/seller/getallitems", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setUserItems(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    allItems();
  }, []);

  const changeDate = (d) => {
    return new Date(d).toLocaleString("en-IN");
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 p-4">
      {userItems && userItems.length > 0 ? (
        userItems.map((item) => (
          <Card
            key={item._id}
            className="shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={`http://localhost:8000${item.photo.path}`}
              alt={item.photo.filename}
              className="h-48 w-full object-cover"
            />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-gray-700">
                Price: <span className="text-primary">₹{item.price}</span>
              </p>
              <p className="font-medium text-gray-700">Type: {item.type}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Posted: {changeDate(item.createdAt)}
              </p>
              <div className="flex justify-end mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                  onClick={() => navigate(`/item-details/${item._id}`)}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-center text-muted-foreground">
          No Items available at the moment
        </p>
      )}
    </div>
  );
};

export default UserItems;
