import { Search, Bell, Menu } from "lucide-react";
import {
  HeaderContainer,
  HeaderContent,
  LeftSection,
  MenuButton,
  Logo,
  RightSection,
  SearchContainer,
  SearchInput,
  SearchIconWrapper,
  IconButton,
  WriteButton,
  UserAvatar,
  HeaderTop,
  HeaderTopText,
} from "./Header.styles.js";

const Header = () => {
  return (
    <>
      <HeaderTop>
        <HeaderTopText>Open in app</HeaderTopText>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="10"
          height="10"
          fill="none"
          viewBox="0 0 10 10"
          class="cm"
        >
          <path
            fill="currentColor"
            d="M.985 8.485a.375.375 0 1 0 .53.53zM8.75 1.25h.375A.375.375 0 0 0 8.75.875zM8.375 6.5a.375.375 0 1 0 .75 0zM3.5.875a.375.375 0 1 0 0 .75zm-1.985 8.14 7.5-7.5-.53-.53-7.5 7.5zm6.86-7.765V6.5h.75V1.25zM3.5 1.625h5.25v-.75H3.5z"
          ></path>
        </svg>
      </HeaderTop>
      <HeaderContainer>
        <HeaderContent>
          <LeftSection>
            <MenuButton>
              <Menu size={24} strokeWidth={1.5} />
            </MenuButton>
            <Logo>Medium</Logo>

            <SearchContainer>
              <SearchIconWrapper>
                <Search size={16} strokeWidth={1.5} />
              </SearchIconWrapper>
              <SearchInput placeholder="Search" />
            </SearchContainer>
          </LeftSection>

          <RightSection>
            <IconButton className="header-search-mobile">
              <Search size={24} strokeWidth={1.5} />
            </IconButton>

            <WriteButton>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M14 4a.5.5 0 0 0 0-1zm7 6a.5.5 0 0 0-1 0zm-7-7H4v1h10zM3 4v16h1V4zm1 17h16v-1H4zm17-1V10h-1v10zm-1 1a1 1 0 0 0 1-1h-1zM3 20a1 1 0 0 0 1 1v-1zM4 3a1 1 0 0 0-1 1h1z"
                ></path>
                <path
                  stroke="currentColor"
                  d="m17.5 4.5-8.458 8.458a.25.25 0 0 0-.06.098l-.824 2.47a.25.25 0 0 0 .316.316l2.47-.823a.25.25 0 0 0 .098-.06L19.5 6.5m-2-2 2.323-2.323a.25.25 0 0 1 .354 0l1.646 1.646a.25.25 0 0 1 0 .354L19.5 6.5m-2-2 2 2"
                ></path>
              </svg>
              <span>Write</span>
            </WriteButton>
            <IconButton className="bell-icon">
              <Bell size={24} strokeWidth={1.5} />
            </IconButton>
            <UserAvatar />
          </RightSection>
        </HeaderContent>
      </HeaderContainer>
    </>
  );
};

export default Header;
