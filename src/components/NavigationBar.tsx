"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface NavigationBarProps {
  currentPage: number;
  totalPages: number;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ currentPage, totalPages }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handlePrevious = () => {
    if (currentPage === 2) {
      navigate("/");
    } else if (currentPage === 3) {
      navigate("/add-song");
    }
  };

  const handleNext = () => {
    if (currentPage === 1) {
      navigate("/add-song");
    } else if (currentPage === 2) {
      navigate("/view-songs");
    }
  };

  return (
    <div className="flex items-center justify-between w-full max-w-md mt-8 p-4 bg-card rounded-lg shadow-sm">
      <Button onClick={handlePrevious} disabled={currentPage === 1} className="px-4 py-2">
        {t('back')}
      </Button>
      <span className="text-lg font-semibold text-foreground">
        {t('page')} {currentPage} / {totalPages}
      </span>
      <Button onClick={handleNext} disabled={currentPage === totalPages} className="px-4 py-2">
        {t('next')}
      </Button>
    </div>
  );
};

export default NavigationBar;