"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";

interface Provider {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

interface Availability {
  id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
}

export default function BookAppointment() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<number | null>(null);
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [reason, setReason] = useState("");

  // Django backend URL
  const API_BASE = "http://127.0.0.1:8000";

  // Fetch providers
  useEffect(() => {
    axios
      .get(`${API_BASE}/api/providers/`)
      .then((res) => setProviders(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch availabilities when provider changes
  useEffect(() => {
    if (selectedProvider) {
      axios
        .get(`${API_BASE}/api/availability/?provider=${selectedProvider}`)
        .then((res) => setAvailabilities(res.data))
        .catch((err) => console.error(err));
    }
  }, [selectedProvider]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProvider || !selectedDate || !selectedTime) {
      alert("Please select provider, date, and time");
      return;
    }

    try {
      await axios.post(`${API_BASE}/api/appointments/`, {
        provider: selectedProvider,
        date: `${selectedDate}T${selectedTime}`,
        reason,
      });
      alert("Appointment requested successfully!");
      setSelectedDate("");
      setSelectedTime("");
      setReason("");
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-teal-50 via-blue-50 to-green-50 relative overflow-hidden">
      {/* Decorative floating blobs */}
      <div className="absolute -top-40 -left-32 w-96 h-96 bg-gradient-to-tr from-teal-300 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute -bottom-40 -right-32 w-96 h-96 bg-gradient-to-tr from-green-300 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 text-center">
          Book an Appointment
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Select Provider */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Select Provider
            </label>
            <select
              className="w-full border rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm"
              value={selectedProvider || ""}
              onChange={(e) => setSelectedProvider(Number(e.target.value))}
            >
              <option value="">-- Choose a provider --</option>
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.first_name} {p.last_name}
                </option>
              ))}
            </select>
          </div>

          {/* Select Date */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">Date</label>
            <input
              type="date"
              className="w-full border rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Select Time */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">Time</label>
            <select
              className="w-full border rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm bg-gradient-to-r from-teal-100 to-teal-200 text-gray-800"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
            >
              <option value="">-- Choose a time --</option>
              {availabilities
                .filter(
                  (a) => a.day_of_week === new Date(selectedDate).getDay()
                )
                .map((a) => (
                  <option
                    key={a.id}
                    value={a.start_time}
                    className="bg-gradient-to-r from-teal-300 via-teal-400 to-teal-500 text-white font-semibold"
                  >
                    {a.start_time} - {a.end_time}
                  </option>
                ))}
            </select>
          </div>

          {/* Reason */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Reason (optional)
            </label>
            <textarea
              className="w-full border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Describe your reason for appointment..."
            />
          </div>

          <Button type="submit" className="w-full bg-gradient-to-r from-teal-400 to-blue-400 hover:from-teal-500 hover:to-blue-500 text-white font-bold py-3 rounded-full">
            Book Appointment
          </Button>
        </form>
      </div>
    </div>
  );
}
