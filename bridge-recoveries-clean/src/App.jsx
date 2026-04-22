import React, { useState } from "react";

export default function App() {
  const [companyName] = useState("The Bridge Recoveries Solutions Limited");

  const [about] = useState(
    "We provide reliable moving and cleaning services across Kenya with professionalism and care."
  );

  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "254723914683";

    const text = encodeURIComponent(
      `Hello, I would like a quote:\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Service: ${form.service}\n` +
      `Message: ${form.message}`
    );

    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-blue-900 text-white p-6 text-center">
        <h1 className="text-3xl font-bold">{companyName}</h1>
      </header>

      <section className="p-10 text-center bg-white">
        <h2 className="text-2xl font-semibold">
          Reliable Service Providers in Kenya
        </h2>

        <button className="mt-4 bg-blue-900 text-white px-6 py-2 rounded-xl">
          Get a Quote
        </button>
      </section>

      <section className="p-10">
        <h3 className="text-xl font-bold text-center mb-6">Our Services</h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Relocation Services</h4>
            <p>Commercial and domestic relocation services.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Cleaning Services</h4>
            <p>Commercial and domestic cleaning services.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Marine Cargo Recoveries</h4>
            <p>Survey and subrogation services.</p>
          </div>
        </div>
      </section>

      <section className="p-10 bg-white">
        <h3 className="text-xl font-bold text-center mb-6">Request a Quote</h3>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input name="name" placeholder="Your Name" onChange={handleChange} className="w-full p-2 border rounded" required />

          <input name="phone" placeholder="Phone Number" onChange={handleChange} className="w-full p-2 border rounded" required />

          <select name="service" onChange={handleChange} className="w-full p-2 border rounded" required>
            <option value="">Select Service</option>
            <option>Relocation</option>
            <option>Cleaning</option>
            <option>Marine Cargo</option>
          </select>

          <textarea name="message" placeholder="Message" onChange={handleChange} className="w-full p-2 border rounded" />

          <button className="w-full bg-blue-900 text-white p-2 rounded">
            Send via WhatsApp
          </button>
        </form>
      </section>

      <section className="p-10 bg-gray-200 text-center">
        <h3 className="text-xl font-bold mb-4">About Us</h3>
        <p>{about}</p>
      </section>

      <footer className="bg-blue-900 text-white text-center p-6">
        © 2026 {companyName}. All rights reserved.
      </footer>
    </div>
  );
}