import React from "react";
import "./styles.scss";
import { LuExternalLink } from "react-icons/lu";

interface ExternalLinkProps {
  href: string;
}

export default function ExternalLink({ href }: ExternalLinkProps) {
  const linkRef = React.useRef<HTMLSpanElement>(null);
  const [linkVisible, setLinkVisible] = React.useState(false);

  const moveLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = linkRef.current;
    if (!el) return;

    console.log("x: " + e.clientX + ", y: " + e.clientY);
    el.style.left = e.clientX + 16 + "px";
    el.style.top = e.clientY + 24 + "px";
  };

  return (
    <a
      href={href}
      target="_blank"
      className="external-link"
      onMouseMove={moveLink}
      onMouseEnter={() => setLinkVisible(true)}
      onMouseLeave={() => setLinkVisible(false)}
    >
      {href}
      <span ref={linkRef} style={{ opacity: linkVisible ? 1 : 0 }}>
        <LuExternalLink />
      </span>
    </a>
  );
}
