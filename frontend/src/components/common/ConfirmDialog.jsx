import { useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";
import Button from "./Button";

const ConfirmDialog = ({
  title,
  description,
  loading,
  onCancel,
  onConfirm,
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialog-title"
      aria-describedby="dialog-description"
      onCancel={(e) => {
        e.preventDefault();

        if (!loading) {
          onCancel();
        }
      }}
      className="m-auto w-[calc(100%-2rem)]
        max-w-sm bg-white rounded-2xl
        border border-border p-6
        backdrop:bg-black/30"
    >
      <div
        className="bg-red-50 rounded-full
        p-3 w-fit mb-4"
      >
        <Trash2 size={24} className="text-danger" />
      </div>

      <h2 id="dialog-title" className="text-xl font-semibold">
        {title}
      </h2>

      <p id="dialog-description" className="text-sm text-muted mt-3">
        {description}
      </p>

      <div className="flex justify-end gap-3 mt-6">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
          autoFocus
        >
          Cancel
        </Button>

        <Button variant="danger" loading={loading} onClick={onConfirm}>
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
