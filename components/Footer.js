import styled from "styled-components";
import Center from "@/components/Center";
import Link from "next/link";
import {useState, useEffect} from "react";
import axios from "axios";
import {siteInfo} from "@/data/siteInfo";
import {buildDemoNav} from "@/data/demoCatalog";
import SocialIcons, {ArrowUpIcon} from "@/components/SocialIcons";

const StyledFooter = styled.footer`
  background-color: #e7f4fb;
  color: #1a5f86;
  padding: 40px 0;
  margin-top: 60px;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  
  @media screen and (min-width: 768px) {
    grid-template-columns: 2fr 1fr 1fr 1fr;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: #1a5f86;
    margin-bottom: 15px;
    font-size: 1.1rem;
    font-weight: 600;
  }
  
  p {
    line-height: 1.6;
    margin-bottom: 10px;
    color: #1a5f86;
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li {
    margin-bottom: 8px;
  }
  
  a {
    color: #1a5f86;
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: #1487c8;
    }
  }
`;

const Logo = styled.div`
  h2 {
    color: #1a5f86;
    margin: 0 0 15px 0;
    font-size: 1.5rem;
    font-weight: 700;
  }
  
  p {
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 20px;
    color: #1a5f86;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
  
  a {
    display: inline-block;
    width: 40px;
    height: 40px;
    background-color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    color: #1B3A4B;
    
    &:hover {
      background-color: #2b9cdb;
      color: #fff;
    }
  }
`;

const ContactInfo = styled.div`
  .contact-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    color: #1a5f86;
    
    svg {
      margin-right: 10px;
      width: 16px;
      height: 16px;
      color: #1a5f86;
      margin-top: 2px;
      flex-shrink: 0;
    }
  }
`;

const ToTop = styled.button`
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 30;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #2b9cdb;
  color: #fff;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(43, 156, 219, 0.35);
`;

const BottomBar = styled.div`
  border-top: 1px solid #c5e4f4;
  margin-top: 40px;
  padding-top: 20px;
  text-align: center;
  font-size: 0.9rem;
    color: #1a5f86;
  
  @media screen and (min-width: 768px) {
    text-align: left;
  }
`;


export default function Footer() {
  const [mainCategories, setMainCategories] = useState([]);

  useEffect(() => {
    // Взимаме всички категории от API
    axios.get('/api/categories')
      .then(response => {
        // Филтрираме само главните категории (тези без parent)
        const mainCats = response.data.filter(cat => !cat.parent);
        setMainCategories(mainCats);
      })
      .catch(error => {
        console.error('Error fetching categories:', error);
      });
  }, []);

  return (
    <StyledFooter>
      <Center>
        <FooterContent>
          <FooterSection>
            <Logo>
              <h2>Friendly Travel</h2>
              <p style={{fontWeight: '500', marginBottom: '8px'}}>
                Туристическа агенция за ученически екскурзии
              </p>
              <p style={{fontSize: '0.85rem', marginTop: '0'}}>
                Организираме разнообразни пътувания и екскурзии за всяка възраст и вкус.
              </p>
             
              <SocialLinks>
                <SocialIcons />
              </SocialLinks>
              <p style={{marginTop: 16}}>
                <a href={`mailto:${siteInfo.email}`}>Запитване</a>
              </p>
            </Logo>
          </FooterSection>

          <FooterSection>
            <h3>Екскурзии</h3>
            <ul>
            <li><Link href="/school-trips">Ученически екскурзии</Link></li>
              <li><Link href="/trips">Всички екскурзии</Link></li>
              
              {(mainCategories.length ? mainCategories.map(category => (
                <li key={category._id}>
                  <Link href={`/category/${category.slug || category._id}`}>{category.name}</Link>
                </li>
              )) : buildDemoNav().map(group => (
                <li key={group.name}>
                  <Link href={group.href}>{group.name}</Link>
                </li>
              )))}
            </ul>
          </FooterSection>

          <FooterSection>
            <h3>Информация</h3>
            <ul>
              <li><Link href="/about">За нас</Link></li>
              <li><Link href="/privacy-policy">Политика на поверителност</Link></li>
              <li><Link href="/terms">Общи условия</Link></li>
              <li>Лиценз на туроператор: {siteInfo.license}</li>
              <li>Банкова сметка: {siteInfo.iban}</li>
              <li>{siteInfo.bank}, BIC: {siteInfo.bic}</li>
              <li>
                <a
                  href="https://drive.google.com/file/d/1z-lPWtLGme6g1ps_Xnvy_V8GNZwISuO0/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Сертификат за застраховка „Отговорност на туроператора“
                </a>
              </li>
              <li>
                <a
                  href="https://drive.google.com/file/d/1saK2DYDyQk0drQ_LSfz5php6IKR89CgK/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Удостоверение за регистрация
                </a>
              </li>
            </ul>
          </FooterSection>

          <FooterSection>
            <h3>Контакти </h3>
          
            <ContactInfo>
              <div className="contact-item">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>Гоце Делчев, България</span>
              </div>
              <div className="contact-item">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>Гърмен, България</span>
              </div>
              <div className="contact-item">
                <svg fill="currentColor" viewBox="0 0 24 24" style={{flexShrink: 0}}>
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <div style={{display: 'flex', flexDirection: 'column'}}>
                  <span>+359 896 270 105</span>
                  <span>+359 896 178 447</span>
                  <br />
                  <span>Ръководител на турооператоската дейност</span>
                  <span>+359 895 568 055</span>
                </div>
              </div>
              <div className="contact-item">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span>officefriendlytravel@gmail.com</span>
              </div>
            </ContactInfo>
          </FooterSection>
        </FooterContent>

        <BottomBar>
          <p>{siteInfo.disclaimer}</p>
          <div>
            © {new Date().getFullYear()} Туристическа агенция. Всички права запазени.
          </div>
        </BottomBar>
      </Center>
      <ToTop type="button" aria-label="Нагоре" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <ArrowUpIcon />
      </ToTop>
    </StyledFooter>
  );
}
