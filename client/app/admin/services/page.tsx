"use client";

import { useEffect, useState } from "react";

import { Service, ServiceFormData } from "./components/types";
import EditServiceForm from "./components/EditServiceForm";
import ServiceCard from "./components/ServiceCard";
import AddServiceForm from "./components/AddServiceForm";
export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Load services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/services"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to load services");
        }

        setServices(data.services);
      } catch (error) {
        console.error(error);
        setError("לא הצלחנו לטעון את השירותים");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Add service
  const handleAddService = async (serviceData: ServiceFormData) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/services",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(serviceData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add service");
      }

      setServices((prev) => [...prev, data.service]);
      setShowForm(false);
      setError("");
    } catch (error) {
      console.error(error);
      setError("לא הצלחנו להוסיף את השירות");
    }
  };

  // Update service
  const handleUpdateService = async (
    id: string,
    serviceData: ServiceFormData
  ) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/services/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(serviceData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update service");
      }

      setServices((prev) =>
        prev.map((service) =>
          service._id === id ? data.service : service
        )
      );

      setEditingService(null);
      setError("");
    } catch (error) {
      console.error(error);
      setError("לא הצלחנו לעדכן את השירות");
    }
  };

  // Delete service
  const handleDeleteService = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/services/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete service");
      }

      setServices((prev) =>
        prev.filter((service) => service._id !== id)
      );

      setError("");
    } catch (error) {
      console.error(error);
      setError("לא הצלחנו למחוק את השירות");
    }
  };

  return (
    <div dir="rtl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          ניהול שירותים
        </h1>

        <p className="mt-2 text-gray-300">
          צפייה וניהול השירותים של Beauty Luxury
        </p>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-6 rounded-lg bg-[#C6A45A] px-6 py-3 font-bold text-black hover:bg-[#D8B96F]"
      >
        {showForm ? "סגירת טופס" : "+ הוספת שירות חדש"}
      </button>

      {showForm && (
        <AddServiceForm
          onAdd={handleAddService}
          onClose={() => setShowForm(false)}
        />
      )}

      {error && (
        <p className="mb-5 text-red-400">{error}</p>
      )}

      {loading ? (
        <p className="text-gray-300">טוען שירותים...</p>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {services.map((service) => (
            <div key={service._id}>
              <ServiceCard
                service={service}
                onEdit={setEditingService}
                onDelete={handleDeleteService}
              />

              {editingService?._id === service._id && (
                <EditServiceForm
                  service={editingService}
                  onSave={handleUpdateService}
                  onCancel={() => setEditingService(null)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}