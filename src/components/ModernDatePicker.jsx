import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import dayjs from "dayjs";

export default function ModernDatePicker({ incidentDate, setIncidentDate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <label className="block text-gray-700 font-medium mb-1">Incident Date</label>

      {/* Input Field */}
      <input
        type="text"
        readOnly
        onClick={() => setOpen(!open)}
        value={incidentDate ? dayjs(incidentDate).format("YYYY-MM-DD") : ""}
        placeholder="Select Incident Date"
        className="w-full p-3 border border-gray-300 rounded-xl bg-white shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Calendar Popover */}
      {open && (
        <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl border border-gray-300">
          <DayPicker
            mode="single"
            selected={incidentDate ? new Date(incidentDate) : undefined}
            onSelect={(date) => {
              setIncidentDate(date);
              setOpen(false);
            }}
            modifiersStyles={{
              selected: {
                backgroundColor: "#39AFFF",
                color: "#fff",
                borderRadius: "0.5rem",
              },
              today: {
                fontWeight: "bold",
                textDecoration: "underline",
              },
            }}
          />
        </div>
      )}
    </div>
  );
}
