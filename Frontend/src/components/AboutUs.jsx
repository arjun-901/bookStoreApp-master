import React from "react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden grid md:grid-cols-2">
        {/* Image Section */}
        <div className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
            alt="Books"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="p-8 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            About Us
          </h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            At <span className="font-semibold text-blue-600">BookSupport</span>,
            we believe education is the key to success. That’s why we work hard
            to provide books for both students and teachers. Whether you are
            learning, teaching, or simply exploring knowledge, we aim to make
            high-quality study materials accessible to everyone.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is simple: <span className="font-semibold">I buy books for students and teachers</span>, so learning never stops. With your support, we
            continue to empower education, one book at a time.
          </p>

          <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition duration-300">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
