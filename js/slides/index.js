import intro from './intro.js';
import w02 from './w02.js';
import w03 from './w03.js';
import w04 from './w04.js';
import w05 from './w05.js';
import w06 from './w06.js';
import w07 from './w07.js';
import arena from './arena.js';

export const CHAPTERS = [
  { id: 'intro', tag: 'Start', title: 'The OOP Atlas' },
  { id: 'w02', tag: 'W02', title: 'Programming concepts' },
  { id: 'w03', tag: 'W03', title: 'Classes and objects' },
  { id: 'w04', tag: 'W04', title: 'Constructors and static' },
  { id: 'w05', tag: 'W05', title: 'Inheritance' },
  { id: 'w06', tag: 'W06', title: 'Packages and interfaces' },
  { id: 'w07', tag: 'W07', title: 'Exceptions and threads' },
  { id: 'arena', tag: 'Arena', title: 'Mock exam' },
];

export const SLIDES = [...intro, ...w02, ...w03, ...w04, ...w05, ...w06, ...w07, ...arena];
