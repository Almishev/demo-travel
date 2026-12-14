import styled from "styled-components";
import Link from "next/link";
import { excerpt } from "@/lib/blog";

const Section = styled.section`
  max-width: 1200px;
  margin: 10px auto 30px;
  padding: 0 20px;
`;

const Heading = styled.h2`
  font-size: 2rem;
  margin: 30px 0 20px;
  font-weight: normal;
  text-align: center;
  color: #1a5f86;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 22px;
  @media screen and (min-width: 800px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Card = styled(Link)`
  display: block;
  background: #fff;
  border: 1px solid #d7eef8;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  h3 {
    margin: 14px 16px 8px;
    color: #1a3a4d;
    font-size: 1.15rem;
  }
  p {
    margin: 0 16px 16px;
    color: #4b6472;
    line-height: 1.5;
  }
`;

const Photo = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
  background: #e7f4fb;
`;

const More = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 22px;
  a {
    color: #1487c8;
    font-weight: 600;
    text-decoration: none;
  }
`;

export default function BlogPreview({ articles }) {
  if (!articles?.length) return null;
  return (
    <Section>
      <Heading>Блог</Heading>
      <Grid>
        {articles.map((article) => (
          <Card key={article.slug} href={`/blog/${article.slug}`}>
            {article.image ? <Photo src={article.image} alt="" /> : <Photo as="div" />}
            <h3>{article.title}</h3>
            <p>{excerpt(article.body, 120)}</p>
          </Card>
        ))}
      </Grid>
      <More>
        <Link href="/blog">Всички статии</Link>
      </More>
    </Section>
  );
}
