import styled from "styled-components";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Center from "@/components/Center";
import SEO from "@/components/SEO";
import { findPartnerTrip } from "@/lib/partnerFeed";
import { siteInfo } from "@/data/siteInfo";

const Title = styled.h1`
  font-size: 2rem;
  margin: 28px 0 8px;
  color: #1a5f86;
  font-weight: 600;
`;

const Meta = styled.p`
  margin: 0 0 16px;
  color: #60788a;
`;

const Photo = styled.div`
  position: relative;
  height: 320px;
  border-radius: 12px;
  overflow: hidden;
  background: #e7f4fb center / cover no-repeat;
`;

const Text = styled.p`
  line-height: 1.6;
  color: #243b4a;
`;

const Reserve = styled.div`
  margin: 28px 0;
  padding: 20px;
  border-radius: 12px;
  background: #e7f4fb;
`;

const Phone = styled.a`
  display: inline-block;
  margin-top: 8px;
  color: #1a5f86;
  font-weight: 700;
  font-size: 1.2rem;
`;

const Source = styled.a`
  color: #1a5f86;
`;

export default function PartnerTripPage({ trip }) {
  const phone = siteInfo.phones[0];
  return (
    <>
      <SEO
        title={`${trip.title} | Holiday Formula`}
        description={trip.description?.slice(0, 160) || trip.title}
        url={`/partner/${trip.slug}`}
        image={trip.images?.[0] || "/logo.png"}
      />
      <Header />
      <Center>
        <Title>{trip.title}</Title>
        <Meta>
          {trip.operator}
          {trip.destinationCity ? ` · ${trip.destinationCity}` : ""}
          {trip.durationDays ? ` · ${trip.durationDays} дни` : ""}
        </Meta>
        {trip.images?.[0] && (
          <Photo style={{ backgroundImage: `url(${trip.images[0]})` }} role="img" aria-label={trip.title} />
        )}
        {trip.description && <Text>{trip.description}</Text>}
        {typeof trip.price === "number" && (
          <p><strong>{trip.price.toFixed(0)} €</strong></p>
        )}
        <Reserve>
          <div>Резервация</div>
          <Phone href={phone.href}>{phone.label}</Phone>
        </Reserve>
        {trip.sourceUrl && (
          <p>
            <Source href={trip.sourceUrl} target="_blank" rel="noreferrer">
              Виж офертата при {trip.operator}
            </Source>
          </p>
        )}
      </Center>
      <Footer />
    </>
  );
}

export async function getServerSideProps({ params }) {
  const trip = await findPartnerTrip(params.slug);
  if (!trip) return { notFound: true };
  return { props: { trip } };
}
