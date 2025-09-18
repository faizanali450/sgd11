"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">Welcome to Faizan's Web</h2>
      <p className="mb-6 text-gray-600">This is a simple homepage built with Next.js and Tailwind CSS.</p>
      <div className="flex justify-center">
        <img
          src="sassy.jpg"
          alt="Web Image"
          width={190}
          height={190}
          className=" w-90 h-90 rounded shadow-md"
        />
      </div>
    </section>
  );
};

export default HomePage;
