import React, { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AddSongPage from "./pages/AddSongPage";
import ViewSongsPage from "./pages/ViewSongsPage";
import NotFound from "./pages/NotFound";
import { showSuccess, showError } from "@/utils/toast"; // Import toast utilities
import { useTranslation } from "react-i18next"; // Import useTranslation

interface Song {
  title: string;
  date: Date;
}

const queryClient = new QueryClient();

const App = () => {
  const { t } = useTranslation();

  // Initialize songs state from localStorage or an empty array
  const [songs, setSongs] = useState<Song[]>(() => {
    if (typeof window !== 'undefined') {
      const savedSongs = localStorage.getItem("horatiusrex_songs");
      if (savedSongs) {
        return JSON.parse(savedSongs).map((song: any) => ({
          ...song,
          date: new Date(song.date),
        }));
      }
    }
    return [];
  });

  // Initialize autosave state from localStorage, default to false
  const [autoSaveEnabled, setAutoSaveEnabled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedAutoSave = localStorage.getItem("horatiusrex_autosave");
      return savedAutoSave ? JSON.parse(savedAutoSave) : false;
    }
    return false;
  });

  // Effect to save autosave preference to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("horatiusrex_autosave", JSON.stringify(autoSaveEnabled));
    }
  }, [autoSaveEnabled]);

  // Function to explicitly save songs to localStorage
  const saveSongsToLocalStorage = (currentSongs: Song[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("horatiusrex_songs", JSON.stringify(currentSongs));
      showSuccess(t("songsSavedManually"));
    }
  };

  // Effect to automatically save songs if autosave is enabled
  useEffect(() => {
    if (autoSaveEnabled) {
      saveSongsToLocalStorage(songs);
    }
  }, [songs, autoSaveEnabled]); // Dependency on songs and autoSaveEnabled

  const handleAddSong = (newSong: Song) => {
    setSongs((prevSongs) => [...prevSongs, newSong]);
  };

  const handleAddSongsBatch = (newSongs: Song[]) => {
    setSongs((prevSongs) => [...prevSongs, ...newSongs]);
  };

  const handleClearSongs = () => {
    setSongs([]);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route 
              path="/add-song" 
              element={<AddSongPage onAddSong={handleAddSong} onAddSongsBatch={handleAddSongsBatch} />} 
            />
            <Route
              path="/view-songs"
              element={
                <ViewSongsPage 
                  songs={songs} 
                  onClearSongs={handleClearSongs} 
                  onSaveSongs={saveSongsToLocalStorage} // Pass the save function
                  autoSaveEnabled={autoSaveEnabled} // Pass autosave state
                  setAutoSaveEnabled={setAutoSaveEnabled} // Pass autosave setter
                />
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};
// Horatius4444's test change
export default App;
// Horatius4444's test change