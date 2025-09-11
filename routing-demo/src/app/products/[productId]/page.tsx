import React from "react";
import { Metadata } from "next";

type Props = {
  params: Promise<{ productId: string }>;
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const id = (await params).productId;
  const title = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(`iPhone ${id}`);
    });
  });
  return {
    title: `Product ${title}`,
  };
};

const Product = async ({ params }: Props) => {
  const productId = (await params).productId;
  return (
    <div>
      <h1>Product details {productId} </h1>
    </div>
  );
};

export default Product;
