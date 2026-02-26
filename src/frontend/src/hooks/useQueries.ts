import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Hospital, Patient } from "../backend.d";

// ─── Hospitals ───────────────────────────────────────────────────────────────

export function useGetAllHospitals() {
  const { actor, isFetching } = useActor();
  return useQuery<Hospital[]>({
    queryKey: ["hospitals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllHospitals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetHospitalsByCity(city: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Hospital[]>({
    queryKey: ["hospitals", "city", city],
    queryFn: async () => {
      if (!actor || !city.trim()) return [];
      return actor.getHospitalsByCity(city.trim());
    },
    enabled: !!actor && !isFetching && city.trim().length > 0,
  });
}

export function useAddHospital() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      city: string;
      bedPrice: number;
      availableBeds: number;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addHospital(
        data.name,
        data.city,
        data.bedPrice,
        BigInt(data.availableBeds),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hospitals"] });
    },
  });
}

// ─── Patients ─────────────────────────────────────────────────────────────────

export function useGetAllPatients() {
  const { actor, isFetching } = useActor();
  return useQuery<Patient[]>({
    queryKey: ["patients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPatients();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPatient() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      age: number;
      gender: string;
      hospitalId: string;
      admissionDate: string;
      condition: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addPatient(
        data.name,
        BigInt(data.age),
        data.gender,
        data.hospitalId,
        data.admissionDate,
        data.condition,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
}
