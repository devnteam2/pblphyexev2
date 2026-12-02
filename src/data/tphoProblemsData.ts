// src/data/tphoProblemsData.ts
import { POSNProblem } from '@/types/problem';
import { TPHO_PROBLEMS_PART1 } from './tphoProblemsPart1';
import { TPHO_PROBLEMS_PART2 } from './tphoProblemsPart2';

export const TPHO_PROBLEMS: POSNProblem[] = [
  ...TPHO_PROBLEMS_PART1,
  ...TPHO_PROBLEMS_PART2,
];
