import axios from "axios";

const API = "https://dummyjson.com/posts";

export const fetchPosts = async () => {
  const res = await axios.get(API);
  // console.log(res)
  return res.data.posts;
};

export const addPost = async (post) => {
  const res = await axios.post(`${API}/add`, post);
  return res.data;
};

export const deletePost = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
