import { useGetAllHospitals } from "../hooks/useQueries";
import { HospitalTable } from "../components/HospitalTable";
import { AddHospitalDialog } from "../components/AddHospitalDialog";
import { Building2 } from "lucide-react";

export function HospitalsPage() {
  const { data: hospitals = [], isLoading } = useGetAllHospitals();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="h-5 w-5 text-primary" />
            <h1 className="font-display text-2xl text-foreground">
              Hospitals
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Browse, sort, and manage all registered hospitals.
          </p>
        </div>
        <AddHospitalDialog />
      </div>

      <HospitalTable hospitals={hospitals} isLoading={isLoading} />
    </div>
  );
}
