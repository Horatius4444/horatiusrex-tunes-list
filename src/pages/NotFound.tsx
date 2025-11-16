import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background"> {/* Changed bg-gray-100 to bg-background */}
      <LanguageSwitcher />
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-foreground">{t('pageNotFoundTitle')}</h1> {/* Added text-foreground */}
        <p className="text-xl text-muted-foreground mb-4">{t('pageNotFoundMessage')}</p> {/* Changed text-gray-600 to text-muted-foreground */}
        <a href="/" className="text-primary hover:text-primary/80 underline"> {/* Changed text-blue-500 to text-primary */}
          {t('returnToHome')}
        </a>
      </div>
    </div>
  );
};

export default NotFound;