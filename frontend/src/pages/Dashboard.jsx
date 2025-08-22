import React, { useEffect, useState } from "react";
import api from "../api.js";
import SessionCard from "../components/SessionCard.jsx";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    api.get("/sessions").then(({ data }) => setSessions(data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Published Sessions</h1>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {sessions.map((s) => (
          <Link key={s._id} to={`/sessions/${s._id}`}>
            <SessionCard session={s} />
          </Link>
        ))}
      </div>
    </div>
  );
}
