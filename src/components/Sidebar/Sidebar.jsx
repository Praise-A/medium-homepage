import React from "react";
import { Bookmark, Star } from "lucide-react";
import {
  staffPicksData,
  recommendedTopics,
  whoToFollowData,
} from "../../data/articlesData.js";
import {
  SidebarContainer,
  SidebarSection,
  SectionTitle,
  StaffPickCard,
  StaffPickAuthor,
  StaffPickAvatar,
  StaffPickAuthorInfo,
  AuthorName,
  PublicationName,
  StaffPickTitle,
  StaffPickTime,
  TopicsGrid,
  TopicTag,
  SeeMoreLink,
  FollowCard,
  FollowAvatar,
  FollowInfo,
  FollowName,
  FollowDescription,
  FollowButton,
  ReadingListSection,
  ReadingListTitle,
  ReadingListDescription,
  BookmarkIcon,
  FooterLinks,
  FooterLink,
} from "./Sidebar.styles.js";

const Sidebar = () => {
  return (
    <SidebarContainer>
      <SidebarSection>
        <SectionTitle>Staff Picks</SectionTitle>
        {staffPicksData.map((article) => (
          <StaffPickCard key={article.id}>
            <StaffPickAuthor>
              <StaffPickAvatar
                src={article.author.avatar}
                alt={article.author.name}
              />
              <StaffPickAuthorInfo>
                {article.author.publication && (
                  <>
                    <span>In</span>
                    <PublicationName className="author-publication">
                      {article.author.publication}
                    </PublicationName>
                    <span>by</span>
                  </>
                )}
                <AuthorName>{article.author.name}</AuthorName>
              </StaffPickAuthorInfo>
            </StaffPickAuthor>
            <StaffPickTitle>{article.title}</StaffPickTitle>

            <StaffPickTime>
              {article.starred && (
                <Star size={16} fill="#ffc017" color="ffc017" />
              )}
              {article.readTime}
            </StaffPickTime>
          </StaffPickCard>
        ))}
        <SeeMoreLink>See the full list</SeeMoreLink>
      </SidebarSection>

      <SidebarSection>
        <SectionTitle>Recommended topics</SectionTitle>
        <TopicsGrid>
          {recommendedTopics.map((topic) => (
            <TopicTag key={topic}>{topic}</TopicTag>
          ))}
        </TopicsGrid>
        <SeeMoreLink>See more topics</SeeMoreLink>
      </SidebarSection>

      <SidebarSection>
        <SectionTitle>Who to follow</SectionTitle>
        {whoToFollowData.map((user) => (
          <FollowCard key={user.id}>
            <FollowAvatar src={user.avatar} alt={user.name} />
            <FollowInfo>
              <FollowName>{user.name}</FollowName>
              <FollowDescription>{user.description}</FollowDescription>
            </FollowInfo>
            <FollowButton>Follow</FollowButton>
          </FollowCard>
        ))}
        <SeeMoreLink>See more suggestions</SeeMoreLink>
      </SidebarSection>

      <ReadingListSection>
        <ReadingListTitle>Reading list</ReadingListTitle>
        <ReadingListDescription>
          Click the{" "}
          <Bookmark
            size={20}
            style={{ display: "inline", verticalAlign: "text-bottom" }}
          />{" "}
          on any story to easily add it to your reading list or a custom list
          that you can share.
        </ReadingListDescription>
      </ReadingListSection>

      <FooterLinks>
        <FooterLink>Help</FooterLink>
        <FooterLink>Status</FooterLink>
        <FooterLink>About</FooterLink>
        <FooterLink>Careers</FooterLink>
        <FooterLink>Press</FooterLink>
        <FooterLink>Blog</FooterLink>
        <FooterLink>Privacy</FooterLink>
        <FooterLink>Rules</FooterLink>
        <FooterLink>Terms</FooterLink>
        <FooterLink>Text to speech</FooterLink>
      </FooterLinks>
    </SidebarContainer>
  );
};

export default Sidebar;
