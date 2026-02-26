import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Patient {
    id: string;
    age: bigint;
    admissionDate: string;
    name: string;
    hospitalId: string;
    gender: string;
    condition: string;
}
export interface Hospital {
    id: string;
    city: string;
    name: string;
    availableBeds: bigint;
    bedPrice: number;
    rating: number;
    reviewCount: bigint;
}
export interface backendInterface {
    addHospital(name: string, city: string, bedPrice: number, availableBeds: bigint): Promise<Hospital>;
    addPatient(name: string, age: bigint, gender: string, hospitalId: string, admissionDate: string, condition: string): Promise<Patient>;
    getAllHospitals(): Promise<Array<Hospital>>;
    getAllPatients(): Promise<Array<Patient>>;
    getHospitalsByCity(city: string): Promise<Array<Hospital>>;
    getPatientsByHospitalId(hospitalId: string): Promise<Array<Patient>>;
}
