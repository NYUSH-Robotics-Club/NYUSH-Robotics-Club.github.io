import type { EventTeam, PhotoId, ResultId } from './events';
import type { LocalizedText } from './text';

export type TeamId = Exclude<EventTeam, 'club'>;

interface Team<T extends TeamId> {
  name: string;
  squad?: LocalizedText;
  path: string;
  logo: string;
  intro: LocalizedText;
  photoId: PhotoId<T>;
  showCoverInTimeline?: boolean;
  resultId: ResultId<T>;
  sources?: { label: LocalizedText; href: string }[];
}

export const teams: { [T in TeamId]: Team<T> } = {
  robomaster: {
    name: 'RoboMaster',
    squad: { en: 'United Force', zh: '联合力量' },
    path: '/robomaster-team',
    logo: '/images/brand/rm_alpha.webp',
    intro: {
      en: 'We build infantry, hero and sentry robots for 3v3 matches in the RoboMaster University League.',
      zh: '我们为大疆机甲大师高校联盟赛打造步兵、英雄与哨兵机器人，参加 3V3 对抗赛。',
    },
    photoId: 'rmul-2026-jiangsu',
    showCoverInTimeline: true,
    resultId: 'rmul-2026-jiangsu',
    sources: [
      {
        label: { en: '2026 University League award list', zh: '2026 高校联盟赛获奖名单' },
        href: 'https://www.robomaster.com/zh-CN/resource/pages/announcement/1913',
      },
      {
        label: { en: '2026 individual robot awards', zh: '2026 机器人竞技奖获奖名单' },
        href: 'https://www.robomaster.com/zh-CN/resource/pages/announcement/1916',
      },
      {
        label: { en: '2026 University League entry list', zh: '2026 高校联盟赛参赛名单' },
        href: 'https://www.robomaster.com/zh-CN/resource/pages/announcement/1904',
      },
    ],
  },
  vexu: {
    name: 'VEX U',
    path: '/vex-u-team',
    logo: '/images/brand/vex-u.svg',
    intro: {
      en: 'We design, build and drive 15-inch robots in the university division of the VEX Robotics Competition.',
      zh: '我们自主设计、制造并操控 15 英寸机器人，参加 VEX 机器人竞赛大学组比赛。',
    },
    photoId: 'vex-u-istemn-2026',
    resultId: 'vex-u-istemn-2026',
  },
};
