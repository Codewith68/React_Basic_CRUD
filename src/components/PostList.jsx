import PostCard from "./PostCard";

export default function PostList({
  posts,
  onDelete,
  onEdit,
}) {
  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}