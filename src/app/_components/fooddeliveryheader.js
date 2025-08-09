"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const Foooddeliveryheader = () => {
  const [details, setdetails] = useState();
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    const data = localStorage.getItem("resturentUser");
    if (!data && pathName === "/food-delivery/dashboard") {
      router.push("/food-delivery");
    } else if (data && pathName === "/food-delivery") {
      router.push("/food-delivery");
    } else {
      setdetails(JSON.parse(data));
    }
  }, [pathName]);

  const handleLogout = () => {
    localStorage.removeItem("resturentUser");
    router.push("/food-delivery");
  };

  return (
    <div className="header">
      <div className="logo">
        <img
          src="/food-delivery-custom-design-logo-template_242462-original.webp"
          alt="Food Delivery Logo"
        />
      </div>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        {details && details.restaurantName ? (
          <>
            <li>
              <button  className="logout-button" onClick={handleLogout}>Logout</button>
            </li>
            <li>
              <Link href="/">Profile</Link>
            </li>
          </>
        ) : (
          <li>
            <Link href="/">Login/Signup</Link>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Foooddeliveryheader;
