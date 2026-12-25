import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import { getReadings, deleteReading } from "../api/readingApi";

import { getTodayDate } from "../utils/dateUtils";

import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import ConfirmDialog from "../components/common/ConfirmDialog";

import ReadingForm from "../components/readings/ReadingForm";
import ReadingTable from "../components/readings/ReadingTable";

const Readings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedDate = searchParams.get("date");

  const [selectedDate, setSelectedDate] = useState(
    requestedDate &&
      /^\d{4}-\d{2}-\d{2}$/.test(requestedDate) &&
      requestedDate <= getTodayDate()
      ? requestedDate
      : getTodayDate(),
  );

  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  const [showForm, setShowForm] = useState(
    searchParams.get("action") === "add",
  );

  const [editingReading, setEditingReading] = useState(null);

  const [readingToDelete, setReadingToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch readings whenever date changes
  useEffect(() => {
    let ignore = false;

    const fetchReadings = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getReadings(selectedDate);

        if (!ignore) {
          setReadings(data.readings ?? []);
        }
      } catch (error) {
        if (!ignore) {
          setReadings([]);

          setError(error.response?.data?.message || "Unable to load readings.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchReadings();

    return () => {
      ignore = true;
    };
  }, [selectedDate, refresh]);

  // Open add reading form
  const handleAdd = () => {
    setEditingReading(null);
    setShowForm(true);
  };

  // Open edit reading form
  const handleEdit = (reading) => {
    setEditingReading(reading);
    setShowForm(true);
  };

  // Close form
  const handleClose = () => {
    setShowForm(false);
    setEditingReading(null);

    setSearchParams({ date: selectedDate }, { replace: true });
  };

  // After successfully adding or updating
  const handleSuccess = (savedDate) => {
    setShowForm(false);
    setEditingReading(null);
    setSelectedDate(savedDate);

    setSearchParams({ date: savedDate }, { replace: true });

    setRefresh((prev) => prev + 1);
  };

  // Change date filter
  const handleDateChange = (e) => {
    const date = e.target.value;

    if (!date || date > getTodayDate()) {
      return;
    }

    setSelectedDate(date);
    setShowForm(false);
    setEditingReading(null);

    setSearchParams({ date }, { replace: true });
  };

  // Delete reading
  const handleDelete = async () => {
    if (!readingToDelete || deleting) return;

    setDeleting(true);

    try {
      await deleteReading(readingToDelete.id);

      toast.success("Reading deleted successfully.");

      setReadingToDelete(null);
      setRefresh((prev) => prev + 1);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete reading.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">My readings</h1>

        <p className="text-muted mt-2">
          Record and manage your glucose levels.
        </p>
      </section>

      {/* Date filter and Add button */}
      <section
        className="flex flex-col sm:flex-row
        sm:items-end sm:justify-between gap-4"
      >
        <div className="space-y-2">
          <label htmlFor="reading-filter" className="block text-sm font-medium">
            Select date
          </label>

          <input
            id="reading-filter"
            type="date"
            value={selectedDate}
            max={getTodayDate()}
            onChange={handleDateChange}
            disabled={showForm || deleting}
            className="w-full sm:w-auto bg-surface
              border border-border rounded-lg px-4 py-3"
          />
        </div>

        <Button
          onClick={handleAdd}
          disabled={showForm || loading || Boolean(error)}
        >
          <Plus size={20} />
          Add reading
        </Button>
      </section>

      {/* Add or edit form */}
      {showForm && (
        <ReadingForm
          key={editingReading?.id ?? `add-${selectedDate}`}
          reading={editingReading}
          selectedDate={selectedDate}
          onClose={handleClose}
          onSuccess={handleSuccess}
        />
      )}

      {/* Reading list */}
      <section
        className="bg-surface border
        border-border rounded-xl p-5 sm:p-6"
      >
        <div
          className="flex items-center
          justify-between gap-3 mb-4"
        >
          <h2 className="text-xl font-semibold">Recorded readings</h2>

          {!loading && !error && (
            <span className="text-sm text-muted">
              {readings.length} of 4 slots
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Loading readings..." />
        ) : error ? (
          <div role="alert" className="py-6">
            <p className="text-danger mb-4">{error}</p>

            <Button
              variant="secondary"
              onClick={() => setRefresh((prev) => prev + 1)}
            >
              Try again
            </Button>
          </div>
        ) : readings.length === 0 ? (
          <EmptyState
            title="No readings recorded"
            description="Add a glucose reading to start tracking your health for this date."
          >
            <Button onClick={handleAdd} disabled={showForm}>
              <Plus size={18} />
              Add reading
            </Button>
          </EmptyState>
        ) : (
          <ReadingTable
            readings={readings}
            onEdit={(reading) => {
              if (!showForm) handleEdit(reading);
            }}
            onDelete={(reading) => {
              if (!showForm) setReadingToDelete(reading);
            }}
          />
        )}
      </section>

      {/* Delete confirmation */}
      {readingToDelete && (
        <ConfirmDialog
          title="Delete reading?"
          description="Are you sure you want to delete this glucose reading? This action cannot be undone."
          loading={deleting}
          onCancel={() => setReadingToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default Readings;
