"use client";

import React from "react";
import SongList from "@/components/SongList";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { showError, showSuccess } from "@/utils/toast";
import { format } from "date-fns";
import NavigationBar from "@/components/NavigationBar";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch"; // Import Switch component
import { Label } from "@/components/ui/label"; // Import Label component

interface Song {
  title: string;
  date: Date;
}

interface ViewSongsPageProps {
  songs: Song[];
  onClearSongs: () => void;
  onSaveSongs: (songs: Song[]) => void; // New prop for manual save
  autoSaveEnabled: boolean; // New prop for autosave state
  setAutoSaveEnabled: (enabled: boolean) => void; // New prop for autosave setter
}

const ViewSongsPage: React.FC<ViewSongsPageProps> = ({ 
  songs, 
  onClearSongs, 
  onSaveSongs, 
  autoSaveEnabled, 
  setAutoSaveEnabled 
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleClearSongs = () => {
    if (window.confirm(t("confirmClearSongs"))) {
      onClearSongs();
      showSuccess(t("listClearedSuccess"));
    } else {
      showError(t("clearCancelled"));
    }
  };

  const handleExportSongs = () => {
    if (songs.length === 0) {
      showError(t("noSongsToExport"));
      return;
    }

    const sortedSongs = [...songs].sort((a, b) =>
      a.title.localeCompare(b.title)
    );

    const formattedSongs = sortedSongs
      .map((song, index) => `${index + 1}. ${song.title} - ${format(song.date, "yyyy-MM-dd")}`)
      .join("\n");

    const blob = new Blob([formattedSongs], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "horatiusrex_songs.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showSuccess(t("songsExportedSuccess"));
  };

  const handleSave = () => {
    onSaveSongs(songs); // Call the passed save function
  };

  const handleToggleAutosave = (checked: boolean) => {
    setAutoSaveEnabled(checked);
    if (checked) {
      showSuccess(t("autosaveEnabledToast"));
    } else {
      showError(t("autosaveDisabledToast"));
    }
  };

  const handleExitApp = () => {
    if (!autoSaveEnabled) {
      showError(t("autosaveDisabledToast")); // Remind user to save manually
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <LanguageSwitcher />
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground font-display">{t('songListTitle')}</h1>
        <p className="text-xl text-muted-foreground">
          {t('songListDescription')}
        </p>
      </div>
      <div className="w-full max-w-2xl mb-8">
        <SongList songs={songs} />
      </div>
      <div className="flex flex-wrap justify-center gap-4 mb-4">
        <Button onClick={handleExportSongs} className="px-6 py-3 text-lg">
          {t('exportToFileButton')}
        </Button>
        <Button onClick={handleClearSongs} variant="destructive" className="px-6 py-3 text-lg">
          {t('clearListButton')}
        </Button>
        <Button onClick={handleSave} variant="default" className="px-6 py-3 text-lg bg-green-600 hover:bg-green-700 text-white">
          {t('saveButton')}
        </Button>
        <Button onClick={handleExitApp} variant="outline" className="px-6 py-3 text-lg border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
          {t('exitAppButton')}
        </Button>
      </div>
      <div className="flex items-center space-x-2 mb-8">
        <Switch
          id="autosave-mode"
          checked={autoSaveEnabled}
          onCheckedChange={handleToggleAutosave}
        />
        <Label htmlFor="autosave-mode" className="text-foreground text-lg">{t('autosaveToggle')}</Label>
      </div>
      <NavigationBar currentPage={3} totalPages={3} />
      <MadeWithDyad />
    </div>
  );
};

export default ViewSongsPage;