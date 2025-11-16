"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { showSuccess, showError } from "@/utils/toast";

interface SongInputFormProps {
  onAddSong: (song: { title: string; date: Date }) => void;
}

const SongInputForm: React.FC<SongInputFormProps> = ({ onAddSong }) => {
  const [songTitle, setSongTitle] = useState("");
  const [playDate, setPlayDate] = useState<Date | undefined>(new Date());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (songTitle.trim() && playDate) {
      onAddSong({ title: songTitle.trim(), date: playDate });
      setSongTitle("");
      setPlayDate(new Date());
      showSuccess("Το τραγούδι προστέθηκε επιτυχώς!");
    } else {
      showError("Παρακαλώ συμπληρώστε τον τίτλο του τραγουδιού και την ημερομηνία.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg shadow-sm bg-card">
      <h2 className="text-2xl font-semibold text-foreground">Προσθήκη Νέου Τραγουδιού</h2>
      <div>
        <Label htmlFor="songTitle" className="text-foreground">Τίτλος Τραγουδιού</Label>
        <Input
          id="songTitle"
          type="text"
          placeholder="Εισάγετε τον τίτλο του τραγουδιού"
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="playDate" className="text-foreground">Ημερομηνία Εκπομπής</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-full justify-start text-left font-normal mt-1",
                !playDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {playDate ? format(playDate, "PPP") : <span>Επιλέξτε ημερομηνία</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={playDate}
              onSelect={setPlayDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      <Button type="submit" className="w-full">Προσθήκη Τραγουδιού</Button>
    </form>
  );
};

export default SongInputForm;