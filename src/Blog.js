import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Error, Header, Footer, Modal } from "./components";
import { Authorization, Registration, Post, Users, Main } from "./pages";
import { ERROR } from "./bff/constants";
import { setUser } from "./actions";
import styled from "styled-components";
import { useLayoutEffect } from "react";

const AppColumn = styled.div`
	position: relative;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 1000px;
	min-height: 100%;
	margin: 0 auto;
	background-color: #fff;
`;

const Page = styled.div`
	padding: 120px 0 20px;
`;

export const Blog = () => {
	const dispatch = useDispatch();

	useLayoutEffect(() => {
		const currentUSerDataJSON = sessionStorage.getItem("userData");

		if (!currentUSerDataJSON) {
			return;
		}

		const currentUserData = JSON.parse(currentUSerDataJSON);

		dispatch(setUser({ ...currentUserData, roleId: Number(currentUserData.roleId) }));
	}, [dispatch]);

	return (
		<AppColumn>
			<Header />
			<Page>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/login" element={<Authorization />} />
					<Route path="/register" element={<Registration />} />
					<Route path="/users" element={<Users />} />
					<Route path="/post" element={<Post />} />
					<Route path="/post/:id" element={<Post />} />
					<Route path="/post/:id/edit" element={<Post />} />
					<Route path="*" element={<Error error={ERROR.PAGE_NOT_EXIST} />} />
				</Routes>
			</Page>
			<Footer />
			<Modal />
		</AppColumn>
	);
};
