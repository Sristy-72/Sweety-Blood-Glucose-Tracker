import { useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";

import { addReading, updateReading } from "../../api/readingApi";

import { READING_SLOTS } from "../../utils/constants";
import { getTodayDate } from "../../utils/dateUtils";

const ReadingForm = ({ reading = null, selectedDate, onClose, onSuccess }) => {
  const isEditing = Boolean(reading);

  const [formData, setFormData] = useState({
    reading_date: reading?.reading_date || selectedDate,
    slot: reading?.slot || "",
    value: reading?.value ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate date
    if (!formData.reading_date) {
      setError("Please select a reading date.");
      return;
    }

    if (formData.reading_date > getTodayDate()) {
      setError("Future dates are not allowed.");
      return;
    }

    // Validate slot
    if (!READING_SLOTS.some((slot) => slot.value === formData.slot)) {
      setError("Please select a valid time slot.");
      return;
    }

    // Validate glucose value
    if (String(formData.value).trim() === "") {
      setError("Please enter a glucose value.");
      return;
    }

    const glucoseValue = Number(formData.value);

    if (
      !Number.isInteger(glucoseValue) ||
      glucoseValue < 40 ||
      glucoseValue > 600
    ) {
      setError("Glucose must be a whole number between 40 and 600 mg/dL.");
      return;
    }

    const payload = {
      reading_date: formData.reading_date,
      slot: formData.slot,
      value: glucoseValue,
    };

    setLoading(true);

    try {
      if (isEditing) {
        await updateReading(reading.id, payload);
        toast.success("Reading updated successfully.");
      } else {
        await addReading(payload);
        toast.success("Reading added successfully.");
      }

      onSuccess(payload.reading_date);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save reading. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="bg-surface border border-border
      rounded-xl p-5 sm:p-6"
    >
      <div
        className="flex items-center
        justify-between mb-5"
      >
        <h2 className="text-xl font-semibold">
          {isEditing ? "Edit reading" : "Add glucose reading"}
        </h2>

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Close form"
          className="p-2 rounded-lg text-muted
            hover:bg-background"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200
              text-danger rounded-lg p-3 text-sm"
          >
            {error}
          </div>
        )}

        <Input
          label="Reading date"
          name="reading_date"
          type="date"
          value={formData.reading_date}
          max={getTodayDate()}
          onChange={handleChange}
          disabled={loading}
          required
        />

        <div className="space-y-2">
          <label htmlFor="slot" className="block text-sm font-medium">
            Time slot
          </label>

          <select
            id="slot"
            name="slot"
            value={formData.slot}
            onChange={handleChange}
            disabled={loading}
            required
            className="w-full bg-white border border-border
              rounded-lg px-4 py-3
              focus:border-primary focus:ring-2
              focus:ring-primary/20 outline-none"
          >
            <option value="">Select a time slot</option>

            {READING_SLOTS.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Glucose level (mg/dL)"
          name="value"
          type="number"
          placeholder="e.g. 120"
          min={40}
          max={600}
          step={1}
          value={formData.value}
          onChange={handleChange}
          disabled={loading}
          required
        />

        <p className="text-sm text-muted">
          Enter a whole number between 40 and 600 mg/dL.
        </p>

        <div
          className="flex flex-col-reverse
          sm:flex-row sm:justify-end gap-3"
        >
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>

          <Button type="submit" loading={loading}>
            {loading
              ? "Saving..."
              : isEditing
                ? "Update reading"
                : "Save reading"}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default ReadingForm;
