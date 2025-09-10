import React from "react";

const Product = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const productId = (await params).productId;
  return (
    <div>
      <h1>Product details {productId} </h1>
    </div>
  );
};

export default Product;
