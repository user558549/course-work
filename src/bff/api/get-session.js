import { transformSession } from "../transformers";

export const getSession = async (hash) =>
	fetch(`http://localhost:3005/sessions`)
		.then((loadedSession) => loadedSession.json())
		.then((loadedSession) => loadedSession && transformSession(loadedSession, hash));
