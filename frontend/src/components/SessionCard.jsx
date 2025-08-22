import React from 'react';


export default function SessionCard({ session, onEdit }) {
return (
<div className="border-2 border-gray-100 rounded-xl p-4 shadow-sm flex flex-col gap-2">
<div className="text-sm opacity-70">{new Date(session.updated_at || session.created_at).toLocaleString()}</div>
<h3 className="text-lg font-semibold">{session.title || 'Untitled'}</h3>
<div className="text-xs">Status: <span className="font-medium">{session.status}</span></div>
<div className="flex flex-wrap gap-2 text-xs">
{(session.tags && session.tags.length > 0) ? (
  session.tags.map((t, i) => (
    <span key={i} className="px-2 py-0.5 bg-gray-100 rounded-full">#{t}</span>
  ))
) : (
  <span className="text-gray-500 px-2 py-0.5">No tags available</span>
)}
</div>
{onEdit && (
<button
onClick={() => onEdit(session)}
className="mt-2 px-3 py-2 bg-black text-white rounded-lg cursor-pointer"
>Edit</button>
)}
</div>
);
}