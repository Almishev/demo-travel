import styled from "styled-components";
import {siteInfo} from "@/data/siteInfo";

const Icon = styled.svg`
  width: 18px;
  height: 18px;
  display: block;
  fill: currentColor;
`;

function FacebookIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.1 8.5h-2V7.1c0-.5.3-.6.6-.6H15V4.1h-2.1C10.6 4.1 10 5.4 10 6.9v1.6H8.2V11H10v8.9h3.1V11h2l.1-2.5z" />
    </Icon>
  );
}

function InstagramIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4zm0 7.6A3 3 0 1 1 15 12a3 3 0 0 1-3 3zm5.8-8.9a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1zM12 4.8c-1.6 0-1.8 0-2.4 0a5.7 5.7 0 0 0-1.9.4 3.6 3.6 0 0 0-2.1 2.1 5.7 5.7 0 0 0-.4 1.9c0 .6 0 .8 0 2.4s0 1.8.1 2.4a5.7 5.7 0 0 0 .4 1.9 3.6 3.6 0 0 0 2.1 2.1 5.7 5.7 0 0 0 1.9.4c.6 0 .8 0 2.4 0s1.8 0 2.4-.1a5.7 5.7 0 0 0 1.9-.4 3.6 3.6 0 0 0 2.1-2.1 5.7 5.7 0 0 0 .4-1.9c0-.6 0-.8 0-2.4s0-1.8-.1-2.4a5.7 5.7 0 0 0-.4-1.9 3.6 3.6 0 0 0-2.1-2.1 5.7 5.7 0 0 0-1.9-.4c-.6 0-.8 0-2.4 0zm0-1.6c1.6 0 1.8 0 2.5.1a7.3 7.3 0 0 1 2.4.5 5.2 5.2 0 0 1 3 3 7.3 7.3 0 0 1 .5 2.4c0 .7.1.9.1 2.5s0 1.8-.1 2.5a7.3 7.3 0 0 1-.5 2.4 5.2 5.2 0 0 1-3 3 7.3 7.3 0 0 1-2.4.5c-.7 0-.9.1-2.5.1s-1.8 0-2.5-.1a7.3 7.3 0 0 1-2.4-.5 5.2 5.2 0 0 1-3-3 7.3 7.3 0 0 1-.5-2.4c0-.7-.1-.9-.1-2.5s0-1.8.1-2.5a7.3 7.3 0 0 1 .5-2.4 5.2 5.2 0 0 1 3-3 7.3 7.3 0 0 1 2.4-.5c.7 0 .9-.1 2.5-.1z" />
    </Icon>
  );
}

function TikTokIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 3h2.1a5.4 5.4 0 0 0 3.9 3.7v2.2a7.6 7.6 0 0 1-3.9-1.1v6.7a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.3a3.6 3.6 0 1 0 2.5 3.4V3z" />
    </Icon>
  );
}

function ViberIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.2 2C6.7 2 2.2 6.2 2.2 11.4c0 2.6 1.2 5 3.2 6.6v3.7l3.4-1.9c1 .3 2.1.5 3.3.5 5.5 0 10-4.2 10-9.4S17.7 2 12.2 2zm5.5 12.6c-.2.5-.9.9-1.2 1-.3.1-.7.1-1.7-.3-1.4-.7-3.2-2.2-4.4-3.5-1.7-1.7-2.8-3.8-3.2-4.4-.3-.6-.3-1 .1-1.3.3-.3.7-.3 1-.3h.7c.2 0 .6.3.7.6.2.3.4.6.5.9.1.3.3.6.4.8.2.3.1.5 0 .7l-.5.5c-.2.2-.3.4-.2.6.2.3.4.6.7.9.3.3.7.7 1 1 .4.3.8.6 1.1.7.3.2.6.1.7-.1.2-.2.4-.4.6-.7.2-.2.5-.4.7-.6.2-.1.5-.1.7 0 .2.1.4.2.6.3.2.2.3.3.3.5.1.2.1.4 0 .6z" />
    </Icon>
  );
}

const links = [
  { name: "Facebook", href: siteInfo.facebook, external: true, icon: FacebookIcon },
  { name: "Instagram", href: siteInfo.instagram, external: true, icon: InstagramIcon },
  { name: "TikTok", href: siteInfo.tiktok, external: true, icon: TikTokIcon },
  { name: "Viber", href: siteInfo.viber, external: false, icon: ViberIcon },
];

export default function SocialIcons() {
  return (
    <>
      {links.map((link) => {
        const Glyph = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            aria-label={link.name}
            title={link.name}
            {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <Glyph />
          </a>
        );
      })}
    </>
  );
}

export function ArrowUpIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true" style={{ width: 22, height: 22 }}>
      <path d="M12 6.5l6 6-1.4 1.4L13 10.3V18h-2v-7.7l-3.6 3.6L6 12.5z" />
    </Icon>
  );
}
