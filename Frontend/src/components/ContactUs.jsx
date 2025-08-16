import React from "react";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 ">
      <div className="max-w-5xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden grid md:grid-cols-2 mt-20">
        {/* Left Section - Info */}
        <div className="bg-blue-600 text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-6 text-blue-100">
            Have questions, suggestions, or need help? We’d love to hear from
            you. Reach out to us anytime and we’ll get back to you as soon as
            possible.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">📍 Address</h3>
              <p className="text-blue-100">123 Learning Street, Knowledge City</p>
            </div>
            <div>
              <h3 className="font-semibold">📞 Phone</h3>
              <p className="text-blue-100">+91 98765 43210</p>
            </div>
            <div>
              <h3 className="font-semibold">📧 Email</h3>
              <p className="text-blue-100">support@booksupport.com</p>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message..."
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="button"
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
