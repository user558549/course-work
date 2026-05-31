import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { openModal, removePostAsync, CLOSE_MODAL } from "../../../../actions";
import { Icon } from "../../../../components";
import styled from "styled-components";
import { useServerRequest } from "../../../../hooks";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../../../selectors";
import { checkAccess } from "../../../../utils";
import { ROLE } from "../../../../bff/constants";

export const SpecialPanelContainer = ({ className, id, publishedAt, editButton }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const navigate = useNavigate();
	const userRole = useSelector(selectUserRole);

	const onPostRemove = (id) => {
		dispatch(
			openModal({
				text: "Удалить статью?",
				onConfirm: () => {
					dispatch(removePostAsync(requestServer, id)).then(() => {
						navigate("/");
					});
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};

	const isAdmin = checkAccess([ROLE.ADMIN], userRole);

	return (
		<>
			<div className={className}>
				<div className="published-at">
					{" "}
					{publishedAt && (
						<Icon
							inActive={true}
							id="fa-calendar-o"
							margin="0 7px 0 0"
							onClick={() => {}}
						/>
					)}
					{publishedAt}
				</div>
				{isAdmin && (
					<div className="buttons">
						{editButton}
						{publishedAt && (
							<Icon
								id="fa-trash-o"
								size="21px"
								margin="0 0 0 7px"
								onClick={() => onPostRemove(id)}
							/>
						)}
					</div>
				)}
			</div>
		</>
	);
};

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	margin: ${({ margin }) => margin};

	& .published-at {
		font-size: 18px;
		display: flex;
	}
	& i {
		position: relative;
		top: -1px;
	}

	& .buttons {
		display: flex;
	}
`;
