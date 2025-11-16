"use client";

import React from "react";
import SongInputForm from "@/components/SongInputForm";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useNavigate } from "react-router-dom";

interface Song {
  title: string;
  date: Date;
}

interface AddSongPageProps {
  onAddSong: (song: { title: string; date: Date }) => void;
}

const AddSongPage: React.FC<AddSongPageProps> = ({ onAddSong }) => {
  const navigate = useNavigate();

  const handleAddSongAndNavigate = (newSong: Song) => {
    onAddSong(newSong);
    navigate("/view-songs"); // Navigate to the song list page after adding
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Προσθήκη Νέου Τραγουδιού</h1>
        <p className="text-xl text-muted-foreground">
          Εισάγετε τα στοιχεία του τραγουδιού που παίξατε.
        </p>
      </div>
      <div className="w-full max-w-md">
        <SongInputForm onAddSong={handleAddSongAndNavigate} />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default AddSongPage;