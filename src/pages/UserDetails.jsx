import React from "react";
import { useParams } from "react-router-dom";
import { userDetailsData } from "../data/userDetailsData";
import { Link } from "react-router-dom";
import UserDetailsCard from "../components/UserDetailsCard";

function UserDetails() {
  const { id } = useParams();

  const details = userDetailsData.find((item) => item.id === parseInt(id));

  return (
    <div className="bg-[oklch(87%_0.065_274.039)] min-h-screen p-10">
      <div className="flex items-start">
        <div className="p-10 bg-white md:p-5 my-5 md:mx-5 flex flex-col gap-3 w-96">
          <h2 className="text-xl md:text-3xl font-semibold">User Details</h2>

          <UserDetailsCard detail={details} />
        </div>
      </div>

      <div className="pl-5">
        <Link to="/users">
          <button className="hover:bg-[#113d47] mt-3 p-2 bg-[oklch(58.8%_0.158_241.966)] rounded-lg text-white cursor-pointer transition">
            Go Back
          </button>
        </Link>
      </div>
    </div>
  );
}

export default UserDetails;
