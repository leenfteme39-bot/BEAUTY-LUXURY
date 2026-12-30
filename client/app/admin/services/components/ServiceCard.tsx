"use client";

import { Service } from "./types";
import DeleteServiceButton from "./DeleteServiceButton";

interface Props {
  service: Service;
  onEdit: (service: Service) => void;
  onDelete: (id: string) => void;
}

export default function ServiceCard({
  service,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="rounded-xl border border-[#C6A45A]/20 bg-[#151310]/90 p-6">
      <h2 className="mb-3 text-xl font-bold text-[#C6A45A]">
        {service.name}
      </h2>

      <p className="mb-4 text-sm text-gray-300">
        {service.description}
      </p>

      <p className="text-white">
        מחיר: ₪{service.price}
      </p>

      <p className="mt-2 text-white">
        משך הטיפול: {service.duration} דקות
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          onClick={() => onEdit(service)}
          className="rounded-lg bg-[#C6A45A] px-4 py-2 font-bold text-black hover:bg-[#D8B96F]"
        >
          עריכת שירות
        </button>

        <DeleteServiceButton
          serviceId={service._id}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}