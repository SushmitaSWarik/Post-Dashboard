import { useState } from "react";
import PostList from "./components/PostList";
import TagFilter from "./components/TagFilter";

function App() {
  const [selectedTag, setSelectedTag] = useState("");

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>

      {/* <AddPost /> */}
      <TagFilter setSelectedTag={setSelectedTag} />
      <PostList selectedTag={selectedTag} />
    </div>
  );
}

export default App;