import { useEffect, useState } from "react";
import Link from "next/link";
import styled from "styled-components";
import { markHeroReady } from "@/lib/heroReady";

const Frame = styled.section`
  position: relative;
  height: 68vh;
  min-height: 420px;
  background: #d7eef8;
  overflow: hidden;
  color: #fff;

  @media screen and (max-width: 900px) {
    ${props => props.$underHeader && `
      margin-top: -124px;
      height: calc(70vh + 124px);
      min-height: 560px;
    `}
  }
`;

const Slide = styled.div`
  position: absolute;
  inset: 0;
  background: #9fd4ee center / cover no-repeat;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 0.45s ease;
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(15, 60, 90, 0.55), rgba(15, 60, 90, 0.12));

  @media screen and (max-width: 900px) {
    background: linear-gradient(180deg, rgba(6, 32, 58, 0.45) 0%, rgba(10, 70, 110, 0.22) 46%, rgba(6, 28, 52, 0.55) 100%);
  }
`;

const Copy = styled.div`
  position: relative;
  z-index: 2;
  max-width: 720px;
  margin: 0 auto;
  padding: 72px 88px 0;
  text-align: center;
  h2 {
    margin: 0 0 12px;
    font-size: clamp(1.8rem, 4vw, 3.2rem);
    font-weight: 600;
    font-family: 'Cormorant Garamond', serif;
  }
  p {
    margin: 0 auto 18px;
    max-width: 520px;
    line-height: 1.5;
  }

  @media screen and (max-width: 900px) {
    position: absolute;
    inset: 0;
    max-width: none;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    padding: 132px 48px 120px;
    h2, p {
      max-width: 100%;
    }
    h2 {
      font-family: 'Poppins', sans-serif;
      font-size: clamp(1.35rem, 6.2vw, 1.85rem);
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    }
    p {
      font-size: 0.95rem;
      text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
    }
  }
`;

const Price = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 18px;

  @media screen and (max-width: 900px) {
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
  }
`;

const Cta = styled(Link)`
  display: inline-block;
  background: #fff;
  color: #1a6fa0;
  text-decoration: none;
  border-radius: 999px;
  padding: 10px 18px;
  font-weight: 600;

  @media screen and (max-width: 900px) {
    align-self: center;
    background: transparent;
    color: #b8f3df;
    border-radius: 0;
    padding: 2px 0 4px;
    border-bottom: 2px solid #b8f3df;
    font-weight: 500;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.35);
  }
`;

const Arrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 0;
  background: rgba(255, 255, 255, 0.92);
  color: #1a6fa0;
  font-size: 28px;
  cursor: pointer;
  left: ${props => props.direction === "prev" ? "16px" : "auto"};
  right: ${props => props.direction === "next" ? "16px" : "auto"};

  @media screen and (max-width: 900px) {
    top: 42%;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: rgba(8, 24, 40, 0.35);
    color: #fff;
    font-size: 26px;
    font-weight: 300;
    line-height: 1;
    text-shadow: none;
    left: ${props => props.direction === "prev" ? "8px" : "auto"};
    right: ${props => props.direction === "next" ? "8px" : "auto"};
  }
`;

export default function OfferSlider({ trips, underHeader = false }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    markHeroReady();
  }, []);

  if (!trips?.length) return null;
  const trip = trips[index % trips.length];
  const step = (delta) => setIndex((current) => (current + delta + trips.length) % trips.length);

  return (
    <Frame $underHeader={underHeader}>
      {trips.map((item, itemIndex) => (
        <Slide
          key={item.slug || item._id}
          active={itemIndex === index}
          style={{ backgroundImage: `url(${item.images?.[0] || ""})` }}
        />
      ))}
      <Shade />
      <Copy>
        <h2>{trip.destinationCity || trip.destinationCountry}</h2>
        <p>{trip.title}</p>
        {typeof trip.price === "number" && (
          <Price>от {trip.price.toFixed(0)} €</Price>
        )}
        <Cta href={`/trip/${trip.slug || trip._id}`}>Виж офертата</Cta>
      </Copy>
      {trips.length > 1 && (
        <>
          <Arrow direction="prev" aria-label="Предишна оферта" onClick={() => step(-1)}>‹</Arrow>
          <Arrow direction="next" aria-label="Следваща оферта" onClick={() => step(1)}>›</Arrow>
        </>
      )}
    </Frame>
  );
}
