import styled from "styled-components";

export const ArticleCardContainer = styled.article`
  padding: 32px 0;
  border-bottom: 1px solid #f2f2f2;

  &:last-child {
    border-bottom: none;
  }

  &:first-child {
    padding-top: 0;
  }

  @media (max-width: 768px) {
    padding: 24px 0;
  }
`;

export const ArticleContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 11rem;
  grid-template-rows: auto auto;
  column-gap: 56px;
  row-gap: 20px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 5.5rem;
    column-gap: 16px;
  }
`;

export const AuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;

  @media (max-width: 768px) {
    margin-bottom: 8px;
  }
`;

export const AuthorAvatar = styled.img`
  width: 20px;
  height: 20px;
  border-radius: 4px;
  object-fit: cover;
`;

export const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #6b6b6b;
`;

export const AuthorName = styled.span`
  color: #6b6b6b;
  font-weight: 600;
`;

export const PublicationName = styled.span`
  color: #6b6b6b;
  font-weight: 700;
`;

export const VerifiedBadge = styled.span`
  color: #1a8917;
  font-size: 12px;
  margin-left: 2px;
  display: flex;
  align-items: center;
`;

export const ContentSection = styled.div`
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  min-width: 0;
`;

export const ArticleTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  line-height: 1.3;
  margin: 0 0 8px 0;
  color: #242424;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: rgba(36, 36, 36, 0.8);
  }

  @media (max-width: 768px) {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.4;
    margin: 0 0 4px 0;
  }
`;

export const ArticleSubtitle = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: #6b6b6b;
  line-height: 1.4;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 14px;
    font-weight: 400;
    margin-bottom: 8px;
    -webkit-line-clamp: 3;
  }
`;

export const ArticleImage = styled.img`
  grid-column: 2 / 3;
  grid-row: 1 / 2;
  width: 11rem;
  height: 7rem;
  object-fit: cover;
  cursor: pointer;
  flex-shrink: 0;
  border-radius: 4px;

  @media (max-width: 768px) {
    width: 5.5rem;
    height: 3.5rem;
    border-radius: 2px;
    justify-self: end;
  }
`;

export const ArticleFooter = styled.div`
  grid-column: 1 / 2;
  grid-row: 2 / 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0;
  width: 100%;

  @media (max-width: 768px) {
    grid-column: 1 / -1;
    justify-content: space-between;
  }
`;

export const ArticleStats = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b6b6b;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #242424;
  }

  &.star-count {
    gap: 1rem;
  }

  &:first-child svg {
    color: #ffc017;
    fill: #ffc017;
  }

  @media (max-width: 768px) {
    font-size: 12px;
    gap: 4px;

    &.star-count {
      gap: 8px;
    }
  }
`;

export const ReadTime = styled.span`
  color: #6b6b6b;
  font-size: 13px;
`;

export const StarIcon = styled.div`
  color: #ffc017;
  font-size: 16px;
  display: flex;
  align-items: center;
`;

export const ArticleActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: none;
  background: transparent;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f2f2f2;
  }

  &.action-active {
    color: #1a8917;
  }

  @media (max-width: 768px) {
    padding: 6px;

    svg {
      width: 20px;
      height: 20px;
    }

    &.bookmark-mobile-view {
      display: none;
    }
  }
`;

export const ClappedIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2rem;
  color: #6b6b6b;
  font-size: 13px;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

export const ClappedIcon = styled.div`
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
