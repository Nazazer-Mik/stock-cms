import React, { useEffect } from "react";
import "./styles.scss";
import { LuCopy } from "react-icons/lu";
import { set } from "react-hook-form";

interface InvisibleCopyProps {
  children?: React.ReactNode;
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).catch((err) => {
    console.error("Failed to copy text: ", err);
  });
}

function JumpingThing() {
  return <LuCopy className="copy-icon" />;
}

export default function InvisibleCopy({ children }: InvisibleCopyProps) {
  // Main ref
  const ref = React.useRef<HTMLDivElement>(null);

  // Jumping icons config
  const generateRandom = () => Math.round(Math.random() * 10);
  const [counter, setCounter] = React.useState(generateRandom());
  const [jumpingThings, setJumpingThings] = React.useState<JSX.Element[]>([]);

  useEffect(() => {
    setJumpingThings([<JumpingThing />]);
    setTimeout(() => {
      setJumpingThings([]);
    }, 600);
  }, [counter]);

  const handleClick = () => {
    const el = ref.current;
    if (!el) return;

    // Play click animation
    el.classList.remove("clicked");
    void el.offsetWidth; // Can be replaced with zero timeout
    el.classList.add("clicked");
    setCounter(generateRandom());

    // Copy the actual text
    copyToClipboard(el.innerText);
  };

  return (
    <div className="invisible-copy" ref={ref} onClick={handleClick}>
      <div className="icon-container">{...jumpingThings}</div>

      {children}
    </div>
  );
}
