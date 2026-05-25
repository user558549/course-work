import { updatePost, addPost } from "../api";
import { ROLE } from "../constants";
import { sessions } from "../sessions";

export const savePost = async (userSession, newPostData) => {
	const accsessRoles = [ROLE.ADMIN];
	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}
	const savePost =
		newPostData.id === ""
			? await addPost(newPostData)
			: await updatePost(newPostData);
	return {
		error: null,
		res: savePost,
	};
};
