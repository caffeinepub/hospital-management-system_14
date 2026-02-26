import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { HospitalTable } from "../components/HospitalTable";
import { MapPin, Search, X } from "lucide-react";
import { useGetHospitalsByCity } from "../hooks/useQueries";

export function SearchByCityPage() {
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: results = [], isLoading, isFetching } = useGetHospitalsByCity(searchTerm);

  function handleSearch() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setSearchTerm(trimmed);
  }

  function handleClear() {
    setInputValue("");
    setSearchTerm("");
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSearch();
  }

  const hasSearched = searchTerm.length > 0;
  const showLoading = isLoading || isFetching;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="h-5 w-5 text-primary" />
          <h1 className="font-display text-2xl text-foreground">
            Search by City
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Find hospitals operating in a specific city.
        </p>
      </div>

      {/* Search bar */}
      <div className="flex gap-2 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter city name…"
            className="pl-9 pr-9"
            aria-label="City name search"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <Button onClick={handleSearch} disabled={!inputValue.trim() || showLoading}>
          Search
        </Button>
      </div>

      {/* Results */}
      {hasSearched && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Results for{" "}
              <span className="text-primary font-semibold">"{searchTerm}"</span>
            </span>
            {!showLoading && (
              <span className="text-xs text-muted-foreground">
                — {results.length} hospital{results.length !== 1 ? "s" : ""} found
              </span>
            )}
          </div>
          <HospitalTable hospitals={results} isLoading={showLoading} />
        </div>
      )}

      {!hasSearched && (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3">
          <MapPin className="h-12 w-12 opacity-15" />
          <p className="text-sm">Enter a city name above and press Search.</p>
        </div>
      )}
    </div>
  );
}
