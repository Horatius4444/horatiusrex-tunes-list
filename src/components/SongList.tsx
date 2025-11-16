"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";

interface Song {
  title: string;
  date: Date;
}

interface SongListProps {
  songs: Song[];
}

const SongList: React.FC<SongListProps> = ({ songs }) => {
  const sortedSongs = [...songs].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
  const { t } = useTranslation();

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-foreground">{t('songListTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        {sortedSongs.length === 0 ? (
          <p className="text-muted-foreground">{t('noSongsYet')}</p>
        ) : (
          <ul className="space-y-2">
            {sortedSongs.map((song, index) => (
              <li key={index} className="flex justify-between items-center p-3 border rounded-md bg-background text-foreground">
                <span className="font-medium">{index + 1}. {song.title}</span> {/* Added numbering here */}
                <span className="text-sm text-muted-foreground">{format(song.date, "PPP")}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default SongList;