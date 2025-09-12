import Link from "next/link";
import React from "react";

const NewsArticle = async ({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: "en" | "es" | "fr" }>;
}) => {
  const { articleId } = await params;
  const { lang = "en" } = await searchParams;
  return (
    <div>
      <h1>News article {articleId}</h1>
      <p>Reading in {lang}</p>

      <Link href={`/articles/${articleId}?lang=en`}>Enlish</Link>
      <Link href={`/articles/i${articleId}?lang=es`}>Spanish</Link>
      <Link href={`/articles/${articleId}?lang=fr`}>French</Link>
    </div>
  );
};

export default NewsArticle;

/*
for client component use "use" hook to access params and searchParams

import {use} from 'react'

const {articleId} = use(params)
*/
