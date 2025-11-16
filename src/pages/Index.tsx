"use client";

import React, { useState } from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import SongInputForm from "@/components/SongInputForm";
import SongList from "@/components/SongList";

interface Song {
  title: string;
  date: Date;
}

const Index = () => {
  const [songs, setSongs] = useState<Song[]>([]);

  const handleAddSong = (newSong: Song) => {
    setSongs((prevSongs) => [...prevSongs, newSong]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Εβδομαδιαία Εκπομπή Μουσικής</h1>
        <p className="text-xl text-muted-foreground">
          Καταχωρήστε τα τραγούδια που παίξατε και δείτε τα ταξινομημένα.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <SongInputForm onAddSong={handleAddSong} />
        <SongList songs={songs} />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;