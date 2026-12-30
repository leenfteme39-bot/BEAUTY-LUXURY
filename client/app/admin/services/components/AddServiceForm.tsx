"use client";

import { useState } from "react";
import { ServiceFormData } from "./types";

interface Props {
  onAdd: (service: ServiceFormData) => void;
  onClose: () => void;
}

export default function AddServiceForm({ onAdd, onClose }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onAdd({
      name,
      description,
      price: Number(price),
      duration: Number(duration),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-xl border border-[#C6A45A]/30 bg-[#151310]/95 p-6"
    >
      <h2 className="mb-5 text-xl font-bold text-white">
        הוספת שירות חדש
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="שם השירות"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="rounded-lg border border-[#C6A45A]/30 bg-black p-3 text-white"
        />

        <input
          type="number"
          placeholder="מחיר"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="1"
          required
          className="rounded-lg border border-[#C6A45A]/30 bg-black p-3 text-white"
        />

        <input
          type="number"
          placeholder="משך הטיפול בדקות"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          min="1"
          required
          className="rounded-lg border border-[#C6A45A]/30 bg-black p-3 text-white"
        />

        <textarea
          placeholder="תיאור השירות"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="rounded-lg border border-[#C6A45A]/30 bg-black p-3 text-white"
        />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-[#C6A45A] px-6 py-3 font-bold text-black hover:bg-[#D8B96F]"
        >
          שמירת השירות
        </button>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-gray-500 px-6 py-3 text-white"
        >
          ביטול
        </button>
      </div>
    </form>
  );
}