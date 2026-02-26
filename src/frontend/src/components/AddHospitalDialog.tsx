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
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { useAddHospital } from "../hooks/useQueries";

interface FormState {
  name: string;
  city: string;
  bedPrice: string;
  availableBeds: string;
}

const initialForm: FormState = {
  name: "",
  city: "",
  bedPrice: "",
  availableBeds: "",
};

interface FormErrors {
  name?: string;
  city?: string;
  bedPrice?: string;
  availableBeds?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Hospital name is required.";
  if (!form.city.trim()) errors.city = "City is required.";

  const price = Number(form.bedPrice);
  if (!form.bedPrice || isNaN(price) || price < 0)
    errors.bedPrice = "Enter a valid bed price (≥ 0).";

  const beds = Number(form.availableBeds);
  if (!form.availableBeds || isNaN(beds) || !Number.isInteger(beds) || beds < 0)
    errors.availableBeds = "Enter a valid integer for available beds (≥ 0).";

  return errors;
}

export function AddHospitalDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const { mutateAsync, isPending } = useAddHospital();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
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
        city: form.city.trim(),
        bedPrice: Number(form.bedPrice),
        availableBeds: Number(form.availableBeds),
      });
      toast.success(`Hospital "${form.name.trim()}" added successfully.`);
      setForm(initialForm);
      setErrors({});
      setOpen(false);
    } catch {
      toast.error("Failed to add hospital. Please try again.");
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
          Add Hospital
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Add New Hospital
          </DialogTitle>
          <DialogDescription>
            Register a new hospital in the system.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Hospital Name</Label>
            <Input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. City General Hospital"
              disabled={isPending}
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="e.g. New York"
              disabled={isPending}
              aria-describedby={errors.city ? "city-error" : undefined}
              aria-invalid={!!errors.city}
            />
            {errors.city && (
              <p id="city-error" className="text-xs text-destructive">
                {errors.city}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="bedPrice">Bed Price ($/night)</Label>
              <Input
                id="bedPrice"
                name="bedPrice"
                type="number"
                min="0"
                step="0.01"
                value={form.bedPrice}
                onChange={handleChange}
                placeholder="e.g. 250"
                disabled={isPending}
                aria-describedby={errors.bedPrice ? "bedPrice-error" : undefined}
                aria-invalid={!!errors.bedPrice}
              />
              {errors.bedPrice && (
                <p id="bedPrice-error" className="text-xs text-destructive">
                  {errors.bedPrice}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="availableBeds">Available Beds</Label>
              <Input
                id="availableBeds"
                name="availableBeds"
                type="number"
                min="0"
                step="1"
                value={form.availableBeds}
                onChange={handleChange}
                placeholder="e.g. 50"
                disabled={isPending}
                aria-describedby={
                  errors.availableBeds ? "availableBeds-error" : undefined
                }
                aria-invalid={!!errors.availableBeds}
              />
              {errors.availableBeds && (
                <p id="availableBeds-error" className="text-xs text-destructive">
                  {errors.availableBeds}
                </p>
              )}
            </div>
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
              {isPending ? "Adding..." : "Add Hospital"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
