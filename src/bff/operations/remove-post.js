import { deleteComment, deletePost, getComments } from "../api";
import { sessions } from "../sessions";
import { ROLE } from "../constants";

export const removePost = async (userSession, id) => {
	const accsessRoles = [ROLE.ADMIN];

	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}

	await deletePost(id);

	const comments = await getComments(id);
	await Promise.all(comments.map(({ id: commentId }) => deleteComment(commentId)));

	return {
		error: null,
		res: true,
	};
};
