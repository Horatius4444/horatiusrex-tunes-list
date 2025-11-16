"use client";

import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">HoratiusRex DIY The Complete Tunes List</h1>
      </div>
      <Link to="/add-song">
        <Button className="px-8 py-4 text-lg">Είσοδος</Button>
      </Link>
      <MadeWithDyad />
    </div>
  );
};

export default Index;