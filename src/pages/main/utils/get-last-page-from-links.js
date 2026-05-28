export const getLastPageFromLinks = (links) => {
	const result = links;
	return result ? Number(links) : 1;
};
