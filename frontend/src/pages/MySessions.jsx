import React, { useEffect, useState } from "react";
import api from "../api.js";
import SessionCard from "../components/SessionCard.jsx";
import { useNavigate } from "react-router-dom";

export default function MySessions() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  const load = () =>
    api.get("/my-sessions").then(({ data }) => setSessions(data));

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Sessions</h1>
        <button
          className="px-3 py-2 bg-black text-white rounded-lg cursor-pointer "
          onClick={() => navigate("/editor")}
        >
          New Session
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {sessions.map((s) => (
          <SessionCard
            key={s._id}
            session={s}
            onEdit={() => navigate(`/editor?id=${s._id}`)}
          />
        ))}
      </div>
    </div>
  );
}
