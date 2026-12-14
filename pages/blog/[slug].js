import styled from "styled-components";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Title from "@/components/Title";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { fetchArticle } from "@/lib/blog";

const Photo = styled.img`
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 20px;
  background: #e7f4fb;
`;

const Body = styled.div`
  white-space: pre-wrap;
  line-height: 1.8;
  font-size: 1.05rem;
  color: #333;
  margin-bottom: 50px;
`;

const Notice = styled.p`
  background: #e7f4fb;
  color: #1a5f86;
  border-radius: 12px;
  padding: 16px 18px;
  margin-bottom: 40px;
`;

export default function ArticlePage({ article, unavailable }) {
  const title = article?.title || "Блог";
  return (
    <>
      <SEO
        title={`${title} | Friendly Travel`}
        description={article?.body?.slice(0, 160) || "Статия от блога на Friendly Travel."}
        url={article ? `/blog/${article.slug}` : "/blog"}
        image={article?.image || "/logo.png"}
      />
      <Header />
      <Center>
        {unavailable && <Notice>Блогът е временно недостъпен.</Notice>}
        {article && (
          <>
            <Title>{article.title}</Title>
            {article.image && <Photo src={article.image} alt="" />}
            <Body>{article.body}</Body>
          </>
        )}
      </Center>
      <Footer />
    </>
  );
}

export async function getServerSideProps(context) {
  const { article, unavailable } = await fetchArticle(context.params.slug);
  if (!article && !unavailable) return { notFound: true };
  return { props: { article, unavailable } };
}
