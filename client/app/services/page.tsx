 "use client";
import { useEffect, useState } from "react";
interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
}

const serviceImages: Record<string, string> = {
  "טיפול לייזר": "/images/laser.png",
  "טיפול פנים": "/images/facial_treatments.png",
  "עיצוב גבות": "/images/EyeBrown_shaping.png",
  "החלקה אורגנית": "/images/organicHair.png",
};
export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showPrice, setShowPrice] = useState<Record<string, boolean>>({});
  const [showdescription, setShowdescription] = useState<Record<string, boolean>>({});
  const [showduration, setShowduration] = useState<Record<string, boolean>>({});
  useEffect(() => {
  const fetchServices = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/services");

      if (!response.ok) {
        throw new Error("Failed to fetch services");
      }

      const data = await response.json();

      setServices(data.services);
    } catch (error) {
      setError("לא הצלחנו לטעון את השירותים");
    } finally {
      setLoading(false);
    }
  };

  fetchServices();
}, []);
  return (
    <main className="min-h-screen bg-[#090807] px-6 py-12">
      <h1 className="mb-12 text-center text-[#C6A45A] text-4xl font-bold">
        השירותים שלנו 
      </h1>
      {loading && (
  <p className="text-center text-[#C6A45A]">
    טוען שירותים...
  </p>
)}

{error && (
  <p className="text-center text-red-500">
    {error}
  </p>
)}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service,index) =>(
              <div key={service._id} className="overflow-hidden rounded-xl border border-[#C6A45A]/40 bg-[#15120D] p-5">
                <img src={serviceImages[service.name] || "/images/clinic-store.png"} alt={service.name} className="h-64 w-full rounded-lg object-cover" />  
                 <h2 className="mt-5 text-2xl font-bold text-[#C6A45A]">{service.name}</h2>
                <div className="mt-5 flex flex-nowrap gap-3 items-start">
                  <div className="mt-4 w-fit min-w-36 rounded-lg border border-[#C6A45A]/50 bg-[#090807] p-3 text-center transition-all duration-300 hover:border-[#C6A45A]">
                    <button className="font-semibold text-[#C6A45A] hover:text-[#F7F3EA] transition" type="button" onClick={()=>setShowPrice({...showPrice,[service.name]: !showPrice[service.name]})}>עלות הטיפול</button>
                    {showPrice[service.name] &&(
                      <div className="mt-4 border-t border-[#C6A45A]/30 pt-3">
                         <p className="mt-2 text-center text-2xl font-bold text-[#C6A45A]">
                          {service.price}₪
                          </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 w-fit min-w-36 rounded-lg border border-[#C6A45A]/50 bg-[#090807] p-3 text-center transition-all duration-300 hover:border-[#C6A45A]">
                    <button className="font-semibold text-[#C6A45A] hover:text-[#F7F3EA] transition" type="button" onClick={()=>setShowdescription({...showdescription,[service.name]: !showdescription[service.name]})}>תיאור השירות</button>
                    {showdescription[service.name]&&(
                      <div className="mt-4 border-t border-[#C6A45A]/30 pt-3">
                         <p className="mt-2 text-center text-base font-bold text-[#C6A45A]">
                      {service.description}</p>
                      </div>
                      )}
                  </div>       
                  <div className="mt-4 w-fit min-w-36 rounded-lg border border-[#C6A45A]/50 bg-[#090807] p-3 text-center transition-all duration-300 hover:border-[#C6A45A]">
                    <button className="font-semibold text-[#C6A45A] hover:text-[#F7F3EA] transition" type="button" onClick={()=>setShowduration({...showduration,[service.name]: !showduration[service.name]})}>משך הטיפול</button>
                    {showduration[service.name] &&(
                      <div className="mt-4 border-t border-[#C6A45A]/30 pt-3">
                         <p className="mt-2 text-center text-2xl font-bold text-[#C6A45A]">
                      {service.duration}</p>
                      </div>                      
                      )}
                  </div>
                </div>
            </div>
      ))}
        </div>
    </main>
  );
}