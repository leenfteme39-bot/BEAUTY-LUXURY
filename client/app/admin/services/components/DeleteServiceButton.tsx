"use client";

interface Props {
  onDelete: (id: string) => void;
  serviceId: string;
}

export default function DeleteServiceButton({
  onDelete,
  serviceId,
}: Props) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      "האם את בטוחה שברצונך להסיר את השירות?"
    );

    if (confirmed) {
      onDelete(serviceId);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg border border-red-500/40 px-4 py-2 text-red-400 transition hover:bg-red-500/10"
    >
      מחיקת שירות
    </button>
  );
}