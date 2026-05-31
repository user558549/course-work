import { addComment, getComments, getPost, getUsers } from "../api";
import { sessions } from "../sessions";
import { getPostCommentsWithAuthor } from "../utils";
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

	const commentsWithAuthor = await getPostCommentsWithAuthor(postId);
	return {
		error: null,
		res: { ...post, comments: commentsWithAuthor },
	};
};
