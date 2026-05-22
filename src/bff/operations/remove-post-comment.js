import { deleteComment, getComments, getPost } from "../api";
import { sessions } from "../sessions";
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

	const comments = await getComments(postId);

	return {
		error: null,
		res: { ...post, comments },
	};
};
