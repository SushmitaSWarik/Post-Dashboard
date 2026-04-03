import useSWR from "swr";
import { fetchPosts } from "../api/postApi";
import PostCard from "./PostCard";

const PostList = ({ selectedTag }) => {
  const { data, error, isLoading, mutate } = useSWR("posts", fetchPosts);

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error...</h2>;

  const filtered = selectedTag   //If user selects a tag, Filter's posts having that tag, Else:Shows all posts
    ? data.filter(post => post.tags.includes(selectedTag)) 
    : data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {filtered.map(post => (
        <PostCard key={post.id} post={post} mutate={mutate} />
      ))}
    </div>
  );
};

export default PostList;

// ---What SWR does internally---
// Calls fetchPosts()
// Gets data from API
// Stores it in cache using key "posts"
// Returns result to UI


// mutate (VERY IMPORTANT )
//  Used to:
// Refresh data
// Update UI manually
// Do optimistic updates