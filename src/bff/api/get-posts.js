import { transformPost } from "../transformers";

export const getPosts = (searchPharse, page, limit) =>
	fetch(
		`http://localhost:3005/posts?title_like=${searchPharse}&_page=${page}&_limit=${limit}`,
	)
		.then((loadedPosts) => {
			return Promise.all([
				loadedPosts.json(),
				loadedPosts.headers.get("X-Total-Count"),
			]);
		})
		.then(([loadedPosts, links]) => ({
			posts: loadedPosts && loadedPosts.map(transformPost),
			links: Math.ceil(Number(links) / limit),
		}));
