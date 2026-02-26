import Float "mo:core/Float";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";

actor {
  type Hospital = {
    id : Text;
    name : Text;
    city : Text;
    bedPrice : Float;
    availableBeds : Nat;
    rating : Float;
    reviewCount : Nat;
  };

  module Hospital {
    public func compare(h1 : Hospital, h2 : Hospital) : Order.Order {
      Text.compare(h1.id, h2.id);
    };
  };

  type Patient = {
    id : Text;
    name : Text;
    age : Nat;
    gender : Text;
    hospitalId : Text;
    admissionDate : Text;
    condition : Text;
  };

  module Patient {
    public func compare(p1 : Patient, p2 : Patient) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  let hospitals = Map.empty<Text, Hospital>();
  let patients = Map.empty<Text, Patient>();
  var hospitalCounter = 0;
  var patientCounter = 0;

  // Add new hospital
  public func addHospital(name : Text, city : Text, bedPrice : Float, availableBeds : Nat) : async Hospital {
    let hospitalId = hospitalCounter.toText();
    hospitalCounter += 1;

    let newHospital : Hospital = {
      id = hospitalId;
      name;
      city;
      bedPrice;
      availableBeds;
      rating = 0.0;
      reviewCount = 0;
    };

    hospitals.add(hospitalId, newHospital);
    newHospital;
  };

  // Get all hospitals
  public query ({ caller }) func getAllHospitals() : async [Hospital] {
    hospitals.values().toArray().sort();
  };

  // Get hospitals by city
  public query ({ caller }) func getHospitalsByCity(city : Text) : async [Hospital] {
    let filteredIter = hospitals.values().filter(
      func(hospital) { hospital.city == city }
    );
    filteredIter.toArray().sort();
  };

  // Add new patient
  public func addPatient(name : Text, age : Nat, gender : Text, hospitalId : Text, admissionDate : Text, condition : Text) : async Patient {
    switch (hospitals.get(hospitalId)) {
      case (null) { Runtime.trap("Hospital does not exist") };
      case (?_) {
        let patientId = patientCounter.toText();
        patientCounter += 1;

        let newPatient : Patient = {
          id = patientId;
          name;
          age;
          gender;
          hospitalId;
          admissionDate;
          condition;
        };

        patients.add(patientId, newPatient);
        newPatient;
      };
    };
  };

  // Get all patients
  public query ({ caller }) func getAllPatients() : async [Patient] {
    patients.values().toArray().sort();
  };

  // Get patients by hospital id
  public query ({ caller }) func getPatientsByHospitalId(hospitalId : Text) : async [Patient] {
    let filteredIter = patients.values().filter(
      func(patient) { patient.hospitalId == hospitalId }
    );
    filteredIter.toArray().sort();
  };
};
