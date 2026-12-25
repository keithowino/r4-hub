import { useEffect, useId } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { SearchIcon } from "lucide-react";

const IS_MAC = typeof navigator !== "undefined" && /mac|iphone|ipad/i.test(navigator.userAgent);
const SHORTCUT_LABEL = IS_MAC ? "⌘K" : "Ctrl K";

/**
 * @param {string} [label]  Accessible name. Defaults to the placeholder.
 */
const SearchBar = ({ value, onChange, placeholder = "Search...", label = placeholder }) => {
  const inputId = useId();

  /** Focus and select the box on ⌘K / Ctrl+K, unless a dialog or drawer is open */
  useEffect(() => {
    const onKeyDown = (event) => {
      const isShortcut =
        (event.metaKey || event.ctrlKey) && !event.altKey && event.key?.toLowerCase() === "k";
      if (!isShortcut || event.defaultPrevented) return;
      if (document.querySelector('[role="dialog"]')) return;

      event.preventDefault();
      const input = document.getElementById(inputId);
      input?.focus();
      input?.select();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [inputId]);

  return (
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon className="size-4" aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        id={inputId}
        type="search"
        aria-label={label}
        aria-keyshortcuts="Control+K Meta+K"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
      />
      {/* No keyboard on phones, so no hint there */}
      <InputGroupAddon align="inline-end" className="max-sm:hidden">
        <Kbd>{SHORTCUT_LABEL}</Kbd>
      </InputGroupAddon>
    </InputGroup>
  );
};

export default SearchBar;
