import { addComment, getComments, getPost } from "../api";
import { sessions } from "../sessions";
import { ROLE } from "../constants";

export const addPostComment = async (userSession, userId, postId, content) => {
	const accsessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER];

	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}

	await addComment(userId, postId, content);
	const post = await getPost(postId);

	const comments = await getComments(postId);

	return {
		error: null,
		res: { ...post, comments },
	};
};
