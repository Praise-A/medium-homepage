import React from "react";
import {
  NavigationContainer,
  NavigationContent,
  NavList,
  NavItem,
  NavLink,
} from "./Navigation.styles.js";

const Navigation = () => {
  return (
    <NavigationContainer>
      <NavigationContent>
        <NavList>
          <NavItem>
            <NavLink href="#" className="nav-active">
              For you
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="#">Featured</NavLink>
          </NavItem>
        </NavList>
      </NavigationContent>
    </NavigationContainer>
  );
};

export default Navigation;
