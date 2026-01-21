import { services } from "../data/services";

export default function ServicesPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Services</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <div className="text-4xl">{service.icon}</div>
            <h3 className="mt-4 font-semibold text-lg text-black">{service.title}</h3>
            <p className="text-gray-600 text-sm mt-2">
              {service.description}
            </p>
            <div className="font-bold mt-4 text-black">₹{service.price}</div>

            <button className="mt-4 w-full bg-rose-500 text-white py-2 rounded-lg hover:bg-rose-600 transition">
              Add Service
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
