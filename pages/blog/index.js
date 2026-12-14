import styled from "styled-components";
import Link from "next/link";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Title from "@/components/Title";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { excerpt, fetchArticles } from "@/lib/blog";

const Grid = styled.div`
  display: grid;
  gap: 28px;
  margin: 10px 0 50px;
`;

const Card = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
  border-bottom: 1px solid #e6eef3;
  padding-bottom: 24px;
`;

const Photo = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 16px;
  background: #e7f4fb;
  display: block;
`;

const CardTitle = styled.h2`
  margin: 14px 0 8px;
  font-size: 1.6rem;
  color: #1a3a4d;
`;

const Snippet = styled.p`
  margin: 0;
  color: #4b6472;
  line-height: 1.6;
`;

const Notice = styled.p`
  background: #e7f4fb;
  color: #1a5f86;
  border-radius: 12px;
  padding: 16px 18px;
`;

export default function BlogPage({ articles, unavailable }) {
  return (
    <>
      <SEO
        title="Блог | Friendly Travel"
        description="Статии и бележки от Friendly Travel."
        url="/blog"
        image="/logo.png"
      />
      <Header />
      <Center>
        <Title>Блог</Title>
        {unavailable && (
          <Notice>Блогът е временно недостъпен.</Notice>
        )}
        {!unavailable && articles.length === 0 && (
          <Notice>Все още няма статии.</Notice>
        )}
        <Grid>
          {articles.map((article) => (
            <Card key={article.slug} href={`/blog/${article.slug}`}>
              {article.image && <Photo src={article.image} alt="" />}
              <CardTitle>{article.title}</CardTitle>
              <Snippet>{excerpt(article.body)}</Snippet>
            </Card>
          ))}
        </Grid>
      </Center>
      <Footer />
    </>
  );
}

export async function getServerSideProps() {
  const { articles, unavailable } = await fetchArticles(50);
  return { props: { articles, unavailable } };
}
