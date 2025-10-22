import React from "react";

const PlantsTips = () => {
  // Fake JSON Data (Static)
  const tips = [
    {
      id: 1,
      title: "💧 Watering Tips",
      description:
        "Water your plants early in the morning or late evening to reduce evaporation. Always check soil moisture before watering again.",
    },
    {
      id: 2,
      title: "☀️ Sunlight Tips",
      description:
        "Most indoor plants love indirect sunlight. Avoid harsh direct sun to prevent leaf burn. Rotate pots weekly for even growth.",
    },
    {
      id: 3,
      title: "🌾 Fertilizing Tips",
      description:
        "Use organic fertilizer every 2–3 weeks during the growing season. Don’t over-fertilize — less is often more for healthy roots.",
    },
  ];

  return (
    <section className="bg-green-50 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-6">
          Plant Care Tips 🌿
        </h2>
        <p className="text-green-700 mb-10 max-w-2xl mx-auto">
          Keep your plants thriving with these simple and effective care tips for
          watering, sunlight, and fertilization.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 transition-all border border-green-100"
            >
              <h3 className="text-xl font-semibold text-green-700 mb-3">
                {tip.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default PlantsTips;