// import { useState } from "react";
// import { addPost } from "../api/postApi";
// import useSWR from "swr";

// const AddPost = () => {
//   const [title, setTitle] = useState("");
//   const { mutate } = useSWR("posts");

//   const handleAdd = async () => {
//     if (!title) return;

//     await addPost({
//       title,
//       body: "New post content",
//       userId: 1,
//     });

//     mutate(); // refresh
//     setTitle("");
//   };

//   return (
//     <div className="mb-4 flex gap-2">
//       <input
//         className="border p-2 flex-1 rounded"
//         value={title}
//         onChange={e => setTitle(e.target.value)}
//         placeholder="Enter post title"
//       />
//       <button
//         onClick={handleAdd}
//         className="bg-blue-500 text-white px-4 rounded"
//       >
//         Add
//       </button>
//     </div>
//   );
// };

// export default AddPost;
