import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import styled from "styled-components";
import { monthLabel } from "@/data/demoCatalog";

const Band = styled.div`
  position: relative;
  z-index: 4;
  margin-top: -36px;
  padding: 0 16px 10px;

  @media screen and (max-width: 800px) {
    margin-top: -92px;
    padding: 0 14px 8px;
  }
`;

const Wave = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: -70px;
  height: 90px;
  background: #2b9cdb;
  clip-path: ellipse(70% 100% at 50% 100%);
  z-index: -1;

  @media screen and (max-width: 800px) {
    display: none;
  }
`;

const Bar = styled.form`
  max-width: 980px;
  margin: 0 auto;
  background: #fff;
  border-radius: 999px;
  box-shadow: 0 10px 30px rgba(20, 90, 130, 0.15);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 18px;

  @media screen and (max-width: 800px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    border-radius: 18px;
    align-items: stretch;
    padding: 0;
    overflow: hidden;
    box-shadow: 0 12px 28px rgba(12, 32, 58, 0.18);
  }
`;

const Select = styled.select`
  flex: 1;
  border: 0;
  background: transparent;
  color: #60788a;
  font-size: 14px;
  padding: 10px 4px;
  min-width: 0;
  outline: none;

  @media screen and (max-width: 800px) {
    border-bottom: 1px solid #e4eef4;
    border-right: 1px solid #e4eef4;
    padding: 15px 26px 15px 12px;
    appearance: none;
    background-color: #fff;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23748b9c' d='M1.4.6 6 5.2 10.6.6 12 2 6 8 0 2z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    font-size: 13px;
    &:nth-child(2n) { border-right: 0; }
  }
`;

const Button = styled.button`
  border: 0;
  background: #1aa0d8;
  color: #fff;
  border-radius: 999px;
  padding: 12px 22px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  @media screen and (max-width: 800px) {
    grid-column: 1 / -1;
    border-radius: 0;
    background: #102845;
    padding: 14px 12px;
    font-size: 16px;
  }
`;

export default function OfferSearch({ places = [], transports = [], months = [] }) {
  const router = useRouter();
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [transport, setTransport] = useState("");
  const [month, setMonth] = useState("");

  const countries = useMemo(
    () => [...new Set(places.map((place) => place.country))].sort(),
    [places]
  );
  const cities = useMemo(
    () => [...new Set(places.filter((place) => !country || place.country === country).map((place) => place.city).filter(Boolean))].sort(),
    [places, country]
  );

  function submit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (country) params.set("destinationCountry", country);
    if (city) params.set("destinationCity", city);
    if (transport) params.set("transport", transport);
    if (month) params.set("month", month);
    params.set("page", "1");
    router.push("/trips?" + params.toString());
  }

  return (
    <Band>
      <Wave />
      <Bar onSubmit={submit}>
        <Select aria-label="Държава" value={country} onChange={(event) => { setCountry(event.target.value); setCity(""); }}>
          <option value="">Държава</option>
          {countries.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
        <Select aria-label="Град" value={city} onChange={(event) => setCity(event.target.value)}>
          <option value="">Дестинация</option>
          {cities.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
        <Select aria-label="Вид транспорт" value={transport} onChange={(event) => setTransport(event.target.value)}>
          <option value="">Транспорт</option>
          {(transports.length ? transports : ["Самолет", "Автобус"]).map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </Select>
        <Select aria-label="Месец на отпътуване" value={month} onChange={(event) => setMonth(event.target.value)}>
          <option value="">Месец на пътуване</option>
          {months.map((item) => <option key={item} value={item}>{monthLabel(item)}</option>)}
        </Select>
        <Button type="submit">Намери</Button>
      </Bar>
    </Band>
  );
}
