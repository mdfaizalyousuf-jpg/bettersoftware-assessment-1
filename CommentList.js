import React, { useEffect, useState } from "react";
import { getComments, deleteComment } from "./CommentService";
import CommentEditor from "./CommentEditor";

export default function CommentList({ taskId }) {
  const [comments, setComments] = useState([]);
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const data = await getComments(taskId);
    setComments(data);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    await deleteComment(id);
    load();
  }

  return (
    <div>
      <h2>Comments</h2>

      <CommentEditor taskId={taskId} onSave={load} />

      {comments.map(c => (
        <div key={c.id} style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
          {editingId === c.id ? (
            <CommentEditor 
              taskId={taskId} 
              editing={c} 
              onSave={() => { setEditingId(null); load(); }} 
            />
          ) : (
            <>
              <p><b>{c.author}</b>: {c.content}</p>
              <button onClick={() => setEditingId(c.id)}>Edit</button>
              <button onClick={() => handleDelete(c.id)} style={{ marginLeft: 10 }}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
