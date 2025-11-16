"use client";

import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const Index = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  const handleEnter = () => {
    navigate("/add-song"); // Navigate to the Add Song page
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <MadeWithDyad /> {/* Moved MadeWithDyad here */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">HoratiusRex DIY The Complete Tunes List</h1>
      </div>
      <Button onClick={handleEnter} className="px-6 py-3 text-lg rounded-full"> {/* Made button smaller and round */}
        Είσοδος
      </Button>
    </div>
  );
};

export default Index;