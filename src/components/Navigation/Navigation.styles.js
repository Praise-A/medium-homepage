import styled from "styled-components";

export const NavigationContainer = styled.nav`
  position: sticky;
  top: 57px;
  background: #ffffff;
  border-bottom: 1px solid #f2f2f2;
  z-index: 100;

  @media (max-width: 768px) {
    position: static;
    top: auto;
    border-bottom: 1px solid #f2f2f2;
    margin-top: 10px;
    margin-bottom: 40px;
  }
`;

export const NavigationContent = styled.div`
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 48px;

  @media (max-width: 768px) {
    height: 40px;
  }
`;

export const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 32px;

  @media (max-width: 768px) {
    gap: 24px;
  }
`;

export const NavItem = styled.li`
  position: relative;
`;

export const NavLink = styled.a`
  color: #6b6b6b;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  padding: 12px 0;
  display: block;
  position: relative;
  transition: color 0.2s ease;

  &.nav-active {
    color: #242424;

    &::after {
      content: "";
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 1px;
      background: #242424;
    }
  }

  &:hover {
    color: #242424;
  }

  @media (max-width: 768px) {
    padding: 8px 0;
    font-size: 13px;
  }
`;
