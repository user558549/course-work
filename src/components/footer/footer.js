import { useEffect, useState } from "react";
import styled from "styled-components";

const getWeather = () => ({
	temp: 25,
	description: "ясно",
	city: "Челябинск",
});

const FooterContainer = ({ className }) => {
	const [city, setCity] = useState("");
	const [temperature, setTemperature] = useState("");
	const [weather, setWeather] = useState("");

	useEffect(() => {
		const { temp, description, city } = getWeather();
		setCity(city);
		setTemperature(temp);
		setWeather(description);
	}, []);
	return (
		<div className={className}>
			<div>
				<div>Блог веб-разработчика</div>
				<div>web@developer.ru</div>
			</div>
			<div>
				<div>
					{city},{" "}
					{new Date().toLocaleString("ru", { day: "numeric", month: "long" })}
				</div>
				<div>
					{temperature} градусов, {weather}
				</div>
			</div>
		</div>
	);
};

export const Footer = styled(FooterContainer)`
	display: flex;
	justify-content: space-between;
	align-items: center;
	height: 120px;
	padding: 20px 40px;
	font-weight: bold;
	backround-color: rgb(255, 255, 255);
	box-shadow: rgb(0, 0, 0) 0px 2px 17px;
`;
