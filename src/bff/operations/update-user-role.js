import { setUserRole } from "../api";
import { ROLE } from "../constants";
import { sessions } from "../sessions";

export const updateUserRole = async (userSession, userId, newUserRoleId) => {
	const accsessRoles = [ROLE.ADMIN];

	if (!sessions.access(userSession, accsessRoles)) {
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
