
export default function AdminPage() {
  return (
    <div className="grid grid-cols-4 gap-5">
      {[
        "תורים להיום",
        "תורים עתידיים",
        "לקוחות רשומים",
        "תורים שבוטלו",
      ].map((item) => (
        <div
          key={item}
          className="rounded-xl border border-[#C6A45A]/20 bg-[#151310]/90 p-6 backdrop-blur-sm"
        >
          <p className="mb-5 text-sm text-gray-400">
            {item}
          </p>

          <h3 className="text-3xl font-bold text-[#C6A45A]">
            0
          </h3>
        </div>
      ))}
    </div>
  );
}
