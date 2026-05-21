export const transformSession = (dbSession, hash) => {
	const sesion = dbSession.find((obj) => obj.hash === hash);
	return {
		...sesion,
	};
};

// 	({
// 	id: dbSession.id,
// 	hash: dbSession.hash,
// 	user: dbSession.user,
// });
