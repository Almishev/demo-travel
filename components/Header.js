import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import {useEffect, useState} from "react";
import BarsIcon from "@/components/icons/Bars";
import {siteInfo} from "@/data/siteInfo";
import SocialIcons from "@/components/SocialIcons";

const HeaderRoot = styled.div`
  @media screen and (max-width: 900px) {
    ${props => props.$overlay && `
      position: sticky;
      top: 0;
      z-index: 6;
    `}
  }
`;
const TopBar = styled.div`
  background: #e7f4fb;
  color: #1a5f86;
  font-size: 13px;

  @media screen and (max-width: 900px) {
    ${props => props.$clear && `
      background: linear-gradient(180deg, rgba(8, 28, 48, 0.55), rgba(8, 28, 48, 0));
      color: #fff;
    `}
  }
`;
const TopInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 8px 20px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;
const TopLinks = styled.div`
  display: flex;
  gap: 14px;
  align-items: center;
  flex-wrap: wrap;
  a { color: inherit; text-decoration: none; }
  a:hover { color: #1487c8; }

  @media screen and (max-width: 900px) {
    display: ${props => props.$contacts ? "none" : "flex"};
    width: 100%;
    justify-content: space-between;
  }
`;
const Inquiry = styled.a`
  background: #2b9cdb;
  color: #fff !important;
  border-radius: 999px;
  padding: 6px 12px;
  font-weight: 600;
`;
const Socials = styled.div`
  display: flex;
  gap: 8px;
  a {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #2b9cdb;
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  a:hover { background: #1487c8; color: #fff; }
`;

const StyledHeader = styled.header`
  background: #fff;
  border-bottom: 1px solid #d7eef8;
  position: sticky;
  top: 0;
  z-index: 20;

  @media screen and (max-width: 900px) {
    ${props => props.$overlay && `
      position: static;
    `}
    ${props => props.$clear && `
      background: transparent;
      border-bottom: 0;
    `}
  }
`;
const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 8px 20px;
`;
const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`;
const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #1a5f86;
  flex-shrink: 0;
`;
const LogoText = styled.span`
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  font-size: 26px;
  @media screen and (max-width: 900px) {
    ${props => props.$clear && `
      color: #fff;
      text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
    `}
  }
  @media screen and (max-width: 768px) { font-size: 18px; }
  @media screen and (max-width: 360px) { display: none; }
`;
const LogoImage = styled(Image)`
  width: 150px !important;
  height: 60px !important;
  object-fit: contain;
  @media screen and (max-width: 768px) {
    width: 110px !important;
    height: 44px !important;
  }
  @media screen and (max-width: 900px) {
    ${props => props.$clear && "filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.35));"}
  }
`;

const StyledNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  @media screen and (max-width: 900px) { display: none; }
`;
const Item = styled.div`
  position: relative;
  &:hover > div { display: block; }
`;
const NavLink = styled(Link)`
  display: block;
  color: #1a5f86;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
  padding: 14px 10px;
  &:hover { color: #1487c8; }
`;
const Menu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 260px;
  background: #fff;
  border: 1px solid #d7eef8;
  border-radius: 12px;
  box-shadow: 0 12px 30px rgba(26, 95, 134, 0.12);
  padding: 8px;
  z-index: 30;
  a {
    display: block;
    color: #1a5f86;
    text-decoration: none;
    padding: 8px 10px;
    border-radius: 8px;
    font-size: 14px;
  }
  a:hover { background: #e7f4fb; }
`;

const NavButton = styled.button`
  display: none;
  background: transparent;
  border: 0;
  color: #1a5f86;
  width: 44px;
  height: 44px;
  cursor: pointer;
  @media screen and (max-width: 900px) {
    display: flex;
    align-items: center;
    justify-content: center;
    ${props => props.$clear && `
      color: #fff;
      background: rgba(8, 28, 48, 0.35);
      border-radius: 50%;
    `}
  }
`;
const MobileNav = styled.nav`
  display: ${props => props.open ? "flex" : "none"};
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #fff;
  flex-direction: column;
  overflow-y: auto;
  @media screen and (min-width: 901px) { display: none; }
`;
const MobileBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #e7f4fb;
  position: sticky;
  top: 0;
`;
const IconButton = styled.button`
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  color: #1a5f86;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
`;
const PhoneIconLink = styled.a`
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a5f86;
`;
const MobileGroup = styled.div`
  border-bottom: 1px solid #e6eef3;
  details summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #1a3a4d;
  }
  details summary::-webkit-details-marker { display: none; }
  details summary .plus { font-size: 22px; font-weight: 400; line-height: 1; }
  details[open] summary .plus { transform: rotate(45deg); }
  a {
    display: block;
    padding: 12px 20px 12px 28px;
    color: #1a5f86;
    text-decoration: none;
    border-top: 1px solid #f2f6f8;
  }
  a.mobile-root {
    padding: 16px 20px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #1a3a4d;
    border-top: 0;
  }
`;

export default function Header({ overlay = false }) {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [nav, setNav] = useState([]);
  const [pinned, setPinned] = useState(false);
  const clear = overlay && !pinned;

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileNavActive);
  }, [mobileNavActive]);

  useEffect(() => {
    if (!overlay) return undefined;
    const onScroll = () => setPinned(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    fetch("/api/nav")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) setNav(data);
      })
      .catch(() => {});
  }, []);

  return (
    <HeaderRoot $overlay={overlay}>
      <TopBar $clear={clear}>
        <TopInner>
          <TopLinks $contacts>
            {siteInfo.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>{phone.label}</a>
            ))}
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          </TopLinks>
          <TopLinks>
            <Socials>
              <SocialIcons />
            </Socials>
            <Inquiry href={`mailto:${siteInfo.email}`}>Запитване</Inquiry>
          </TopLinks>
        </TopInner>
      </TopBar>
      <StyledHeader $overlay={overlay} $clear={clear}>
        <HeaderInner>
          <Wrapper>
            <Logo href="/">
              <LogoImage $clear={clear} src="/logo.png" alt="Friendly Travel" width={150} height={60} />
              <LogoText $clear={clear}>Friendly Travel</LogoText>
            </Logo>
            <StyledNav>
              {nav.map((group) => (
                <Item key={group.name}>
                  <NavLink href={group.href}>{group.name}</NavLink>
                  {group.items?.length > 0 && (
                    <Menu>
                      {group.items.map((item) => (
                        <Link key={item.href} href={item.href}>{item.name}</Link>
                      ))}
                    </Menu>
                  )}
                </Item>
              ))}
            </StyledNav>
            <NavButton $clear={clear} aria-label="Меню" onClick={() => setMobileNavActive((open) => !open)}>
              <BarsIcon />
            </NavButton>
          </Wrapper>
        </HeaderInner>
      </StyledHeader>
      <MobileNav open={mobileNavActive}>
        <MobileBar>
          <IconButton type="button" aria-label="Затвори" onClick={() => setMobileNavActive(false)}>×</IconButton>
          <PhoneIconLink href={siteInfo.phones[0].href} aria-label={siteInfo.phones[0].label}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102c-.125-.501-.575-.852-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
          </PhoneIconLink>
        </MobileBar>
        {nav.map((group) => (
          <MobileGroup key={group.name}>
            {group.items?.length > 0 ? (
              <details>
                <summary>
                  {group.name}
                  <span className="plus">+</span>
                </summary>
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMobileNavActive(false)}>
                    {item.name}
                  </Link>
                ))}
              </details>
            ) : (
              <Link href={group.href} className="mobile-root" onClick={() => setMobileNavActive(false)}>
                {group.name}
              </Link>
            )}
          </MobileGroup>
        ))}
      </MobileNav>
    </HeaderRoot>
  );
}
