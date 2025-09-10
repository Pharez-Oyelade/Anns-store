import React from "react";

const Newsletter = () => {
  return (
    <div className="bg-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          <span className="block">Sign up for our newsletter</span>
          <span className="block text-indigo-600">Get the latest updates</span>
        </h2>
        <form className="mt-8 sm:flex sm:justify-center">
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            className="px-5 py-2 block w-full rounded-md border-black border-2 outline-none sm:max-w-md"
          />
          <button
            type="submit"
            className="mt-3 w-full rounded-md border border-transparent bg-indigo-600 px-5 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:px-10 cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
