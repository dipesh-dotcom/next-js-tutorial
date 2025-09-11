import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Blog",
  },
};

const page = () => {
  return <h1>My blog</h1>;
};

export default page;
