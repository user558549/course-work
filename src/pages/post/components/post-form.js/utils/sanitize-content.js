export const sanitizeContent = (content) =>
	content
		.replaceALL("&nbsp", " ")
		.replace(/ +/, " ")
		.replaceAll("<div><br></div>", "\\n")
		.replaceAll("<div>", "\n")
		.replaceAll("</div>", "");
