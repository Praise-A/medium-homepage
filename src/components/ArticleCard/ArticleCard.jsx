import { MessageCircle, Bookmark, MoreHorizontal, Star } from "lucide-react";
import {
  ArticleCardContainer,
  ArticleContent,
  AuthorSection,
  AuthorAvatar,
  AuthorInfo,
  AuthorName,
  PublicationName,
  VerifiedBadge,
  ContentSection,
  ArticleTitle,
  ArticleSubtitle,
  ArticleFooter,
  ArticleStats,
  StatItem,
  ArticleActions,
  ActionButton,
  ArticleImage,
  ClappedIndicator,
  ClappedIcon,
} from "./ArticleCard.styles";

const ArticleCard = ({ article, showClappedBy }) => {
  return (
    <ArticleCardContainer>
      {showClappedBy && (
        <ClappedIndicator>
          <ClappedIcon>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              aria-labelledby="clap-filled-static-desc"
              viewBox="0 0 16 16"
            >
              <desc id="clap-filled-static-desc">A clap icon</desc>
              <path
                fill="#6B6B6B"
                fillRule="evenodd"
                clipRule={"evenodd"}
                d="m3.672 10.167 2.138 2.14h-.002c1.726 1.722 4.337 2.436 5.96.81 1.472-1.45 1.806-3.68.76-5.388l-1.815-3.484c-.353-.524-.849-1.22-1.337-.958-.49.261 0 1.56 0 1.56l.78 1.932L6.43 2.866c-.837-.958-1.467-1.108-1.928-.647-.33.33-.266.856.477 1.598.501.503 1.888 1.957 1.888 1.957.17.174.083.485-.093.655a.56.56 0 0 1-.34.163.43.43 0 0 1-.317-.135s-2.4-2.469-2.803-2.87c-.344-.346-.803-.54-1.194-.15-.408.406-.273 1.065.11 1.447.345.346 2.31 2.297 2.685 2.67l.062.06c.17.175.269.628.093.8-.193.188-.453.33-.678.273a.9.9 0 0 1-.446-.273S2.501 6.84 1.892 6.23c-.407-.406-.899-.333-1.229 0-.525.524.263 1.28 1.73 2.691.384.368.814.781 1.279 1.246m8.472-7.219c.372-.29.95-.28 1.303.244V3.19l1.563 3.006.036.074c.885 1.87.346 4.093-.512 5.159l-.035.044c-.211.264-.344.43-.74.61 1.382-1.855.963-3.478-.248-5.456L11.943 3.88l-.002-.037c-.017-.3-.039-.71.203-.895"
              />
            </svg>
          </ClappedIcon>
          <span>Trey Huffine clapped</span>
        </ClappedIndicator>
      )}

      <AuthorSection>
        {article.author?.avatar && (
          <AuthorAvatar src={article.author.avatar} alt={article.author.name} />
        )}

        <AuthorInfo>
          {article.author?.publication && (
            <>
              <span>In</span>
              <PublicationName>{article.author.publication}</PublicationName>
            </>
          )}
          <span>by</span>
          <AuthorName>{article.author?.name}</AuthorName>

          {article.author?.verified && (
            <VerifiedBadge>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 16 16"
              >
                <path
                  fill="#437AFF"
                  d="M15.163 8c0 .65-.459 1.144-.863 1.575-.232.244-.471.5-.563.719s-.086.543-.092.875c-.006.606-.018 1.3-.49 1.781-.47.481-1.15.494-1.744.5-.324.006-.655.013-.857.094s-.465.337-.704.575c-.422.412-.906.881-1.542.881-.637 0-1.12-.469-1.543-.881-.239-.238-.49-.482-.704-.575-.214-.094-.532-.088-.857-.094-.593-.006-1.273-.019-1.744-.5s-.484-1.175-.49-1.781c-.006-.332-.012-.669-.092-.875-.08-.207-.33-.475-.563-.719-.404-.431-.863-.925-.863-1.575s.46-1.144.863-1.575c.233-.244.472-.5.563-.719.092-.219.086-.544.092-.875.006-.606.019-1.3.49-1.781s1.15-.494 1.744-.5c.325-.006.655-.012.857-.094.202-.081.465-.337.704-.575C7.188 1.47 7.671 1 8.308 1s1.12.469 1.542.881c.239.238.49.481.704.575s.533.088.857.094c.594.006 1.273.019 1.745.5.47.481.483 1.175.49 1.781.005.331.011.669.091.875s.33.475.563.719c.404.431.863.925.863 1.575"
                ></path>
                <path
                  fill="#fff"
                  d="M7.328 10.5c.195 0 .381.08.519.22.137.141.215.331.216.53 0 .066.026.13.072.177a.24.24 0 0 0 .346 0 .25.25 0 0 0 .071-.177c.001-.199.079-.389.216-.53a.73.73 0 0 1 .519-.22h1.959c.13 0 .254-.053.346-.146a.5.5 0 0 0 .143-.354V6a.5.5 0 0 0-.143-.354.49.49 0 0 0-.346-.146h-1.47c-.324 0-.635.132-.865.366-.23.235-.359.552-.359.884v2.5c0 .066-.025.13-.071.177a.24.24 0 0 1-.346 0 .25.25 0 0 1-.072-.177v-2.5c0-.332-.13-.65-.359-.884A1.21 1.21 0 0 0 6.84 5.5h-1.47a.49.49 0 0 0-.346.146A.5.5 0 0 0 4.88 6v4c0 .133.051.26.143.354a.49.49 0 0 0 .347.146z"
                ></path>
              </svg>
            </VerifiedBadge>
          )}
        </AuthorInfo>
      </AuthorSection>

      <ArticleContent>
        <ContentSection>
          <ArticleTitle>{article.title}</ArticleTitle>
          {article.subtitle && (
            <ArticleSubtitle>{article.subtitle}</ArticleSubtitle>
          )}
        </ContentSection>

        {article.image && (
          <ArticleImage
            src={article.image}
            alt={article.title || "article image"}
          />
        )}

        <ArticleFooter>
          <ArticleStats>
            <StatItem className="star-count">
              <Star size={16} />
              <span>{article.readTime}</span>
            </StatItem>

            <StatItem className={article.hasClapped ? "stat-active" : ""}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                aria-labelledby="clap-filled-static-desc"
                viewBox="0 0 16 16"
              >
                <desc id="clap-filled-static-desc">A clap icon</desc>
                <path
                  fill="#6B6B6B"
                  fillRule="evenodd"
                  clipRule={"evenodd"}
                  d="m3.672 10.167 2.138 2.14h-.002c1.726 1.722 4.337 2.436 5.96.81 1.472-1.45 1.806-3.68.76-5.388l-1.815-3.484c-.353-.524-.849-1.22-1.337-.958-.49.261 0 1.56 0 1.56l.78 1.932L6.43 2.866c-.837-.958-1.467-1.108-1.928-.647-.33.33-.266.856.477 1.598.501.503 1.888 1.957 1.888 1.957.17.174.083.485-.093.655a.56.56 0 0 1-.34.163.43.43 0 0 1-.317-.135s-2.4-2.469-2.803-2.87c-.344-.346-.803-.54-1.194-.15-.408.406-.273 1.065.11 1.447.345.346 2.31 2.297 2.685 2.67l.062.06c.17.175.269.628.093.8-.193.188-.453.33-.678.273a.9.9 0 0 1-.446-.273S2.501 6.84 1.892 6.23c-.407-.406-.899-.333-1.229 0-.525.524.263 1.28 1.73 2.691.384.368.814.781 1.279 1.246m8.472-7.219c.372-.29.95-.28 1.303.244V3.19l1.563 3.006.036.074c.885 1.87.346 4.093-.512 5.159l-.035.044c-.211.264-.344.43-.74.61 1.382-1.855.963-3.478-.248-5.456L11.943 3.88l-.002-.037c-.017-.3-.039-.71.203-.895"
                />
              </svg>
              <span>{article.claps}</span>
            </StatItem>

            <StatItem>
              <MessageCircle size={16} color="#6B6B6B" />
              <span>{article.comments}</span>
            </StatItem>
          </ArticleStats>

          <ArticleActions>
            <ActionButton>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                class="wx wy"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M8.25 12h7.5"
                ></path>
              </svg>
            </ActionButton>

            <ActionButton
              className={`bookmark-mobile-view ${
                article.hasBookmarked ? "action-active" : ""
              }`}
            >
              <Bookmark
                size={24}
                color={article.hasBookmarked ? "#1a8917" : "#6B6B6B"}
                fill={article.hasBookmarked ? "#1a8917" : "none"}
              />
            </ActionButton>

            <ActionButton>
              <MoreHorizontal size={24} color="#6B6B6B" />
            </ActionButton>
          </ArticleActions>
        </ArticleFooter>
      </ArticleContent>
    </ArticleCardContainer>
  );
};

export default ArticleCard;
