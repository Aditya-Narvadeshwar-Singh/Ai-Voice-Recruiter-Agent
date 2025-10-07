"use client";
import { useUser } from "@/app/provider";
import Image from "next/image";
import React from "react";

function WelcomeContainer() {
  const {user} = useUser(); //add {} later on user
  return (
    <div className="bg-white p-5 rounded-xl flex justify-between items-center">
      <div>
        <h2 className="text-lg font-bold">Welcome Back,{user?.name}</h2>
        <h2 className="text-gray-500">
          AI-Driven Interview,Hassel-Free Hiring
        </h2>
      </div>
      {user && (
        <Image src={user?.picture} alt="userAvatar" width={50} height={50} />
      )}
      
    </div>
  );
}

export default WelcomeContainer;
