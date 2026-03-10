import styled from "styled-components";

    const StyledButton = styled.button`
    background-color: ${(props) => (props.secondary ? "purple" : "blue")};
    color: "blue";
    border: 10px;
    padding: ${(props) => (props.large ? "10px" : "")};`



export default function ButtonStyled({secondary, text, large }){
    return(
        <StyledButton secondary={secondary}>
            {text}
        </StyledButton>
    )
}