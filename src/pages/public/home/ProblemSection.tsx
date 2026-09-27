import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Inbox, MessageSquare, FileSpreadsheet, Users, UserPlus } from 'lucide-react';
import { FadeIn, HomeSection } from './shared';
import { staggerContainer, staggerItem, useScrollReveal } from './motion';

const PROBLEMS = [
  {
    icon: Search,
    title: 'Searching for prospects',
    desc: 'Hours disappear across directories, tabs and disconnected lists before a single relevant conversation starts.',
    span: 'sm:col-span-2 lg:col-span-4 lg:row-span-2',
  },
  {
    icon: Inbox,
    title: 'Sorting irrelevant opportunities',
    desc: 'Volume arrives faster than judgment. Weak-fit contacts crowd out the work that should move first.',
    span: 'sm:col-span-1 lg:col-span-4',
  },
  {
    icon: MessageSquare,
    title: 'Writing the same messages',
    desc: 'Introductions, follow-ups and status notes are rewritten by hand, day after day.',
    span: 'sm:col-span-1 lg:col-span-4',
  },
  {
    icon: FileSpreadsheet,
    title: 'Spreadsheets as the system of record',
    desc: 'Customer details, follow-ups and proposal status live in files that drift out of date as soon as they are shared.',
    span: 'sm:col-span-2 lg:col-span-5',
  },
  {
    icon: Users,
    title: 'Monitoring the team by guesswork',
    desc: 'Managers cannot see who is overloaded, who is converting, or where work is stalling.',
    span: 'sm:col-span-1 lg:col-span-3',
  },
  {
    icon: UserPlus,
    title: 'Screening applicants by volume',
    desc: 'Hiring adds another pile of unstructured information on top of an already fragmented growth process.',
    span: 'sm:col-span-1 lg:col-span-4',
  },
];

export const ProblemSection: React.FC = () => {
  const { ref, isInView } = useScrollReveal();
  const reduceMotion = useReducedMotion();

  return (
    <HomeSection id="problem" className="py-20 sm:py-28">
      <FadeIn className="max-w-2xl mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">The problem</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Growth gets complicated long before a business gets big.
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Growing businesses often spend too much time searching for prospects, sorting noise, writing repetitive messages, following up, preparing proposals, organizing customer information, updating spreadsheets, monitoring employees and screening applicants.
        </p>
      </FadeIn>

      <motion.div
        ref={ref}
        variants={reduceMotion ? undefined : staggerContainer}
        initial={reduceMotion ? false : 'hidden'}
        animate={isInView || reduceMotion ? 'show' : 'hidden'}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-fr"
      >
        {PROBLEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              variants={reduceMotion ? undefined : staggerItem}
              className={`rounded-2xl border border-[#27272F] bg-[#141417] p-5 sm:p-6 hover:border-[rgba(143,124,255,0.35)] transition-colors ${item.span}`}
            >
              <Icon className="h-4 w-4 text-[#8F7CFF] mb-4" />
              <h3 className="text-sm font-semibold text-[#F7F7F9]">{item.title}</h3>
              <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </HomeSection>
  );
};
