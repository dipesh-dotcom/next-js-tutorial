"use client";

import React from "react";
import { useRouter } from "next/navigation";

const PlaceOrder = () => {
  const router = useRouter();
  const handleClick = () => {
    console.log("Order placed successfully");
    router.push("/");
  };
  return (
    <div>
      <h1>Place Order</h1>
      <button onClick={handleClick}>Place order</button>
    </div>
  );
};

export default PlaceOrder;
