"use client";

import { CardStack } from "../ui/card-stack";
import { cn } from "@/lib/utils";
import { motion } from "motion/react"; // for gradient animation

export function CardStackDemo() {
  return (
    <section className="py-20 bg-blue-50 dark:bg-gray-900 w-full">
      <div className="max-w-7xl mx-auto text-center px-4">
        {/* Subheading with animated health-themed gradient */}
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ backgroundSize: "200% 200%" }}
        >
          Clients Reviews
        </motion.h2>

        {/* Description with soft complementary colors */}
        <p className="text-gray-700 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Hear what our amazing clients have to say about our healthcare services.{" "}
          <span className="text-teal-600 font-semibold">
            Their feedback motivates us
          </span>{" "}
          to deliver the best patient experience and innovative solutions.
        </p>

        {/* Card Stack */}
        <div className="h-[40rem] flex items-center justify-center w-full">
          <CardStack items={CARDS} />
        </div>
      </div>
    </section>
  );
}

// Small utility to highlight the content of specific section of a testimonial content
export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-700/[0.2] dark:text-emerald-500 px-1 py-0.5",
        className
      )}
    >
      {children}
    </span>
  );
};

const CARDS = [
  {
    id: 0,
    name: "Manu Arora",
    designation: "Senior Software Engineer",
    content: (
      <p>
        These cards are amazing, <Highlight>I want to use them</Highlight> in my
        project. Framer motion is a godsend ngl tbh fam 🙏
      </p>
    ),
  },
  {
    id: 1,
    name: "Elon Musk",
    designation: "Senior Shitposter",
    content: (
      <p>
        I dont like this Twitter thing,{" "}
        <Highlight>deleting it right away</Highlight> because yolo. Instead, I
        would like to call it <Highlight>X.com</Highlight> so that it can easily
        be confused with adult sites.
      </p>
    ),
  },
  {
    id: 2,
    name: "Tyler Durden",
    designation: "Manager Project Mayhem",
    content: (
      <p>
        The first rule of
        <Highlight>Fight Club</Highlight> is that you do not talk about fight
        club. The second rule of
        <Highlight>Fight club</Highlight> is that you DO NOT TALK about fight
        club.
      </p>
    ),
  },
];

export default CardStackDemo;
