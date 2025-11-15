'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        'relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-dark w-full rounded-md z-0',
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0">
        <motion.div
          initial={{ opacity: 0.5, width: '15rem' }}
          whileInView={{ opacity: 1, width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto right-1/2 h-32 sm:h-40 md:h-56 overflow-visible w-full sm:w-[20rem] md:w-[30rem] text-white"
          style={{
            background: 'conic-gradient(from 70deg at center top, rgb(0, 255, 136), transparent, transparent)',
          }}
        >
          <div className="absolute w-[100%] left-0 bg-dark h-20 sm:h-28 md:h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-20 sm:w-28 md:w-40 h-[100%] left-0 bg-dark bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: '15rem' }}
          whileInView={{ opacity: 1, width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto left-1/2 h-32 sm:h-40 md:h-56 w-full sm:w-[20rem] md:w-[30rem] text-white"
          style={{
            background: 'conic-gradient(from 290deg at center top, transparent, transparent, rgb(0, 255, 136))',
          }}
        >
          <div className="absolute w-20 sm:w-28 md:w-40 h-[100%] right-0 bg-dark bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-dark h-20 sm:h-28 md:h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-24 sm:h-32 md:h-48 w-full translate-y-6 sm:translate-y-8 md:translate-y-12 scale-x-150 bg-dark blur-2xl"></div>
        <div className="absolute top-1/2 z-50 h-24 sm:h-32 md:h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        <div className="absolute inset-auto z-50 h-24 sm:h-28 md:h-36 w-[18rem] sm:w-[24rem] md:w-[28rem] -translate-y-1/2 rounded-full bg-accent opacity-50 blur-3xl"></div>
        <motion.div
          initial={{ width: '8rem' }}
          whileInView={{ width: '16rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto z-30 h-24 sm:h-28 md:h-36 w-32 sm:w-48 md:w-64 -translate-y-[3rem] sm:-translate-y-[4rem] md:-translate-y-[6rem] rounded-full bg-accent blur-2xl"
        ></motion.div>
        <motion.div
          initial={{ width: '15rem' }}
          whileInView={{ width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto z-50 h-0.5 w-[18rem] sm:w-[24rem] md:w-[30rem] -translate-y-[3.5rem] sm:-translate-y-[5rem] md:-translate-y-[7rem] bg-accent"
        ></motion.div>

        <div className="absolute inset-auto z-40 h-24 sm:h-32 md:h-44 w-full -translate-y-[6rem] sm:-translate-y-[8rem] md:-translate-y-[12.5rem] bg-dark"></div>
      </div>

      <div className="relative z-50 flex -translate-y-40 sm:-translate-y-60 md:-translate-y-80 flex-col items-center px-4 sm:px-5">
        {children}
      </div>
    </div>
  );
};

export const LampDemo = () => {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: 'easeInOut',
        }}
        className="mt-8 bg-gradient-to-br from-white to-white/60 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps <br /> the right way
      </motion.h1>
    </LampContainer>
  );
};

