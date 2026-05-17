import { getRoles } from "../api";
import { sessions } from "../sessions";
import { ROLE } from "../constants";

export const fetchRoles = async (userSession) => {
	const accsessRoles = [ROLE.ADMIN];

	if (!sessions.access(userSession, accsessRoles)) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}
	const roles = await getRoles();

	return {
		error: null,
		res: roles,
	};
};
