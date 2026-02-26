import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import type { Hospital } from "../backend.d";
import { useAddPatient } from "../hooks/useQueries";

interface FormState {
  name: string;
  age: string;
  gender: string;
  hospitalId: string;
  admissionDate: string;
  condition: string;
}

const initialForm: FormState = {
  name: "",
  age: "",
  gender: "",
  hospitalId: "",
  admissionDate: "",
  condition: "",
};

interface FormErrors {
  name?: string;
  age?: string;
  gender?: string;
  hospitalId?: string;
  admissionDate?: string;
  condition?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Patient name is required.";

  const age = Number(form.age);
  if (!form.age || isNaN(age) || !Number.isInteger(age) || age < 0 || age > 150)
    errors.age = "Enter a valid age (0–150).";

  if (!form.gender) errors.gender = "Please select a gender.";
  if (!form.hospitalId) errors.hospitalId = "Please select a hospital.";
  if (!form.admissionDate) errors.admissionDate = "Admission date is required.";
  if (!form.condition.trim()) errors.condition = "Condition is required.";

  return errors;
}

interface AddPatientDialogProps {
  hospitals: Hospital[];
}

export function AddPatientDialog({ hospitals }: AddPatientDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const { mutateAsync, isPending } = useAddPatient();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSelect(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    try {
      await mutateAsync({
        name: form.name.trim(),
        age: Number(form.age),
        gender: form.gender,
        hospitalId: form.hospitalId,
        admissionDate: form.admissionDate,
        condition: form.condition.trim(),
      });
      toast.success(`Patient "${form.name.trim()}" admitted successfully.`);
      setForm(initialForm);
      setErrors({});
      setOpen(false);
    } catch {
      toast.error("Failed to add patient. Please try again.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) {
          setForm(initialForm);
          setErrors({});
        }
      }}
    >
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Patient
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Admit New Patient
          </DialogTitle>
          <DialogDescription>
            Register a new patient and assign them to a hospital.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="p-name">Patient Name</Label>
            <Input
              id="p-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              disabled={isPending}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="p-age">Age</Label>
              <Input
                id="p-age"
                name="age"
                type="number"
                min="0"
                max="150"
                step="1"
                value={form.age}
                onChange={handleChange}
                placeholder="e.g. 35"
                disabled={isPending}
                aria-invalid={!!errors.age}
              />
              {errors.age && (
                <p className="text-xs text-destructive">{errors.age}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-gender">Gender</Label>
              <Select
                value={form.gender}
                onValueChange={(v) => handleSelect("gender", v)}
                disabled={isPending}
              >
                <SelectTrigger
                  id="p-gender"
                  aria-invalid={!!errors.gender}
                  className={errors.gender ? "border-destructive" : ""}
                >
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                  <SelectItem value="Prefer not to say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && (
                <p className="text-xs text-destructive">{errors.gender}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="p-hospital">Hospital</Label>
            <Select
              value={form.hospitalId}
              onValueChange={(v) => handleSelect("hospitalId", v)}
              disabled={isPending}
            >
              <SelectTrigger
                id="p-hospital"
                aria-invalid={!!errors.hospitalId}
                className={errors.hospitalId ? "border-destructive" : ""}
              >
                <SelectValue placeholder="Select hospital" />
              </SelectTrigger>
              <SelectContent>
                {hospitals.length === 0 ? (
                  <SelectItem value="__none__" disabled>
                    No hospitals available
                  </SelectItem>
                ) : (
                  hospitals.map((h) => (
                    <SelectItem key={h.id} value={h.id}>
                      {h.name} — {h.city}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {errors.hospitalId && (
              <p className="text-xs text-destructive">{errors.hospitalId}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="p-admissionDate">Admission Date</Label>
            <Input
              id="p-admissionDate"
              name="admissionDate"
              type="date"
              value={form.admissionDate}
              onChange={handleChange}
              disabled={isPending}
              aria-invalid={!!errors.admissionDate}
            />
            {errors.admissionDate && (
              <p className="text-xs text-destructive">{errors.admissionDate}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="p-condition">Condition</Label>
            <Input
              id="p-condition"
              name="condition"
              value={form.condition}
              onChange={handleChange}
              placeholder="e.g. Fractured tibia, post-op monitoring"
              disabled={isPending}
              aria-invalid={!!errors.condition}
            />
            {errors.condition && (
              <p className="text-xs text-destructive">{errors.condition}</p>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isPending ? "Admitting..." : "Admit Patient"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
