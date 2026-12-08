import { CHAPTER_INFO, EVENTS } from './events.js';
import {
  AWARDS_AND_RANKINGS,
  PARTICIPATION_RECORDS,
  STUDENT_ACHIEVEMENTS,
  hasVerifiedAchievements,
} from './achievements.js';
import { CHAPTER_DOMAINS } from './team.js';

/**
 * Computes verified chapter highlights strictly from centralized data.
 * Never invents arbitrary participant or achievement counts.
 */
export const getChapterHighlights = () => {
  const workshopSeriesCount = EVENTS.filter((event) => event.isContinuousSeries).length;
  const workshopSeriesEvent = EVENTS.find((event) => event.isContinuousSeries);

  const baseHighlights = [
    {
      id: 'established',
      value: CHAPTER_INFO.establishedLabel,
      label: 'Chapter Established',
      detail: 'Official launch at Shivalik College of Engineering',
    },
    {
      id: 'milestones',
      value: `${EVENTS.length} Major Events`,
      label: 'Official Milestones',
      detail: 'Hackathons, workshop series, festival & conference',
    },
    {
      id: 'workshop-series',
      value: workshopSeriesEvent
        ? `${workshopSeriesEvent.durationMonths}-Month Series`
        : `${workshopSeriesCount} Series`,
      label: 'AI & Data Analytics',
      detail: workshopSeriesEvent ? workshopSeriesEvent.periodLabel : 'Dedicated Learning Track',
    },
    {
      id: 'domains',
      value: `${CHAPTER_DOMAINS.length} Core Domains`,
      label: 'Chapter Focus Areas',
      detail: 'Technical, Research, Design, Content & Innovation',
    },
  ];

  if (hasVerifiedAchievements()) {
    baseHighlights.push({
      id: 'achievements',
      value: `${STUDENT_ACHIEVEMENTS.length} Records`,
      label: 'Student Achievements',
      detail: `${AWARDS_AND_RANKINGS.length} rankings & ${PARTICIPATION_RECORDS.length} technical exposure records`,
    });
  }

  return baseHighlights;
};
