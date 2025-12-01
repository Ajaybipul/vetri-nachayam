import React, { useState } from "react";
import axiosInstance from "../common/AxiosInstance";
import { toast } from "sonner";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const SellerHome = () => {
  const [item, setItem] = useState({
    name: "",
    price: "",
    type: "",
    details: "",
    photo: null,
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem({ ...item, [name]: value });
  };

  const handleItemTypeChange = (value) => {
    setItem({ ...item, type: value });
  };

  const handleDocumentChange = (e) => {
    const file = e.target.files[0];
    setItem({ ...item, photo: file });
  };

  const postingItem = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", item.name);
    formData.append("address", item.address);
    formData.append("price", item.price);
    formData.append("type", item.type);
    formData.append("phone", item.phone);
    formData.append("details", item.details);
    formData.append("photo", item.photo);

    try {
      const res = await axiosInstance.post("/api/user/seller/postingitem", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setItem({
          name: "",
          price: "",
          type: "",
          details: "",
          photo: null,
          address: "",
          phone: "",
        });
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex justify-center p-6">
      <Card className="w-full max-w-3xl shadow-lg rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-center text-primary">
            Sell Your Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={postingItem} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="name">Item Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={item.name}
                  onChange={handleChange}
                  placeholder="Enter item name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="price">Item Price</Label>
                <Input
                  id="price"
                  name="price"
                  value={item.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                />
              </div>
              <div>
                <Label>Item Type</Label>
                <Select onValueChange={handleItemTypeChange} value={item.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Household">Household</SelectItem>
                    <SelectItem value="Automobiles">Automobiles</SelectItem>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="photo">Item Photo</Label>
                <Input
                  id="photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  onChange={handleDocumentChange}
                />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  name="address"
                  value={item.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Seller Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="number"
                value={item.phone}
                onChange={handleChange}
                placeholder="Enter phone"
                required
              />
            </div>

            <div>
              <Label htmlFor="details">Details</Label>
              <Textarea
                id="details"
                name="details"
                value={item.details}
                onChange={handleChange}
                placeholder="Enter item details"
                required
              />
            </div>

            <div className="flex justify-center">
              <Button type="submit" className="px-6 py-2 rounded-xl">
                Submit
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerHome;
