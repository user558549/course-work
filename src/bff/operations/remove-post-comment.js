import { deleteComment, getPost } from "../api";
import { sessions } from "../sessions";
import { getPostCommentsWithAuthor } from "../utils";
import { ROLE } from "../constants";

export const removePostComment = async (userSession, postId, id) => {
	const accsessRoles = [ROLE.ADMIN, ROLE.MODERATOR];

	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}

	await deleteComment(id);
	const post = await getPost(postId);

	const commentsWithAuthor = await getPostCommentsWithAuthor(postId);

	return {
		error: null,
		res: { ...post, commentsWithAuthor },
	};
};
