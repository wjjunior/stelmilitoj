import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Share, Check } from "lucide-react";
import { useURLState } from "@/shared/lib/hooks/use-url-state";

export const ShareUrlButton = () => {
  const { t } = useTranslation();
  const { copyShareableURL } = useURLState();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const success = await copyShareableURL();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 px-2 sm:px-3 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition-colors text-sm font-medium"
      title={t("common.shareUrl")}
      data-testid="share-url-button"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4" />
          <span className="hidden sm:inline">{t("common.copied")}</span>
        </>
      ) : (
        <>
          <Share className="w-4 h-4" />
          <span className="hidden sm:inline">{t("common.share")}</span>
        </>
      )}
    </button>
  );
};
