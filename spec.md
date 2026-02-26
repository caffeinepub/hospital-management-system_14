# Hospital Management System

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Hospital data management (add, view, sort hospitals)
- Patient data management (add, view patients)
- Sort hospitals by bed price, available beds, name, rating/reviews
- Filter hospitals by city
- Dashboard/menu for easy navigation between features

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend
- Hospital entity: id, name, city, bedPrice, availableBeds, rating, reviews (count)
- Patient entity: id, name, age, gender, hospitalId, admissionDate, condition
- CRUD operations for hospitals and patients
- Query: get all hospitals, get all patients
- Query: get hospitals by city
- Sort hospitals by bedPrice, availableBeds, name, rating

### Frontend
- Main navigation menu with sections: Hospitals, Patients, Search by City
- Hospitals page: table listing all hospitals, sort controls (by bed price, available beds, name, rating)
- Add Hospital form
- Patients page: table listing all patients
- Add Patient form
- Search by City: input field, display matching hospitals
- Clean, professional medical UI theme

## UX Notes
- Menu-driven interface mimicking the switch-case navigation from the original C concept
- Sorting is applied client-side for instant feedback
- Tables show all relevant fields
- Forms use validation before submission
