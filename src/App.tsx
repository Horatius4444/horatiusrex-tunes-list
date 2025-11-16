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

interface Song {
  title: string;
  date: Date;
}

const queryClient = new QueryClient();

const App = () => {
  // Initialize songs state from localStorage or an empty array
  const [songs, setSongs] = useState<Song[]>(() => {
    if (typeof window !== 'undefined') {
      const savedSongs = localStorage.getItem("horatiusrex_songs");
      if (savedSongs) {
        // Parse dates correctly when loading from localStorage
        return JSON.parse(savedSongs).map((song: any) => ({
          ...song,
          date: new Date(song.date),
        }));
      }
    }
    return [];
  });

  // Save songs to localStorage whenever the songs state changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("horatiusrex_songs", JSON.stringify(songs));
    }
  }, [songs]);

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
              element={<ViewSongsPage songs={songs} onClearSongs={handleClearSongs} />}
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;