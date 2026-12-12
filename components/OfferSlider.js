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

  @media screen and (max-width: 768px) {
    height: 52vh;
    min-height: 320px;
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

  @media screen and (max-width: 768px) {
    padding: 56px 64px 0;
  }
`;

const Price = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 18px;
`;

const Cta = styled(Link)`
  display: inline-block;
  background: #fff;
  color: #1a6fa0;
  text-decoration: none;
  border-radius: 999px;
  padding: 10px 18px;
  font-weight: 600;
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

  @media screen and (max-width: 768px) {
    width: 40px;
    height: 40px;
    left: ${props => props.direction === "prev" ? "10px" : "auto"};
    right: ${props => props.direction === "next" ? "10px" : "auto"};
  }
`;

export default function OfferSlider({ trips }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    markHeroReady();
  }, []);

  if (!trips?.length) return null;
  const trip = trips[index % trips.length];
  const step = (delta) => setIndex((current) => (current + delta + trips.length) % trips.length);

  return (
    <Frame>
      {trips.map((item, itemIndex) => (
        <Slide
          key={item.slug || item._id}
          active={itemIndex === index}
          style={{ backgroundImage: `url(${item.images?.[0] || ""})` }}
        />
      ))}
      <Shade />
      <Copy>
        <h2>{trip.title}</h2>
        <p>{trip.destinationCountry}{trip.destinationCity ? `, ${trip.destinationCity}` : ""}</p>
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
