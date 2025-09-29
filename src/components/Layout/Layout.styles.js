import styled from "styled-components";

export const LayoutContainer = styled.div`
  min-height: 100vh;
  background: #ffffff;
`;

export const MainContent = styled.main`
  margin-top: 2rem;
  display: flex;
  gap: 0;

  @media (max-width: 768px) {
    margin-top: 0;
    padding-top: 100px;
    padding-left: 20px;
    padding-right: 20px;
  }

  @media (max-width: 1080px) {
    justify-content: center;
  }
`;

export const ContentSection = styled.div`
  flex: 1;
  padding: 4rem 10rem;

  @media (max-width: 1080px) {
    max-width: 100%;
    padding-right: 0;
  }

  @media (max-width: 768px) {
    padding: 0;
  }
`;

export const ArticlesList = styled.div`
  padding: 3rem 0 0 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`;
