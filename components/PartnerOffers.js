import styled from "styled-components";
import Center from "@/components/Center";
import ProductsGrid from "@/components/ProductsGrid";

const Title = styled.h2`
  font-size: 2rem;
  margin: 30px 0 8px;
  font-weight: normal;
  text-align: center;
  color: #1a5f86;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
`;

const Note = styled.p`
  margin: 0 0 20px;
  text-align: center;
  color: #60788a;
  font-size: 0.95rem;
`;

export default function PartnerOffers({ products }) {
  if (!products?.length) return null;

  return (
    <Center>
      <Title>Оферти от партньор</Title>
      <Note>Екскурзии от Holiday Formula</Note>
      <ProductsGrid products={products} linkBase="/partner" />
    </Center>
  );
}
