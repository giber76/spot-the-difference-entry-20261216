// scenes.js — the four postcards and every planted difference, as data.
// Coordinates live in the 560x420 panel space the painters draw in; `r` is
// how forgiving a click near the change may be, `note` is the find message.
import { paintObservatory } from './paint-observatory.js';
import { paintDesert } from './paint-desert.js';
import { paintReef } from './paint-reef.js';
import { paintAlpine } from './paint-alpine.js';

export const SCENES = [
  {
    id: 'observatory',
    title: 'The Aurora Observatory',
    place: 'A snowy ridge, sometime after midnight',
    paint: paintObservatory,
    seconds: 150,
    diffs: [
      { x: 486, y: 64, r: 38, note: 'The moon filled itself in.' },
      { x: 148, y: 70, r: 46, note: 'A comet slipped away.' },
      { x: 70, y: 242, r: 32, note: 'The owl left its pine.' },
      { x: 323, y: 305, r: 28, note: 'One window went dark.' },
      { x: 322, y: 230, r: 46, note: 'The dome shutter closed.' },
      { x: 168, y: 288, r: 28, note: 'Her hat changed colour.' },
      { x: 462, y: 335, r: 42, note: 'The signpost renamed the night.' },
    ],
  },
  {
    id: 'desert',
    title: 'Caravan at Sunset',
    place: 'An oasis camp between two dunes',
    paint: paintDesert,
    seconds: 180,
    diffs: [
      { x: 118, y: 196, r: 52, note: 'The sun grew stripes.' },
      { x: 458, y: 88, r: 50, note: 'The vultures circled off.' },
      { x: 166, y: 249, r: 32, note: 'A pennant appeared.' },
      { x: 435, y: 315, r: 40, note: 'The saddle blanket changed.' },
      { x: 156, y: 388, r: 32, note: 'A water jar is missing.' },
      { x: 62, y: 236, r: 30, note: 'The cactus flower vanished.' },
      { x: 259, y: 407, r: 38, note: 'The rug stripe changed.' },
      { x: 252, y: 324, r: 32, note: 'The middle lantern went out.' },
      { x: 318, y: 369, r: 42, note: 'The banner changed its word.' },
    ],
  },
  {
    id: 'reef',
    title: 'The Sunken Library',
    place: 'Reading room, forty fathoms down',
    paint: paintReef,
    seconds: 210,
    diffs: [
      { x: 280, y: 147, r: 44, note: 'The library renamed itself.' },
      { x: 278, y: 206, r: 36, note: 'One book spine changed.' },
      { x: 496, y: 338, r: 48, note: 'The coral turned violet.' },
      { x: 120, y: 95, r: 50, note: 'The turtle swam away.' },
      { x: 452, y: 150, r: 38, note: 'The big fish lost its stripe.' },
      { x: 128, y: 55, r: 36, note: 'A jellyfish drifted off.' },
      { x: 266, y: 356, r: 30, note: 'The helmet lamp went out.' },
      { x: 366, y: 362, r: 44, note: 'The treasure chest shut.' },
      { x: 452, y: 386, r: 34, note: 'The pearl is gone.' },
      { x: 150, y: 398, r: 30, note: 'A starfish vanished.' },
      { x: 428, y: 236, r: 54, note: 'Bubbles rose from nowhere.' },
    ],
  },
  {
    id: 'alpine',
    title: 'Bakery Under the Gondolas',
    place: 'A chalet village at first light',
    paint: paintAlpine,
    seconds: 240,
    diffs: [
      { x: 96, y: 78, r: 44, note: 'A cloud bit the sun.' },
      { x: 150, y: 170, r: 44, note: 'The near gondola changed colour.' },
      { x: 428, y: 208, r: 44, note: 'The waving passenger vanished.' },
      { x: 360, y: 145, r: 42, note: 'The chimney smoke stopped.' },
      { x: 250, y: 266, r: 22, note: 'Two icicles melted.' },
      { x: 292, y: 280, r: 34, note: 'The bakery sign changed.' },
      { x: 340, y: 324, r: 32, note: 'The window wreath is gone.' },
      { x: 228, y: 326, r: 32, note: 'The left window went dark.' },
      { x: 428, y: 320, r: 28, note: 'The top firewood log is missing.' },
      { x: 122, y: 310, r: 28, note: 'Carrot nose, meet twig.' },
      { x: 475, y: 380, r: 50, note: 'The sled and its cat slid off.' },
      { x: 171, y: 316, r: 32, note: 'The path lamp went out.' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
