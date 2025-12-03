import React from "react";
import { userDetailsData } from "../data/userDetailsData";
import UserRows from "../components/UserRows";

function Users() {
  return (
    <div className="p-5 bg-[oklch(87%_0.065_274.039)] min-h-screen">
      <h2 className="text-3xl font-semibold">Users</h2>
      <p className="p-2 text-2xl">List of Users</p>
      <table className="w-full rounded-xl mt-4 shadow-md overflow-hidden">
        <thead className="bg-[oklch(58.8%_0.158_241.966)]">
          <tr className="text-white">
            <th className="p-3 text-left">Sl No.</th>
            <th className="p-3 text-left">Name</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {userDetailsData.map((userDetailData) => (
            <UserRows key={userDetailData.id} user={userDetailData} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
