import React from "react";
import { UserProps } from "@/interfaces";

const UserCard = ({
  id,
  name,
  email,
  phone,
  website,
  company,
  address,
}: UserProps) => {
  return (
    <div className="border rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-200">
      <h2 className="text-xl font-semibold mb-2">{name}</h2>
      <p className="text-gray-600 mb-1">
        <strong>Email:</strong> {email}
      </p>
      <p className="text-gray-600 mb-1">
        <strong>Phone:</strong> {phone}
      </p>
      <p className="text-gray-600 mb-1">
        <strong>Website:</strong>{" "}
        <a
          className="text-blue-500"
          href={`https://${website}`}
          target="_blank"
          rel="noreferrer">
          {website}
        </a>
      </p>
      <p className="text-gray-600 mb-1">
        <strong>Company:</strong> {company.name}
      </p>
      <p className="text-gray-600 mb-1">
        <strong>Address:</strong> {address.suite}, {address.street},{" "}
        {address.city}
      </p>
    </div>
  );
};

export default UserCard;
