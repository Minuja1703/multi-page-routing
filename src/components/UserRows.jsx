import React from "react";
import { Link } from "react-router-dom";

function UserRows({ user }) {
  return (
    <tr key={user.id} className="border-b">
      <td className="p-3">{user.id}</td>
      <td className="p-3">{user.name}</td>
      <td className="p-3 text-center">
        <Link to={`/viewuser/${user.id}`}>
          <button className="cursor-pointer bg-[oklch(58.8%_0.158_241.966)] hover:bg-[#113d47] transition text-white rounded-lg p-2">
            View Details
          </button>
        </Link>
      </td>
    </tr>
  );
}

export default UserRows;
