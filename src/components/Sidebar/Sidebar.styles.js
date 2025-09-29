import styled from "styled-components";

export const SidebarContainer = styled.aside`
  max-width: 27%;
  padding-left: 2.5rem;
  padding-right: 1.5rem;
  padding-top: 4rem;
  position: sticky;
  height: fit-content;
  border-left: 1px solid #e6e6e6;

  @media (max-width: 1080px) {
    display: none;
  }
`;

export const SidebarSection = styled.section`
  margin-bottom: 40px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #242424;
  margin: 0 0 16px 0;
`;

export const StaffPickCard = styled.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 16px;
  }
`;

export const StaffPickAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;

export const StaffPickAvatar = styled.img`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  object-fit: cover;
`;

export const StaffPickAuthorInfo = styled.div`
  font-size: 13px;
  color: #6b6b6b;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const PublicationName = styled.span`
  color: #6b6b6b;

  &.author-publication {
    font-weight: 600;
  }
`;

export const AuthorName = styled.span`
  color: #242424;
  font-weight: 600;
`;

export const StaffPickTitle = styled.h4`
  font-size: 16px;
  font-weight: 800;
  line-height: 1.4;
  color: #242424;
  margin: 0 0 8px 0;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #6b6b6b;
  }
`;

export const StaffPickTime = styled.div`
  font-size: 14px;
  color: #6b6b6b;
  font-weight: 600;
  gap: 16px;
  display: flex;
`;

export const TopicsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

export const TopicTag = styled.button`
  padding: 8px 16px;
  background-color: #f2f2f2;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  line-height: 1.3;
  color: #242424;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #e6e6e6;
  }
`;

export const SeeMoreLink = styled.a`
  display: inline-block;
  color: #6b6b6b;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #242424;
  }
`;

export const FollowCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
`;

export const FollowAvatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

export const FollowInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const FollowName = styled.h4`
  font-size: 16px;
  font-weight: 800;
  color: #242424;
  margin: 0 0 4px 0;
  line-height: 1.2;
`;

export const FollowDescription = styled.p`
  font-size: 14px;
  color: #6b6b6b;
  line-height: 1.4;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const FollowButton = styled.button`
  padding: 7px 16px;
  background: transparent;
  color: #6b6b6b;
  border: 1px solid #6b6b6b;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #6b6b6b;
    color: white;
  }
`;

export const ReadingListSection = styled.div`
  margin-top: 40px;
`;

export const ReadingListTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #242424;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
`;

export const ReadingListDescription = styled.p`
  font-size: 14px;
  color: #6b6b6b;
  line-height: 1.8;
  font-weight: 500;
  margin: 0;
`;

export const BookmarkIcon = styled.span`
  margin-right: 8px;
  display: flex;
  align-items: center;
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2rem;
  line-height: 1;
`;

export const FooterLink = styled.a`
  font-size: 12px;
  color: #6b6b6b;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;
  white-space: nowrap;

  &:hover {
    color: #242424;
  }
`;
