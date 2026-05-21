import { transformPost } from "../transformers";

export const getPost = async (postId) =>
	fetch(`http://localhost:3005/posts/${postId}`)
		.then((loadedpost) => loadedpost.json())
		.then((loadedpost) => loadedpost && transformPost(loadedpost));
