"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface StepCardProps {
  children: ReactNode;
  className?: string;
}

export default function StepCard({ children, className }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={clsx("w-full max-w-md rounded-2xl bg-white p-8 shadow-md", className)}
    >
      {children}
    </motion.div>
  );
}

