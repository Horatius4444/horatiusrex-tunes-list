"use client";

import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleEnter = () => {
    navigate("/add-song");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <LanguageSwitcher />
      <MadeWithDyad />
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-foreground font-display">{t('appTitle')}</h1>
      </div>
      <Button onClick={handleEnter} className="px-6 py-3 text-lg rounded-full">
        {t('enter')}
      </Button>
    </div>
  );
};

export default Index;