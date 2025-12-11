import React, { useState } from "react";
import { addComment, editComment } from "./CommentService";

export default function CommentEditor({ taskId, editing, onSave }) {
  const [content, setContent] = useState(editing ? editing.content : "");
  const [author, setAuthor] = useState(editing ? editing.author : "");

  async function handleSubmit(e) {
    e.preventDefault();

    if (editing) {
      await editComment(editing.id, content);
    } else {
      await addComment(taskId, content, author);
    }

    onSave();
    setContent("");
    setAuthor("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 10 }}>
      {!editing && (
        <input
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      )}

      <input
        placeholder="Write a comment"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        style={{ marginLeft: 10 }}
      />

      <button type="submit" style={{ marginLeft: 10 }}>
        {editing ? "Update" : "Add"}
      </button>
    </form>
  );
}
