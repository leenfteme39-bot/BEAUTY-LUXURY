"use client";

import { useState } from "react";
import { Service, ServiceFormData } from "./types";

interface Props {
  service: Service;
  onSave: (id: string, data: ServiceFormData) => void;
  onCancel: () => void;
}

export default function EditServiceForm({
  service,
  onSave,
  onCancel,
}: Props) {
  const [name, setName] = useState(service.name);
  const [description, setDescription] = useState(service.description);
  const [price, setPrice] = useState(String(service.price));
  const [duration, setDuration] = useState(String(service.duration));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSave(service._id, {
      name,
      description,
      price: Number(price),
      duration: Number(duration),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-xl border border-[#C6A45A]/30 bg-black/60 p-5"
    >
      <h3 className="mb-4 text-lg font-bold text-white">
        עריכת שירות
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="שם השירות"
          required
          className="rounded-lg bg-[#151310] p-3 text-white"
        />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="מחיר"
          min="1"
          required
          className="rounded-lg bg-[#151310] p-3 text-white"
        />

        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="משך הטיפול בדקות"
          min="1"
          required
          className="rounded-lg bg-[#151310] p-3 text-white"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="תיאור השירות"
          required
          className="rounded-lg bg-[#151310] p-3 text-white"
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-[#C6A45A] px-5 py-2 font-bold text-black"
        >
          שמירת שינויים
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-500 px-5 py-2 text-white"
        >
          ביטול
        </button>
      </div>
    </form>
  );
}