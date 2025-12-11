const API_BASE = "http://localhost:5000";

export async function getComments(taskId) {
  const res = await fetch(`${API_BASE}/tasks/${taskId}/comments`);
  return res.json();
}

export async function addComment(taskId, content, author) {
  const res = await fetch(`${API_BASE}/tasks/${taskId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, author })
  });
  return res.json();
}

export async function editComment(commentId, content) {
  const res = await fetch(`${API_BASE}/comments/${commentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  return res.json();
}

export async function deleteComment(commentId) {
  const res = await fetch(`${API_BASE}/comments/${commentId}`, {
    method: "DELETE"
  });
  return res.json();
}
