import React, { useState } from "react";
import axios from "axios";

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  court: string;
  date: string;
  paymentMethod: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "Test User",
    email: "test@example.com",
    phone: "03001234567",
    court: "Court A",
    date: "2025-07-30",
    paymentMethod: "",
  });
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.paymentMethod) {
      alert("❌ Please select a payment method");
      return;
    }

    console.log("📤 Submitting booking:", formData);
    setLoading(true);

    try {
      if (formData.paymentMethod === "jazzcash") {
        const res = await axios.post<{ success: boolean; message?: string }>(
          "http://localhost:5000/api/jazzcash/initiate",
          {
            amount: 5000,
            bookingId: "BK12345",
            phoneNumber: formData.phone,
          }
        );

        console.log("✅ JazzCash Response:", res.data);
        if (res.data.success) {
          alert("📱 Redirecting to JazzCash payment... (simulated)");
        } else {
          alert("❌ JazzCash payment initiation failed");
        }
      } else {
        const res = await axios.post<{ success: boolean; message?: string }>(
          "http://localhost:5000/api/payments/process",
          {
            paymentMethod: formData.paymentMethod,
            amount: 5000,
            bookingId: "BK12345",
          }
        );

        console.log("✅ Payment Response:", res.data);
        if (res.data.success) {
          alert(`✅ Payment successful via ${formData.paymentMethod.toUpperCase()}!`);
        } else {
          alert(`❌ Payment failed for ${formData.paymentMethod.toUpperCase()}`);
        }
      }
    } catch (error) {
      console.error("❌ Payment API Error:", error);
      alert("⚠️ Error while processing payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-6 space-y-6 bg-white rounded-xl shadow-md"
    >
      <h2 className="text-xl font-semibold">Select Payment Method</h2>

      <div className="grid gap-4">
        {["card", "jazzcash", "easypaisa", "cash"].map((method) => (
          <label
            key={method}
            className={`flex items-center gap-3 border p-3 rounded-md cursor-pointer transition hover:border-green-500 ${
              formData.paymentMethod === method
                ? "border-green-500 bg-green-50"
                : ""
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method}
              checked={formData.paymentMethod === method}
              onChange={handleChange}
              className="accent-green-600"
              required
            />
            <span className="capitalize">{method}</span>
          </label>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 rounded text-white ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </form>
  );
}
