import { motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "motion/react";
import type { Horse } from "../data/horses";
import HorseCard from "./HorseCard";

const SWIPE_DISTANCE = 120;
const SWIPE_SPEED = 600;

type Props = { horse: Horse; onSwipe: (direction: 1 | -1) => void };

/** Exit animation: fly out to the side of the decision (1 = right/yes, -1 = left/no, 0 = fade). */
const variants = {
  exit: (dir: number) => ({ x: dir * 600, rotate: dir * 25, opacity: 0, transition: { duration: 0.3 } }),
};

/** A horse card that can be dragged left (no) or right (yes). */
export default function SwipeCard({ horse, onSwipe }: Props) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const yesOpacity = useTransform(x, [20, SWIPE_DISTANCE], [0, 1]);
  const noOpacity = useTransform(x, [-SWIPE_DISTANCE, -20], [1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    const swiped = Math.abs(info.offset.x) > SWIPE_DISTANCE || Math.abs(info.velocity.x) > SWIPE_SPEED;
    if (swiped) onSwipe(info.offset.x > 0 ? 1 : -1);
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      style={{ x, rotate: reduceMotion ? 0 : rotate }}
      drag="x"
      dragSnapToOrigin
      onDragEnd={handleDragEnd}
      variants={variants}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit="exit"
    >
      <HorseCard horse={horse} />
      <Stamp text="ANO" opacity={yesOpacity} className="left-6 -rotate-12 border-heart text-heart" />
      <Stamp text="NE" opacity={noOpacity} className="right-6 rotate-12 border-horse-dark text-horse-dark" />
    </motion.div>
  );
}

type StampProps = { text: string; opacity: ReturnType<typeof useTransform<number, number>>; className: string };

/** Big "ANO"/"NE" stamp that fades in while dragging. */
function Stamp({ text, opacity, className }: StampProps) {
  return (
    <motion.span
      aria-hidden
      style={{ opacity }}
      className={`pointer-events-none absolute top-8 rounded-xl border-4 bg-white/80 px-3 font-hand text-5xl font-bold ${className}`}
    >
      {text}
    </motion.span>
  );
}
