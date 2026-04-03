const tags = ["history", "american", "love", "fiction"];

const TagFilter = ({ setSelectedTag }) => {
  return (
    <div className="mb-4 flex gap-2">

      <button onClick={() => setSelectedTag("")}>All</button>{" "}  {/* Remove filter → show all posts */}
      
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => setSelectedTag(tag)}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default TagFilter;



// --Full Flow--
// User clicks button → ex "history"
// This runs:
// setSelectedTag("history")
// Parent component updates state (App)
// PostList re-renders
// Filtering happens:
// post.tags.includes("tech")
// Only matching posts of "history" is shown
