import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import {useEffect, useState} from "react";
import BarsIcon from "@/components/icons/Bars";
import {buildDemoNav} from "@/data/demoCatalog";
import {siteInfo} from "@/data/siteInfo";
import SocialIcons from "@/components/SocialIcons";

const TopBar = styled.div`
  background: #e7f4fb;
  color: #1a5f86;
  font-size: 13px;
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
  @media screen and (max-width: 900px) { display: flex; align-items: center; justify-content: center; }
`;
const MobileNav = styled.nav`
  display: ${props => props.open ? "flex" : "none"};
  flex-direction: column;
  gap: 8px;
  padding: 8px 0 16px;
  @media screen and (min-width: 901px) { display: none; }
  a { color: #1a5f86; text-decoration: none; font-weight: 600; }
`;
const MobileGroup = styled.div`
  border-top: 1px solid #e7f4fb;
  padding-top: 8px;
  details summary { cursor: pointer; font-weight: 700; color: #1a5f86; }
  a { display: block; padding: 6px 0 6px 8px; font-weight: 500; }
`;

export default function Header() {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [nav, setNav] = useState(buildDemoNav());

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileNavActive);
  }, [mobileNavActive]);

  useEffect(() => {
    fetch("/api/nav")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) setNav(data);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <TopBar>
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
      <StyledHeader>
        <HeaderInner>
          <Wrapper>
            <Logo href="/">
              <LogoImage src="/logo.png" alt="Friendly Travel" width={150} height={60} />
              <LogoText>Friendly Travel</LogoText>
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
            <NavButton aria-label="Меню" onClick={() => setMobileNavActive((open) => !open)}>
              <BarsIcon />
            </NavButton>
          </Wrapper>
          <MobileNav open={mobileNavActive}>
            {nav.map((group) => (
              <MobileGroup key={group.name}>
                <details>
                  <summary>{group.name}</summary>
                  <Link href={group.href} onClick={() => setMobileNavActive(false)}>Всички</Link>
                  {group.items?.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setMobileNavActive(false)}>
                      {item.name}
                    </Link>
                  ))}
                </details>
              </MobileGroup>
            ))}
          </MobileNav>
        </HeaderInner>
      </StyledHeader>
    </>
  );
}
