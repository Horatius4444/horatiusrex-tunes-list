"use client";

import React from "react";
import SongList from "@/components/SongList";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { showError, showSuccess } from "@/utils/toast";

interface Song {
  title: string;
  date: Date;
}

interface ViewSongsPageProps {
  songs: Song[];
  onClearSongs: () => void; // New prop for clearing songs
}

const ViewSongsPage: React.FC<ViewSongsPageProps> = ({ songs, onClearSongs }) => {
  const handleClearSongs = () => {
    if (window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε όλα τα τραγούδια;")) {
      onClearSongs();
      showSuccess("Η λίστα τραγουδιών εκκαθαρίστηκε!");
    } else {
      showError("Η εκκαθάριση ακυρώθηκε.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Λίστα Τραγουδιών</h1>
        <p className="text-xl text-muted-foreground">
          Όλα τα τραγούδια που έχετε προσθέσει, ταξινομημένα αλφαβητικά.
        </p>
      </div>
      <div className="w-full max-w-2xl mb-8">
        <SongList songs={songs} />
      </div>
      <div className="flex space-x-4 mb-4">
        <Link to="/add-song">
          <Button className="px-6 py-3 text-lg">Προσθήκη Νέου Τραγουδιού</Button>
        </Link>
        <Button onClick={handleClearSongs} variant="destructive" className="px-6 py-3 text-lg">
          Εκκαθάριση Λίστας
        </Button>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default ViewSongsPage;