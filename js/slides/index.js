import intro from './intro.js';
import w02 from './w02.js';
import w03 from './w03.js';
import w04 from './w04.js';
import w05 from './w05.js';
import w06 from './w06.js';
import w07 from './w07.js';
import arena from './arena.js';

export const CHAPTERS = [
  { id: 'intro', label: 'Start' },
  { id: 'w02', label: 'W02 Basics' },
  { id: 'w03', label: 'W03 Objects' },
  { id: 'w04', label: 'W04 Constructors' },
  { id: 'w05', label: 'W05 Inheritance' },
  { id: 'w06', label: 'W06 Interfaces' },
  { id: 'w07', label: 'W07 Exceptions' },
  { id: 'arena', label: 'Exam Arena' },
];

export const SLIDES = [...intro, ...w02, ...w03, ...w04, ...w05, ...w06, ...w07, ...arena];
