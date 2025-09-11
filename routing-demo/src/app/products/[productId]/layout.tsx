import React from "react";

const ProductDetailLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <h1>This is the product layout</h1>
    </>
  );
};

export default ProductDetailLayout;
