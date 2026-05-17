import { getUsers } from "../api";
import { sessions } from "../sessions";
import { ROLE } from "../constants";

export const fetchUsers = async (userSession) => {
	const accsessRoles = [ROLE.ADMIN];

	if (!sessions.access(userSession, accsessRoles)) {
		return {
			error: "Доступ запрещен",
			res: null,
		};
	}
	const users = await getUsers();

	return {
		error: null,
		res: users,
	};
};
