"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-blue-50 px-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to Green Valley School
      </h1>
      <img
        src="/school.jpeg"
        alt="School Front"
        className="w-72 h-72 rounded-xl shadow-lg mb-6"
      />
      <p className="text-lg text-gray-700 text-center max-w-2xl">
        Green Valley School is committed to providing quality education and
        building the future of our students with discipline, knowledge, and
        creativity.
      </p>
    </main>
  );
};

export default HomePage;
