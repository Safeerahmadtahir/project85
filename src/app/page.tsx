"use client";
import React from "react";


const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-100 to-indigo-200">
      
      <main className="flex flex-col items-center justify-center flex-1 p-6">
        <h1 className="text-5xl font-bold text-indigo-800 mb-4 text-center">
          Welcome to My Website
        </h1>
        <p className="text-gray-700 text-lg mb-6 text-center max-w-2xl">
          My name is Safeer Rajput. I am a passionate learner who is exploring modern technologies like Next.js, TypeScript, and Tailwind CSS. I enjoy creating clean and professional web projects while improving my programming skills step by step
        </p>
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=500&fit=crop"
          alt="Homepage Banner"
          className="rounded-2xl shadow-lg w-[900px] h-[500px] object-cover border-4 border-indigo-400"
        />
      </main>
      
    </div>
  );
};

export default HomePage;
