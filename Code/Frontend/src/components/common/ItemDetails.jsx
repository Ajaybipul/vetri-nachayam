import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosInstance from "./AxiosInstance";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { Separator } from "../ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const ItemDetails = () => {
  const { itemId } = useParams();
  const [itemDetail, setItemDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDetails = async () => {
    try {
      const res = await axiosInstance.get(`/api/user/fetchitemdetails/${itemId}`);
      if (res.data.success) {
        setItemDetail(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error Fetching Details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [itemId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh] gap-6">
        <Skeleton className="h-[300px] w-[400px] rounded-xl" />
        <div className="space-y-4 w-[350px]">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-10">
      {itemDetail && (
        <Card className="flex flex-col md:flex-row shadow-lg rounded-2xl overflow-hidden border">
          {/* Left side - Image */}
          <CardHeader className="w-full md:w-2/3 p-0">
            <img
              src={`http://localhost:8000${itemDetail.photo.path}`}
              alt={itemDetail.name}
              className="w-full h-full object-cover md:rounded-l-2xl"
            />
          </CardHeader>

          {/* Right side - Details */}
          <CardContent className="w-full md:w-1/3 p-6 bg-gray-50 flex flex-col justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-teal-700">
                {itemDetail.name}
              </CardTitle>
              <Separator className="my-4" />

              <div className="space-y-3 text-gray-700">
                <p>
                  <span className="font-semibold text-teal-600">Address:</span>{" "}
                  {itemDetail?.address}
                </p>
                <p>
                  <span className="font-semibold text-teal-600">Price (₹):</span>{" "}
                  {itemDetail?.price}
                </p>
                <p>
                  <span className="font-semibold text-teal-600">Contact:</span>{" "}
                  {itemDetail?.phone}
                </p>
                <p>
                  <span className="font-semibold text-teal-600">Type:</span>{" "}
                  {itemDetail?.type}
                </p>
              </div>

              <Separator className="my-4" />

              <p className="text-gray-600">
                <span className="font-semibold text-teal-600">Description:</span>{" "}
                {itemDetail?.details}
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white">
                <Link to="/dashboard">Back to Home</Link>
              </Button>
              <Button variant="outline" className="border-teal-600 text-teal-700">
                Contact Seller
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ItemDetails;
