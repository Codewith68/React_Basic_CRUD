import { useState, useEffect } from "react";

export default function PostForm({
  onCreate,
  onUpdate,
  editingPost,
}){
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
    }
  }, [editingPost]);

  function handleSubmit(e) {
    e.preventDefault();

    const post = {
      title,
      body,
      userId: 1,
      id: editingPost?.id,
    };

    if (editingPost) {
      onUpdate(post);
    } else {
      onCreate(post);
    }

    setTitle("");
    setBody("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-6"
    >
      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded"
      >
        {editingPost ? "Update" : "Create"}
      </button>
    </form>
  );
}