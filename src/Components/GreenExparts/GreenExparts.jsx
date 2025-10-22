import React from "react";

const GreenExperts = () => {
  
  //  Static JSON Data
  const experts = [
    {
      id: 1,
      name: "Luna Greenleaf",
      role: "Indoor Plant Specialist",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Jhankar Mahbub",
      role: "Organic Soil Expert",
      image:
        "https://media.licdn.com/dms/image/v2/D5603AQEOjP3ON2knRg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1677507599579?e=2147483647&v=beta&t=Ls0zB8ECyR1hp4iepkmhX5a62nP6TlhzCp1_ZEghicI",
    },
    {
      id: 3,
      name: "Sofia Bloom",
      role: "Succulent Care Advisor",
      image:
        "https://img.freepik.com/free-photo/brunette-business-woman-with-wavy-long-hair-blue-eyes-stands-holding-notebook-hands_197531-343.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: 4,
      name: "Oliver Fern",
      role: "Plant Nutrition Specialist",
      image:
        "https://media.istockphoto.com/id/1088909778/photo/portrait-of-handsome-smiling-young-man-studio-shot.jpg?s=612x612&w=0&k=20&c=989h9CKzvxQ7-hXUnl7sNeIjJZYkiys7re7083JT4Es=",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-6">
          Meet Our Green Experts 🌿
        </h2>
        <p className="text-green-700 mb-12 max-w-2xl mx-auto">
          Our passionate team of plant care experts is here to help you nurture
          your green friends with love and knowledge.
        </p>

        <div className="grid gap-10 md:grid-cols-4 sm:grid-cols-2">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-green-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-transform hover:-translate-y-2"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-green-200"
              />
              <h3 className="text-xl font-semibold text-green-800">
                {expert.name}
              </h3>
              <p className="text-green-600">{expert.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GreenExperts;