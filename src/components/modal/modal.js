import { useSelector } from "react-redux";
import { Button } from "../button/button";
import {
	selectModalOnCancel,
	selectModalOnConfirm,
	selectModalText,
	selectModalIsOpen,
} from "../../selectors";

import styled from "styled-components";

const ModalContainer = ({ className }) => {
	const isOpen = useSelector(selectModalIsOpen);
	const text = useSelector(selectModalText);
	const onConfirm = useSelector(selectModalOnConfirm);
	const onCancel = useSelector(selectModalOnCancel);
	console.log(onCancel);
	console.log(onConfirm);

	if (!isOpen) {
		return null;
	}

	return (
		<div className={className}>
			<div className="overlay">
				<div className="box">
					<h3>{text}</h3>
					<div className="buttons">
						<Button width="120px" onClick={onConfirm}>
							Да
						</Button>
						<Button width="120px" onClick={onCancel}>
							Отмена
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

export const Modal = styled(ModalContainer)`
	position: fixed;
	z-index: 20;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;

	& .overlay {
		position: absolute;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.7);
	}

	& .box {
		width: 400px;
		margin: 0 auto;
		padding: 0 20px 20px;
		position: relative;
		z-index: 30;
		top: 50%;
		text-align: center;
		transform: translate(0, -50%);
		background-color: #fff;
		border: 3px solid black;
	}
	& .buttons {
		display: flex;
		justify-content: center;
	}

	& .buttons button {
		margin: 0 5px;
	}
`;
