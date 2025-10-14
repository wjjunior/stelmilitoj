import { useState, useMemo, useRef, useEffect } from "react";
import { Search, Check, ChevronDown, ChevronUp } from "lucide-react";
import styles from "./searchable-multi-select.module.scss";

export interface SearchableMultiSelectOption {
  value: string;
  label: string;
}

interface SearchableMultiSelectProps {
  options: SearchableMultiSelectOption[];
  selectedValues: string[];
  onSelectionChange: (selectedValues: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  title?: string;
}

export const SearchableMultiSelect = ({
  options,
  selectedValues,
  onSelectionChange,
  searchPlaceholder = "Search...",
  className = "",
  title = "Select",
}: SearchableMultiSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pendingSelection, setPendingSelection] =
    useState<string[]>(selectedValues);
  const [dropdownPosition, setDropdownPosition] = useState<"left" | "right">(
    "left"
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredOptions = useMemo(() => {
    if (!searchTerm) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm]);

  const selectedOptions = useMemo(() => {
    return options.filter((option) => selectedValues.includes(option.value));
  }, [options, selectedValues]);

  const handleToggleOption = (value: string) => {
    if (pendingSelection.includes(value)) {
      setPendingSelection(pendingSelection.filter((v) => v !== value));
    } else {
      setPendingSelection([...pendingSelection, value]);
    }
  };

  const handleClearAll = () => {
    setPendingSelection([]);
  };

  const handleApply = () => {
    onSelectionChange(pendingSelection);
    setIsOpen(false);
  };

  const checkDropdownPosition = () => {
    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const dropdownWidth = 200;
      const viewportWidth = window.innerWidth;

      if (rect.right + dropdownWidth > viewportWidth) {
        setDropdownPosition("right");
      } else {
        setDropdownPosition("left");
      }
    }
  };

  useEffect(() => {
    setPendingSelection(selectedValues);
  }, [selectedValues]);

  useEffect(() => {
    if (isOpen) {
      checkDropdownPosition();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className={`relative inline-block w-full sm:w-fit ${className}`}
      ref={dropdownRef}
    >
      <div
        className="min-h-10 sm:min-h-11 px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-md cursor-pointer hover:border-gray-500 focus-within:ring-2 focus-within:ring-yellow-400 focus-within:border-transparent w-full sm:w-fit sm:min-w-32"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2 min-w-0">
            <span className="text-white text-xs sm:text-sm font-semibold truncate">
              {title}
            </span>
            {selectedOptions.length > 0 && (
              <span className="text-gray-400 text-xs sm:text-sm flex-shrink-0">
                ({selectedOptions.length})
              </span>
            )}
          </div>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          )}
        </div>
      </div>

      {isOpen && (
        <div
          className={`absolute top-full z-50 mt-1 bg-gray-800 border border-gray-600 rounded-md shadow-lg max-h-80 overflow-hidden flex flex-col w-full sm:min-w-full sm:w-max ${
            styles.dropdownContainer
          } ${dropdownPosition === "right" ? "right-0" : "left-0"}`}
        >
          <div className="p-2 border-b border-gray-600">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white placeholder-gray-400 text-sm"
                autoFocus
              />
            </div>
          </div>

          <div
            className={`flex-1 overflow-y-auto max-h-48 ${styles.customScrollbar}`}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const isSelected = pendingSelection.includes(option.value);
                return (
                  <div
                    key={option.value}
                    className="flex items-center gap-2 sm:gap-3 px-3 py-2 hover:bg-gray-700 cursor-pointer"
                    onClick={() => handleToggleOption(option.value)}
                  >
                    <div
                      className={`w-4 h-4 border-2 rounded flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? "bg-yellow-400 border-yellow-400"
                          : "border-gray-400"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-black" />}
                    </div>
                    <span className="text-white text-xs sm:text-sm truncate">
                      {option.label}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="px-3 py-4 text-center text-gray-400 text-xs sm:text-sm">
                No options found
              </div>
            )}
          </div>

          <div className="p-2 border-t border-gray-600 flex-shrink-0">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClearAll}
                className="flex-1 px-3 py-2 text-xs sm:text-sm text-gray-300 hover:bg-gray-700 rounded-md border border-gray-600 hover:border-gray-500 transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="flex-1 px-3 py-2 text-xs sm:text-sm text-black bg-yellow-400 hover:bg-yellow-500 rounded-md font-medium transition-colors"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
