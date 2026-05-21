import { deleteUser } from "../api";
import { ROLE } from "../constants";
import { sessions } from "../sessions";

export const removeUser = async (userSession, userId) => {
	const accsessRoles = [ROLE.ADMIN];

	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}
	deleteUser(userId);
	return {
		error: null,
		res: true,
	};
};
