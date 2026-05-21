import { setUserRole } from "../api";
import { ROLE } from "../constants";
import { sessions } from "../sessions";

export const updateUserRole = async (userSession, userId, newUserRoleId) => {
	const accsessRoles = [ROLE.ADMIN];
	const accses = await sessions.access(userSession, accsessRoles);

	if (!accses) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}
	setUserRole(userId, newUserRoleId);
	return {
		error: null,
		res: true,
	};
};
