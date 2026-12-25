import type { LocalizedText } from './text';

interface Group {
  name: LocalizedText;
  description: LocalizedText;
}

export const groups: Group[] = [
  {
    name: { en: 'Programming', zh: '编程' },
    description: { en: 'Write and tune the code that controls the robot.', zh: '编写控制程序，调试机器人的动作。' },
  },
  {
    name: { en: 'Mechanical', zh: '机械' },
    description: { en: 'Design parts, assemble mechanisms and test them.', zh: '设计零件，组装并测试机械结构。' },
  },
  {
    name: { en: 'Software', zh: '软件' },
    description: { en: 'Build software tools for testing and debugging.', zh: '开发用于测试和调试的软件工具。' },
  },
  {
    name: { en: 'R&D', zh: '研发' },
    description: { en: 'Explore ideas through prototypes and experiments.', zh: '制作原型，用实验验证新的想法。' },
  },
  {
    name: { en: 'Marketing & Media', zh: '市场与媒体' },
    description: { en: 'Document builds, cover matches and promote events.', zh: '记录搭建过程，报道比赛，推广活动。' },
  },
];
