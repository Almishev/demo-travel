import styled from "styled-components";
import HeartIcon from "@/components/icons/Heart";
import Link from "next/link";
import Image from "next/image";
import {useWishlist} from "@/components/WishlistContext";
import toast from "react-hot-toast";
import BookPlaceholderIcon from "@/components/BookPlaceholderIcon";
import {hostedDirectly} from "@/lib/images";

const ProductWrapper = styled.div`
  position: relative;
`;

const WishlistButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(255, 255, 255, 1);
    transform: scale(1.1);
  }
  
  svg {
    color: ${props => props.filled ? '#e74c3c' : '#666'};
    transition: color 0.2s;
  }
`;

const WhiteBox = styled(Link)`
  background-color: #e7f4fb;
  height: 190px;
  display: block;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
`;
const PlaceholderThumb = styled.div`
  width: 80px;
  height: 80px;
  border: 1px dashed #d4d4d8;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  background: #f9fafb;
`;

const Title = styled(Link)`
  font-weight: normal;
  font-size:.9rem;
  color:inherit;
  text-decoration:none;
  margin:0;
`;

const ProductInfoBox = styled.div`
  margin-top: 5px;
`;

const PriceRow = styled.div`
  display: block;
  @media screen and (min-width: 768px) {
    display: flex;
    gap: 5px;
  }
  align-items: center;
  justify-content:space-between;
  margin-top:2px;
`;

const Price = styled.div`
  font-size: 1rem;
  font-weight:400;
  text-align: right;
  @media screen and (min-width: 768px) {
    font-size: 1.2rem;
    font-weight:600;
    text-align: left;
  }
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  color: #1a5f86;
  font-size: 0.82rem;
  svg { flex-shrink: 0; }
`;

const Operator = styled.div`
  margin-top: 8px;
  color: #1a5f86;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
`;

function tripLength(days) {
  if (typeof days !== "number" || days < 1) return "";
  if (days === 1) return "1 ден";
  const nights = days - 1;
  const nightWord = nights === 1 ? "нощувка" : "нощувки";
  return `${days} дни / ${nights} ${nightWord}`;
}

function TransportIcon({ transport }) {
  if (transport === "Автобус") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="4" y="4" width="16" height="13" rx="2" />
        <path d="M4 10h16M8 20v-3M16 20v-3" />
        <circle cx="8" cy="17" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="16" cy="17" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

export default function ProductBox({
  _id,
  slug,
  title,
  destinationCountry,
  destinationCity,
  price,
  availableSeats,
  maxSeats,
  images,
  durationDays,
  transport,
  operator,
  linkBase = "/trip",
}) {
  
  const {addToWishlist, removeFromWishlist, isInWishlist} = useWishlist();
  const url = `${linkBase}/${slug || _id}`;
  const inWishlist = isInWishlist(_id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (inWishlist) {
      removeFromWishlist(_id);
      toast.success(`${title} е премахнат от желаните!`, {
        icon: '💔',
        duration: 3000,
      });
    } else {
      addToWishlist(_id);
      toast.success(`${title} е добавен в желаните!`, {
        icon: '❤️',
        duration: 3000,
      });
    }
  };

  return (
    <ProductWrapper>
      {!operator && (
        <WishlistButton 
          filled={inWishlist}
          onClick={handleWishlistClick}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <HeartIcon filled={inWishlist} className="w-5 h-5" />
        </WishlistButton>
      )}
      <WhiteBox href={url}>
        <div style={{position: 'absolute', inset: 0}}>
          {images?.[0] && operator ? (
            <img
              src={images[0]}
              alt={title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : images?.[0] ? (
              <Image 
              src={images[0]} 
              alt={title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              style={{ objectFit: 'cover' }}
              loading="lazy"
              unoptimized={hostedDirectly(images[0])}
            />
          ) : (
            <PlaceholderThumb>
              <BookPlaceholderIcon size={32} />
            </PlaceholderThumb>
          )}
        </div>
      </WhiteBox>
      <ProductInfoBox>
        {operator && <Operator>{operator}</Operator>}
        {(tripLength(durationDays) || transport) && (
          <Meta>
            {transport ? <TransportIcon transport={transport} /> : null}
            {tripLength(durationDays) ? <span>{tripLength(durationDays)}</span> : null}
          </Meta>
        )}
        <Title href={url}>{title}</Title>
        <PriceRow>
          <Price>
            <div style={{fontSize: '0.85rem', color: '#4b5563'}}>
              {destinationCountry || destinationCity
                ? [destinationCountry, destinationCity].filter(Boolean).join(", ")
                : null}
            </div>
            <div style={{fontSize: '0.85rem', marginTop: 4}}>
              {typeof price === 'number' && (
                <span style={{fontWeight: 600}}>
                  {price.toFixed(0)} €
                </span>
              )}
            </div>
            {maxSeats !== undefined && (
              <span style={{fontSize: '0.8rem', color: (availableSeats ?? 0) > 0 ? '#22c55e' : '#ef4444'}}>
                {(availableSeats ?? 0) > 0
                  ? '✓ Има свободни места'
                  : '✗ Няма свободни места'}
              </span>
            )}
          </Price>
        </PriceRow>
      </ProductInfoBox>
    </ProductWrapper>
  );
}