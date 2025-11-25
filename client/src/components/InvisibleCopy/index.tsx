import React, { useEffect } from "react";
import "./styles.scss";
import { IoCopy } from "react-icons/io5";

interface InvisibleCopyProps {
  children?: React.ReactNode;
}

const FLYING_THINGS_QUANTITY = 5;

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).catch((err) => {
    console.error("Failed to copy text: ", err);
  });
}

class RandomPos {
  x: number;
  y: number;
  finalX: number;
  finalY: number;
  midY: number;
  containerWidth: number;
  containerHeight: number;
  randomizer = Math.random() * 5;

  constructor(containerWidth: number, containerHeight: number) {
    this.containerWidth = containerWidth;
    this.containerHeight = containerHeight;
    this.x = Math.random() * containerWidth;
    this.y = Math.random() * containerHeight;
    this.finalX =
      this.x + (15 + Math.random() * 20) * (Math.random() < 0.5 ? -1 : 1);
    this.midY = this.y - 25 - this.randomizer;
    this.finalY = this.y - 15 - this.randomizer;
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }

  getFinalX() {
    return this.finalX;
  }

  getFinalY() {
    return this.finalY;
  }

  getMidY() {
    return this.midY;
  }
}

function JumpingThing({ pos }: { pos: RandomPos }) {
  const style = {
    "--x": pos.getX() + "px",
    "--y": pos.getY() + "px",
    "--final-x": pos.getFinalX() + "px",
    "--final-y": pos.getFinalY() + "px",
    "--mid-y": pos.getMidY() + "px",
  } as React.CSSProperties;

  // return (
  //   <div className="copy-icon" style={style}>
  //     copy
  //   </div>
  // );
  return <IoCopy className="copy-icon" style={style} />;
}

function createJumpingThings(
  count: number,
  container: { width: number; height: number }
) {
  const things: JSX.Element[] = [];

  for (let i = 0; i < count; i++) {
    const pos = new RandomPos(container.width, container.height / 2);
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
  const counterInitial = generateRandom();
  const [counter, setCounter] = React.useState(counterInitial);
  const [jumpingThings, setJumpingThings] = React.useState<JSX.Element[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || counterInitial === counter) return;

    const areaWidth = container.offsetWidth;
    const areaHeight = container.offsetHeight;

    const things = createJumpingThings(FLYING_THINGS_QUANTITY, {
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
    // setCounter(generateRandom()); // EFFECT DISABLED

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
