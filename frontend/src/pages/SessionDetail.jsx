import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api.js";

export default function SessionDetail() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data } = await api.get(`/my-sessions/${id}`);
        setSession(data);

        if (data.json_file_url) {
          const res = await fetch(data.json_file_url);
          const json = await res.json();
          setContent(json);
        }
      } catch (err) {
        console.error("Error fetching session detail", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);
  if (loading) return <div className="p-4">Loading...</div>;
  if (!session) return <div className="p-4">Session not found</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          {content?.title || session.title}
        </h1>
        <p className="text-sm text-gray-600">Status: {session.status}</p>
      </div>
      {content?.author && (
        <div className="text-gray-700">By {content.author}</div>
      )}
      {content?.duration_seconds && (
        <div className="text-gray-700">
          Duration: {content.duration_seconds / 60} minutes
        </div>
      )}

      <div className="space-y-4">
        {content?.steps?.map((step) => (
          <div key={step.order} className="border rounded-lg p-4">
            <div className="font-semibold">Step {step.order}</div>
            <p>{step.instruction}</p>
            <div className="text-sm text-gray-500">
              Duration: {step.duration} seconds
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
