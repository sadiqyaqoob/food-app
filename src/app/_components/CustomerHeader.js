"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const CustomerHeader = () => {
  const [details, setDetails] = useState(null);
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    const data = localStorage.getItem("resturentUser");
    if (!data && pathName === "/food-delivery/dashboard") {
      router.push("/food-delivery");
    } else {
      setDetails(JSON.parse(data));
    }
  }, [pathName]);

  const handleLogout = () => {
    localStorage.removeItem("resturentUser");
    setDetails(null);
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
        <li>
          <Link href="/login">Login</Link>
        </li>
        <li>
          <Link href="/signup">Signup</Link>
        </li>
        <li>
          <Link href="/cart">Cart</Link>
        </li>
        <li>
          <Link href="/add-resturent">Add Resturent</Link>
        </li>
        {details && (
          <li>
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </li>
        )}
      </ul>
    </div>
  );
};

export default CustomerHeader;
