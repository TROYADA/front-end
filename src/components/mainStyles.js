import styled from "styled-components";

export const Btn = styled.button`
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 30px;
  height: 40px;
  border: 2px solid #000;
  box-sizing: border-box;
  border-radius: 20px;
  font-size: 16px;
  font-weight: bold;
  line-height: 36px;
  cursor: pointer;
  text-decoration: none;
  text-align: center;
  background-color: ${(props) => (props.invert ? '#000' : '#fff')};
  color: ${(props) => (props.invert ? '#fff' : '#000')};
  width: ${(props) => (props.btnWidth ? `${props.btnWidth}px` : '100%')};
  @media (min-width: 1025px) {
    &:hover {
      background-color: ${(props) => (props.invert ? '#fff' : '#000')};
      color: ${(props) => (props.invert ? '#000' : '#fff')};
    }
  }
  @media (max-width: 1024px) {
    width: 100%;
  }
`;
