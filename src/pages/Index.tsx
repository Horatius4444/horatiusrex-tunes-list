"use client";

import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NavigationBar from "@/components/NavigationBar"; // Import the new component

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">HoratiusRex DIY The Complete Tunes List</h1>
      </div>
      {/* The existing button will be replaced by the navigation bar for consistency */}
      <NavigationBar currentPage={1} totalPages={3} />
      <MadeWithDyad />
    </div>
  );
};

export default Index;