import { useGetAllPatients, useGetAllHospitals } from "../hooks/useQueries";
import { PatientTable } from "../components/PatientTable";
import { AddPatientDialog } from "../components/AddPatientDialog";
import { Users } from "lucide-react";

export function PatientsPage() {
  const { data: patients = [], isLoading: loadingPatients } =
    useGetAllPatients();
  const { data: hospitals = [], isLoading: loadingHospitals } =
    useGetAllHospitals();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="h-5 w-5 text-primary" />
            <h1 className="font-display text-2xl text-foreground">
              Patients
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            View all admitted patients across hospitals.
          </p>
        </div>
        <AddPatientDialog hospitals={hospitals} />
      </div>

      <PatientTable
        patients={patients}
        hospitals={hospitals}
        isLoading={loadingPatients || loadingHospitals}
      />
    </div>
  );
}
