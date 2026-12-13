import styled from "styled-components";
import Link from "next/link";
import Image from "next/image";
import {hostedDirectly} from "@/lib/images";

const Section = styled.section`
  background: #e7f6f4;
  padding: 18px 10px 28px;

  @media screen and (min-width: 900px) {
    padding: 28px 16px 40px;
  }
`;

const Mosaic = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;

  @media screen and (min-width: 900px) {
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 240px 240px;
    gap: 10px;
  }
`;

const Tile = styled(Link)`
  position: relative;
  display: block;
  overflow: hidden;
  min-height: 168px;
  text-decoration: none;
  color: #fff;
  background: #9fd4ee;

  &:nth-child(1),
  &:nth-child(4) {
    grid-column: 1 / -1;
    min-height: 188px;
  }

  @media screen and (min-width: 900px) {
    min-height: 0;

    &:nth-child(1) { grid-column: 1 / 3; grid-row: 1; }
    &:nth-child(2) { grid-column: 3 / 4; grid-row: 1; }
    &:nth-child(3) { grid-column: 1 / 2; grid-row: 2; }
    &:nth-child(4) { grid-column: 2 / 4; grid-row: 2; min-height: 0; }
  }

  img {
    transition: transform 0.4s ease;
  }
  &:hover img {
    transform: scale(1.04);
  }
`;

const Label = styled.span`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  padding: 28px 12px 10px;
  background: linear-gradient(180deg, rgba(6, 24, 48, 0), rgba(6, 24, 48, 0.72) 55%);
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  line-height: 1.25;

  @media screen and (min-width: 900px) {
    font-size: 18px;
    padding: 36px 16px 14px;
  }
`;

export default function PopularDestinations({ destinations }) {
  const tiles = (destinations || []).filter((item) => item?.sample?.image).slice(0, 4);
  if (!tiles.length) return null;

  return (
    <Section>
      <Mosaic>
        {tiles.map((dest) => (
          <Tile key={dest.name} href={`/destination/${encodeURIComponent(dest.name)}`}>
            <Image
              src={dest.sample.image}
              alt={dest.name}
              fill
              sizes="(max-width: 900px) 100vw, 70vw"
              style={{ objectFit: "cover" }}
              unoptimized={hostedDirectly(dest.sample.image)}
            />
            <Label>{dest.name}</Label>
          </Tile>
        ))}
      </Mosaic>
    </Section>
  );
}
