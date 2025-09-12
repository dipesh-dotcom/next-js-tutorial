import React from "react";
import { notFound, redirect } from "next/navigation";

const generateRandom = (count: number) => {
  return Math.floor(Math.random() * count);
};

const ReviewPage = async ({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) => {
  const { productId, reviewId } = await params;

  const random = generateRandom(2);

  if (random == 1) {
    throw new Error("Error loading review");
  }

  if (parseInt(reviewId) > 1000) {
    // return notFound();
    return redirect("/products");
  }
  return (
    <div>
      <h1>
        Review {reviewId} for product {productId}
      </h1>
    </div>
  );
};

export default ReviewPage;
