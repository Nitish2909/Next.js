import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <h1 className="bg-amber-400 text-8xl">Hello From Next.js</h1>

      <Link
        className="bg-green-400 px-5 py-3 text-2xl font-bold  "
        href="/about"
      >
        About
      </Link>
{' '}
      <Link
        className="bg-green-400 px-5 py-3 text-2xl font-bold gap-2 "
        href="/service"
      >
        Service
      </Link>
    </div>
  );
};

export default page;
