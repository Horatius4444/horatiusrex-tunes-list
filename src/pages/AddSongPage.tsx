"use client";

import React from "react";
import SongInputForm from "@/components/SongInputForm";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showSuccess, showError } from "@/utils/toast";

interface Song {
  title: string;
  date: Date;
}

interface AddSongPageProps {
  onAddSong: (song: { title: string; date: Date }) => void;
  onAddSongsBatch: (songs: { title: string; date: Date }[]) => void;
}

const AddSongPage: React.FC<AddSongPageProps> = ({ onAddSong, onAddSongsBatch }) => {
  const navigate = useNavigate();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleAddSongAndNavigate = (newSong: Song) => {
    onAddSong(newSong);
    navigate("/view-songs"); // Navigate to the song list page after adding
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      showError("Δεν επιλέχθηκε αρχείο.");
      return;
    }

    if (file.type !== "text/plain") {
      showError("Παρακαλώ επιλέξτε ένα αρχείο κειμένου (.txt).");
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Clear the file input
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split("\n").map(line => line.trim()).filter(line => line.length > 0);
      
      if (lines.length === 0) {
        showError("Το αρχείο κειμένου είναι κενό ή δεν περιέχει τίτλους τραγουδιών.");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        return;
      }

      const newSongs: Song[] = lines.map(title => ({
        title,
        date: new Date(), // Assign current date to uploaded songs
      }));

      onAddSongsBatch(newSongs);
      showSuccess(`Προστέθηκαν ${newSongs.length} τραγούδια από το αρχείο!`);
      navigate("/view-songs"); // Navigate to the song list page after adding
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Clear the file input after successful upload
      }
    };
    reader.onerror = () => {
      showError("Σφάλμα κατά την ανάγνωση του αρχείου.");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Προσθήκη Νέου Τραγουδιού</h1>
        <p className="text-xl text-muted-foreground">
          Εισάγετε τα στοιχεία του τραγουδιού που παίξατε ή ανεβάστε ένα αρχείο.
        </p>
      </div>
      <div className="w-full max-w-md space-y-6">
        <SongInputForm onAddSong={handleAddSongAndNavigate} />

        <div className="border-t pt-6 space-y-4 p-4 border rounded-lg shadow-sm bg-card">
          <h2 className="text-2xl font-semibold text-foreground">Ανέβασμα Αρχείου Τραγουδιών</h2>
          <p className="text-muted-foreground text-sm">
            Επιλέξτε ένα αρχείο κειμένου (.txt) όπου κάθε γραμμή περιέχει τον τίτλο ενός τραγουδιού.
          </p>
          <div>
            <Label htmlFor="songFile" className="text-foreground">Επιλέξτε Αρχείο</Label>
            <Input
              id="songFile"
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              ref={fileInputRef}
              className="mt-1 block w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
          </div>
        </div>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default AddSongPage;