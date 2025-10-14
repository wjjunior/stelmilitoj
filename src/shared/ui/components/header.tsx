import { LanguageSelector } from "./language-selector";
import { ShareUrlButton } from "./share-url-button";

export const Header = () => {
  return (
    <header className="sw-header relative">
      <div className="sw-container">
        <div className="flex justify-center items-center relative">
          <img
            src="/assets/sw_logo.svg"
            alt="Star Wars Logo"
            className="h-16 w-auto sm:h-20 md:h-24 lg:h-32 xl:h-40"
          />
          <div className="absolute top-0 right-0 sm:top-2 sm:right-2 flex items-center gap-2">
            <ShareUrlButton />
            <LanguageSelector />
          </div>
        </div>
      </div>
    </header>
  );
};
