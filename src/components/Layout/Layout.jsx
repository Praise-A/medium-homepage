import React from "react";
import Header from "../Header/Header";
import Navigation from "../Navigation/Navigation";
import ArticleCard from "../ArticleCard/ArticleCard";
import Sidebar from "../Sidebar/Sidebar";
import { articlesData } from "../../data/articlesData";
import {
  LayoutContainer,
  MainContent,
  ContentSection,
  ArticlesList,
} from "./Layout.styles";

const Layout = () => {
  return (
    <LayoutContainer>
      <Header />
      <MainContent>
        <ContentSection>
          <Navigation />
          <ArticlesList>
            {articlesData.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                showClappedBy={article.hasClapped}
              />
            ))}
          </ArticlesList>
        </ContentSection>
        <Sidebar />
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;
