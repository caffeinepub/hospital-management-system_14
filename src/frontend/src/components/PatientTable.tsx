import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users } from "lucide-react";
import type { Hospital, Patient } from "../backend.d";

interface PatientTableProps {
  patients: Patient[];
  hospitals: Hospital[];
  isLoading: boolean;
}

function GenderBadge({ gender }: { gender: string }) {
  const colors: Record<string, string> = {
    Male: "bg-primary/10 text-primary",
    Female: "bg-chart-3/10 text-chart-3",
    Other: "bg-muted text-muted-foreground",
    "Prefer not to say": "bg-muted text-muted-foreground",
  };
  return (
    <span
      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${colors[gender] ?? "bg-muted text-muted-foreground"}`}
    >
      {gender}
    </span>
  );
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function PatientTable({
  patients,
  hospitals,
  isLoading,
}: PatientTableProps) {
  const hospitalMap = new Map(hospitals.map((h) => [h.id, h.name]));

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Patient
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide text-right">
                Age
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Gender
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Hospital
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Admission Date
              </TableHead>
              <TableHead className="font-semibold text-foreground/70 text-xs uppercase tracking-wide">
                Condition
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              ["sp1","sp2","sp3","sp4","sp5"].map((sk) => (
                <TableRow key={sk}>
                  {["pc1","pc2","pc3","pc4","pc5","pc6"].map((c) => (
                    <TableCell key={c}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : patients.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-16 text-muted-foreground"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Users className="h-10 w-10 opacity-20" />
                    <p className="text-sm">No patients registered yet.</p>
                    <p className="text-xs">
                      Click "Add Patient" to admit a patient.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              patients.map((p) => (
                <TableRow key={p.id} className="table-row-hover">
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-right text-sm">
                    {Number(p.age)}
                  </TableCell>
                  <TableCell>
                    <GenderBadge gender={p.gender} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {hospitalMap.get(p.hospitalId) ?? (
                      <Badge variant="outline" className="text-xs font-normal">
                        Unknown
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(p.admissionDate)}
                  </TableCell>
                  <TableCell className="text-sm max-w-xs truncate">
                    {p.condition}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {!isLoading && patients.length > 0 && (
        <p className="text-xs text-muted-foreground text-right">
          Showing {patients.length} patient{patients.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
