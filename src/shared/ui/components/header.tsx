import { LanguageSelector } from "./language-selector";

export const Header = () => {
  return (
    <header className="sw-header relative">
      <div className="sw-container">
        <div className="flex justify-center items-center">
          <img
            src="/assets/sw_logo.svg"
            alt="Star Wars Logo"
            className="h-24 w-auto md:h-32 lg:h-40"
          />
        </div>
      </div>
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
    </header>
  );
};
