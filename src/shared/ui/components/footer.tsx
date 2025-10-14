import { useTranslation } from "react-i18next";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-700 border-t-4 border-yellow-400 py-8 text-center mt-12">
      <div className="sw-container">
        <p className="text-yellow-400 text-sm">{t("footer.forceBeWithYou")}</p>
      </div>
    </footer>
  );
};
