import React, { useContext } from "react";
import { UserContext } from "../../App";
import SellerHome from "../seller/SellerHome";
import UserDashboard from "../customer/UserDashboard";

const UserPage = () => {
  const user = useContext(UserContext);

  let content;
  switch (user?.userData?.type) {
    case "seller":
      content = <SellerHome />;
      break;
    case "customer":
      content = <UserDashboard />;
      break;
    default:
      content = (
        <div className="flex flex-col items-center justify-center h-full py-10 text-center">
          <h2 className="text-xl font-semibold text-muted-foreground">
            No user type detected
          </h2>
          <p className="text-sm text-muted-foreground">
            Please log in again or contact support.
          </p>
        </div>
      );
      break;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {content}
    </div>
  );
};

export default UserPage;
