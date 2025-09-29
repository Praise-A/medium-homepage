import styled from "styled-components";

export const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-bottom: 1px solid #e6e6e6;
  z-index: 1000;
  height: 57px;

  @media (max-width: 768px) {
    top: 40px;
  }
`;

export const HeaderTop = styled.div`
  display: none;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: #ffffff;
    text-align: center;
    padding: 12px 0;
    z-index: 1001;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
`;

export const HeaderTopText = styled.span`
  font-size: 13px;
  color: #6b6b6b;
  cursor: pointer;
  font-weight: 400;
  line-height: 16px;
`;

export const HeaderContent = styled.div`
  max-width: none;
  margin: 0;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

export const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const MenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  color: #6b6b6b;

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const Logo = styled.div`
  font-size: 35px;
  font-weight: 700;
  color: #000000;
  letter-spacing: -0.1rem;
  font-family: "Times New Roman", "Inter", "Helvetica Neue", Helvetica, Arial,
    sans-serif;
  cursor: pointer;
  line-height: 1;
  margin-top: -2px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  @media (max-width: 904px) {
    display: none;
  }
`;

export const SearchInput = styled.input`
  width: 240px;
  height: 36px;
  padding: 0 16px 0 40px;
  border: none;
  background-color: #f7f7f7;
  border-radius: 20px;
  font-size: 14px;
  color: #000000;
  outline: none;
  transition: all 0.15s ease;
  font-weight: 700;

  &::placeholder {
    color: #6b6b6b;
    font-weight: 500;
  }

  &:focus {
    background-color: #ffffff;
    box-shadow: 0 0 0 1px #000000;
  }
`;

export const SearchIconWrapper = styled.div`
  position: absolute;
  left: 14px;
  display: flex;
  align-items: center;
  pointer-events: none;
  color: #6b6b6b;

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const IconButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b6b6b;
  width: 24px;
  height: 24px;

  svg {
    width: 24px;
    height: 24px;
  }

  @media (min-width: 905px) {
    &.header-search-mobile {
      display: none;
    }
  }

  @media (max-width: 904px) {
    &.header-search-mobile {
      display: flex;
    }

    &.bell-icon {
      display: none;
    }
  }
`;

export const WriteButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  background: none;
  border: none;
  color: #6b6b6b;
  font-size: 14px;
  cursor: pointer;

  svg {
    width: 24px;
    height: 24px;
  }

  span {
    font-weight: 600;
    line-height: 1;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #000000;
  cursor: pointer;
  flex-shrink: 0;
`;
