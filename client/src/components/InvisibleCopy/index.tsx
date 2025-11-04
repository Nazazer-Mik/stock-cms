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

class RandomPos {
  x: number;
  y: number;
  containerWidth: number;
  containerHeight: number;

  constructor(containerWidth: number, containerHeight: number) {
    this.containerWidth = containerWidth;
    this.containerHeight = containerHeight;
    this.x = Math.random() * containerWidth;
    this.y = Math.random() * containerHeight;
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }
}

function JumpingThing({ pos }: { pos: RandomPos }) {
  return (
    <LuCopy
      className="copy-icon"
      style={{ left: pos.getX(), top: pos.getY() }}
    />
  );
}

function createJumpingThings(
  count: number,
  container: { width: number; height: number }
) {
  const things: JSX.Element[] = [];

  for (let i = 0; i < count; i++) {
    const pos = new RandomPos(container.width, container.height);
    things.push(<JumpingThing key={i} pos={pos} />);
  }

  return things;
}

export default function InvisibleCopy({ children }: InvisibleCopyProps) {
  // Main ref
  const ref = React.useRef<HTMLDivElement>(null);

  // Jumping icons config
  const containerRef = React.useRef<HTMLDivElement>(null);
  const generateRandom = () => Math.round(Math.random() * 10);
  const [counter, setCounter] = React.useState(generateRandom());
  const [jumpingThings, setJumpingThings] = React.useState<JSX.Element[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const areaWidth = container.offsetWidth;
    const areaHeight = container.offsetHeight;

    const things = createJumpingThings(1, {
      width: areaWidth,
      height: areaHeight,
    });
    setJumpingThings(things);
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
      <div className="icon-container" ref={containerRef}>
        {...jumpingThings}
      </div>

      {children}
    </div>
  );
}
