import styled from "styled-components";

export const TableRowContainer = ({ className, children }) => (
	<div className={className}>{children}</div>
);

export const TableRow = styled(TableRowContainer)`
	display: flex;
	align-items: center;
	border: ${({ border }) => (border ? "1px solid #000" : "none")};

	& > div {
		display: flex;
		paddind: 0 10px;
	}

	& .login_colomn {
		width: 172px;
	}

	& .registered_at_colomn {
		width: 213px;
	}
	& .role_colomn {
		width: auto;
	}
`;
