const PostCard = ({ post, mutate }) => {
  // function to increase like
  const handleLike = () => {
    mutate( //SWR already stored posts in memory (cache), prev = that stored data
      (prev) =>
        prev.map(p =>  //Loop through all posts
          p.id === post.id    //chceks whether the post === to liked post, if yes then
            ? {
                ...p,                         //copies old post(..p) and updates likes+1
                reactions: {
                  ...p.reactions,
                  likes: p.reactions.likes + 1,
                },
              }
            : p,                              //if not, then Keeps post unchanged
        ),
      false,   //Means, Don’t call API again. Only update UI locally
    );
  };

  return (
    <div className="bg-white shadow p-4 rounded-xl">
      <h3 className="font-bold text-lg">{post.title}</h3>
      <p className="text-gray-600">{post.body}</p>

      {/* Tags */}
      <div className="mt-2">
        {post.tags.map(tag => (
          <span
            key={tag}
            className="text-xs bg-blue-100 text-blue-600 px-2 py-1 mr-2 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex justify-between mt-3 text-sm">
        <button
          onClick={handleLike}
          className="text-xs bg-red-100 text-blue-600 px-2 py-1 mr-2 rounded"
        >
          👍 {post.reactions.likes}
        </button>

        <span>👁 {post.views}</span>
      </div>
    </div>
  );
};

export default PostCard;



// mutate(updatedData, false)
//  Means:
// Update UI immediately
// Don’t re-fetch from server


// Flow--
// When user clicks 👍
// mutate() runs
// Takes cached data (prev)
// Updates only that post
// UI updates instantly 
// No API call (because false)
