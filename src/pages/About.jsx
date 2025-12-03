import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="p-5 bg-[oklch(87%_0.065_274.039)] min-h-screen">
      <h2 className="text-3xl font-semibold">About</h2>
      <p className="p-2">
        User Book is a lightweight and organized application designed to store
        and manage essential user details in one place. It helps individuals and
        teams keep information accessible, structured, and easy to update. User
        Book was built to make your life easier. Its purpose is to give you one
        safe place to store all your user details so you never lose track. No
        more messy notes, confusing lists, or forgetting information — User Book
        keeps everything neat and ready whenever you need it.
      </p>

      <h2 className="text-xl font-semibold mt-3">Purpose of the App</h2>
      <ul className="list-disc px-7 py-2">
        <li>To maintain user records in a clean and systematic way.</li>
        <li>To avoid scattered notes or spreadsheets.</li>
        <li>To make user information quickly accessible when needed.</li>
        <li>To provide a simple interface without unnecessary complexity.</li>
        <li>Remove the dependency on spreadsheets or manual notes.</li>
        <li>
          Offer a fast and user-friendly way to handle multiple user profiles.
        </li>
        <li>
          Improve productivity by reducing time spent searching for user
          details.
        </li>
      </ul>

      <Link to="/">
        <button className="hover:bg-[#113d47] mt-3 p-2 bg-[oklch(58.8%_0.158_241.966)] rounded-lg text-white cursor-pointer transition">
          Go To Home
        </button>
      </Link>
    </div>
  );
}

export default About;
