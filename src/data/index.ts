import type { PortfolioDataset } from '@/types/portfolio';
import { PROFILE } from './profile';
import { DOORWAYS, GUIDED_TOUR_ROOMS, ROOM_ORDER, ROOMS } from './rooms';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from './education';
import { EXPERIENCES } from './experience';
import { PROJECTS } from './projects';
import {
  PIPELINE_STAGES,
  SKILL_DOMAINS,
} from './skills';
import {
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
} from './constellation';

export {
  PROFILE,
  ROOMS,
  ROOM_ORDER,
  GUIDED_TOUR_ROOMS,
  DOORWAYS,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  EXPERIENCES,
  PROJECTS,
  SKILL_DOMAINS,
  PIPELINE_STAGES,
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_NODES,
  CONSTELLATION_EDGES,
};

export const PORTFOLIO_DATASET: PortfolioDataset = {
  profile: PROFILE,
  rooms: ROOMS,
  doorways: DOORWAYS,
  education: EDUCATION,
  certifications: CERTIFICATIONS,
  achievements: ACHIEVEMENTS,
  experiences: EXPERIENCES,
  projects: PROJECTS,
  skillDomains: SKILL_DOMAINS,
  pipelineStages: PIPELINE_STAGES,
  constellationCategories: CONSTELLATION_CATEGORIES,
  constellationNodes: CONSTELLATION_NODES,
  constellationEdges: CONSTELLATION_EDGES,
};
