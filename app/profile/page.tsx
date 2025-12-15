"use client";
import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing yet");

  const fetchProfileData = async () => {
    try {
      const res = await axios.post(
        "/api/users/me",
        {},
        { withCredentials: true } 
      );

      console.log("profile data", res.data.user._id);
      setData(res.data.user._id);
    } catch (error) {
      console.log("profile data error", error);
      toast.error("Could not fetch profile data");
    }
  };

  const logout = async () => {
    try {
      await axios.get("/api/users/logout", {
        withCredentials: true, 
      });

      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error) {
      console.log("logout error", error);
      toast.error("Failed to logout. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />

      <h2>
        {data === "nothing yet" ? (
          "Nothing"
        ) : (
          <Link href={`/profile/${data}`}> {data}</Link>
        )}
      </h2>

      <hr />

      <button
        onClick={logout}
        className="p-2 bg-blue-500 border border-gray-500 rounded-lg mb-4"
      >
        Logout
      </button>

      <button
        onClick={fetchProfileData}
        className="p-2 bg-green-500 border border-gray-500 rounded-lg mb-4"
      >
        Get user detail
      </button>
    </div>
  );
}
