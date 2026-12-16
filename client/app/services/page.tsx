 "use client";
 import { useState } from "react";
 const services = [{
  name: "הסרת שיער בלייזר",
  img : "/images/laser.png",
  price: 59,
  description: <>
טיפול מתקדם להפחתת צמיחת השיער ולהשגת עור חלק ונעים למגע  <br />
  שימי ♥ המחיר המוצג הוא עבור אזור אחד בלבד
  </> ,
  duration: 60
  },{
  name: "טיפולי פנים",
  img : "/images/facial_treatments.png",
  price: 250,
  description: "טיפולי פנים בהתאמה אישית לניקוי העור להענקת רעננות וזוהר",
  
  duration: 60
  },{
  name: "עיצוב גבות",
  img : "/images/EyeBrown_shaping.png",
  price: 59,
  description:"עיצוב גבות בהתאמה למבנה הפנים למראה טבעי ומחמיא",
  duration: 90
  },{
  name: "החלקה אורגנית לשיער",
  img : "/images/organicHair.png",
  price: 59,
  description: "  החלקה המעניקה לשיער מראה חלק רך ומבריק עם פחות נפח ופריז",
  duration: 60
  }];
export default function Services() {
  const[showPrice, setShowPrice]=useState([]);
  const[showdescription, setShowdescription]=useState([]);
  const[showduration, setShowduration]=useState([]);
  return (
    <main className="min-h-screen bg-[#090807] px-6 py-12">
      <h1 className="mb-12 text-center text-[#C6A45A] text-4xl font-bold">
        השירותים שלנו 
      </h1>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service,index) =>(
              <div key={service.name} className="overflow-hidden rounded-xl border border-[#C6A45A]/40 bg-[#15120D] p-5">
                <img src={service.img} alt={service.name} className="h-64 w-full rounded-lg object-cover" />  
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