function ThreadCard({ thread }) {
  return (
    <article className="thread-card">
      <div className="thread-top">
        <span className="tag">{thread.category}</span>
        <time>{thread.date}</time>
      </div>
      <h2>{thread.title}</h2>
      <p>{thread.body}</p>
      <div className="thread-footer">
        <span>💬 {thread.replies} replies</span>
        <span>by {thread.author}</span>
      </div>
    </article>
  );
}

export default ThreadCard;
