import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api.js";
import useAutoSave from "../hooks/useAuthSave.js";
import Toast from "../components/Toast.jsx";
import useToast from "../hooks/useToast.js";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function Editor() {
  const q = useQuery();
  const id = q.get("id");
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [jsonUrl, setJsonUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const { message, show } = useToast();

  useEffect(() => {
    if (!id) return;
    api.get(`/my-sessions/${id}`).then(({ data }) => {
      setTitle(data.title || "");
      setTags((data.tags || []).join(", "));
      setJsonUrl(data.json_file_url || "");
    });
  }, [id]);

  const draftPayload = { id, title, tags, json_file_url: jsonUrl };

  const saveDraft = async () => {
    setSaving(true);
    try {
      const { data } = await api.post("/my-sessions/save-draft", draftPayload);
      if (!id && data?.session?._id) {
        navigate(`/editor?id=${data.session._id}`, { replace: true });
      }
      show("Draft saved");
    } finally {
      setSaving(false);
    }
  };

  useAutoSave(saveDraft, [title, tags, jsonUrl]);

  const publish = async () => {
    setSaving(true);
    try {
      await api.post("/my-sessions/publish", draftPayload);
      show("Session published");
      navigate("/my-sessions");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Session Editor</h1>
        <div className="text-sm opacity-70">{saving ? "Saving…" : ""}</div>
      </div>

      <input
        className="w-full border-2 border-gray-300 rounded-lg p-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full border-2 border-gray-300 rounded-lg p-2"
        placeholder="Tags (comma-separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <input
        className="w-full border-2 border-gray-300 rounded-lg p-2"
        placeholder="JSON file URL"
        value={jsonUrl}
        onChange={(e) => setJsonUrl(e.target.value)}
      />

      <div className="flex gap-2">
        <button
          onClick={saveDraft}
          className="px-3 py-2 border-2 border-gray-200 cursor-pointer rounded-lg"
        >
          Save Draft
        </button>
        <button
          onClick={publish}
          className="px-3 py-2 bg-black text-white rounded-lg cursor-pointer "
        >
          Publish
        </button>
      </div>

      <Toast message={message} />
    </div>
  );
}
