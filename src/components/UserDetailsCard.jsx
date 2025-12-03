import React from "react";

function UserDetailsCard({ detail }) {
  return (
    <>
      <div>
        <p className="font-semibold">Name:</p>
        <span className="pl-5">{detail.name}</span>
      </div>

      <div>
        <p className="font-semibold">Email:</p>
        <span className="pl-5">{detail.email}</span>
      </div>

      <div>
        <p className="font-semibold">Phone:</p>
        <span className="pl-5">{detail.phone}</span>
      </div>

      <div>
        <p className="font-semibold">Address:</p>
        <span className="pl-5">{detail.address}</span>
      </div>

      <div>
        <p className="font-semibold">Joined Date:</p>
        <span className="pl-5">{detail.joinedDate}</span>
      </div>
    </>
  );
}

export default UserDetailsCard;
