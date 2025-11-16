import React, { useState } from "react";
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
  const [songs, setSongs] = useState<Song[]>([]);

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