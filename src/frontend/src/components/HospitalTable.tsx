import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Building2,
  Star,
} from "lucide-react";
import type { Hospital } from "../backend.d";

type SortField = "name" | "bedPrice" | "availableBeds" | "rating";
type SortDir = "asc" | "desc";

interface HospitalTableProps {
  hospitals: Hospital[];
  isLoading: boolean;
}

function SortButton({
  label,
  field,
  current,
  dir,
  onClick,
}: {
  label: string;
  field: SortField;
  current: SortField | null;
  dir: SortDir;
  onClick: (f: SortField) => void;
}) {
  const isActive = current === field;
  return (
    <Button
      variant={isActive ? "default" : "outline"}
      size="sm"
      className="gap-1.5 text-xs h-8"
      onClick={() => onClick(field)}
      aria-label={`Sort by ${label} ${isActive ? (dir === "asc" ? "descending" : "ascending") : "ascending"}`}
    >
      {label}
      {isActive ? (
        dir === "asc" ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-50" />
      )}
    </Button>
  );
}

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i <= filled ? "fill-warning text-warning" : "text-muted-foreground/30"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-0.5">
        {rating > 0 ? rating.toFixed(1) : "—"}
      </span>
    </div>
  );
}

function BedBadge({ count }: { count: bigint }) {
  const n = Number(count);
  const variant =
    n === 0
      ? "destructive"
      : n < 10
        ? "secondary"
        : ("default" as "destructive" | "secondary" | "default");
  const label =
    n === 0
      ? "Full"
      : n < 10
        ? `${n} left`
        : `${n} available`;
  return (
    <Badge variant={variant} className="text-xs font-normal">
      {label}
    </Badge>
  );
}

export function HospitalTable({ hospitals, isLoading }: HospitalTableProps) {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  const sorted = useMemo(() => {
    if (!sortField) return hospitals;
    return [...hospitals].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case "name":
          cmp = a.name.localeCompare(b.name);
          break;
        case "bedPrice":
          cmp = a.bedPrice - b.bedPrice;
          break;
        case "availableBeds":
          cmp = Number(a.availableBeds) - Number(b.availableBeds);
          break;
        case "rating":
          cmp = a.rating - b.rating;
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [hospitals, sortField, sortDir]);

  return (
    <div className="space-y-4">
      {/* Sort controls */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground font-medium mr-1">
          Sort by:
        </span>
        {(
          [
            { field: "name", label: "Name" },
            { field: "bedPrice", label: "Bed Price" },
            { field: "availableBeds", label: "Available Beds" },
            { field: "rating", label: "Rating" },
          ] as { field: SortField; label: string }[]
        ).map(({ field, label }) => (
          <SortButton
            key={field}
            label={label}
            field={field}
            current={sortField}
            dir={sortDir}
            onClick={handleSort}
          />
        ))}
        {sortField && (
          <Button
            variant="ghost"
            size="sm"
            className="h-8 text-xs text-muted-foreground"
            onClick={() => setSortField(null)}
          >
            Clear sort
          </Button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Hospital
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                City
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide text-right">
                Bed Price
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Availability
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Rating
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide text-right">
                Reviews
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              ["sk1","sk2","sk3","sk4","sk5"].map((sk) => (
                <TableRow key={sk}>
                  {["c1","c2","c3","c4","c5","c6"].map((c) => (
                    <TableCell key={c}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : sorted.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-16 text-muted-foreground"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Building2 className="h-10 w-10 opacity-20" />
                    <p className="text-sm">No hospitals registered yet.</p>
                    <p className="text-xs">
                      Click "Add Hospital" to get started.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              sorted.map((h) => (
                <TableRow key={h.id} className="table-row-hover">
                  <TableCell className="font-medium">{h.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {h.city}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    ${h.bedPrice.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <BedBadge count={h.availableBeds} />
                  </TableCell>
                  <TableCell>
                    <StarRating rating={h.rating} />
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {Number(h.reviewCount).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {!isLoading && sorted.length > 0 && (
        <p className="text-xs text-muted-foreground text-right">
          Showing {sorted.length} hospital{sorted.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
