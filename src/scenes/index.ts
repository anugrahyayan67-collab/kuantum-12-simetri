import type React from 'react';
import {Axioms} from './Axioms';
import {C3v} from './C3v';
import {C3vTable} from './C3vTable';
import {C60} from './C60';
import {Carvone} from './Carvone';
import {CharTable} from './CharTable';
import {Character} from './Character';
import {Chiral} from './Chiral';
import {Classes} from './Classes';
import {Count} from './Count';
import {Dipole} from './Dipole';
import {Electronic} from './Electronic';
import {Exclusion} from './Exclusion';
import {FlowDemo} from './FlowDemo';
import {Flowchart} from './Flowchart';
import {Gallery} from './Gallery';
import {Gamma3N} from './Gamma3N';
import {Geometry3D} from './Geometry3D';
import {Group} from './Group';
import {Hook} from './Hook';
import {Improper} from './Improper';
import {Infrared} from './Infrared';
import {Inversion} from './Inversion';
import {Matrix} from './Matrix';
import {Mirror} from './Mirror';
import {MoBlocks} from './MoBlocks';
import {Modes} from './Modes';
import {Mulliken} from './Mulliken';
import {MultTable} from './MultTable';
import {NH3CH4} from './NH3CH4';
import {Operation} from './Operation';
import {Optical} from './Optical';
import {Outro} from './Outro';
import {Overlap} from './Overlap';
import {Polar} from './Polar';
import {Powers} from './Powers';
import {Product} from './Product';
import {Recap} from './Recap';
import {Reduce} from './Reduce';
import {Reduce2} from './Reduce2';
import {Reducible} from './Reducible';
import {Rep} from './Rep';
import {Roadmap} from './Roadmap';
import {Rotation} from './Rotation';
import {Rules} from './Rules';
import {Salc} from './Salc';
import {SalcNH3} from './SalcNH3';
import {Title} from './Title';
import {WaterMO} from './WaterMO';
import {Why} from './Why';

// Pemetaan id scene di naskah → komponen visual.
export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  title: Title,
  roadmap: Roadmap,
  why: Why,
  element: Operation,
  rotation: Rotation,
  mirror: Mirror,
  inversion: Inversion,
  improper: Improper,
  powers: Powers,
  matrix: Matrix,
  count: Count,
  pointgroup: Group,
  families: Gallery,
  flowchart: Flowchart,
  flowdemo: FlowDemo,
  geometry3d: Geometry3D,
  dipole: Dipole,
  polar: Polar,
  axioms: Axioms,
  multtable: MultTable,
  c3v: C3v,
  classes: Classes,
  rep: Rep,
  reducible: Reducible,
  character: Character,
  table: CharTable,
  mulliken: Mulliken,
  c3vtable: C3vTable,
  rules: Rules,
  reduce: Reduce,
  reduce2: Reduce2,
  product: Product,
  vanish: Overlap,
  salc: Salc,
  salcnh3: SalcNH3,
  mo: MoBlocks,
  water: WaterMO,
  nh3ch4: NH3CH4,
  modes: Modes,
  gamma3n: Gamma3N,
  irraman: Infrared,
  exclusion: Exclusion,
  c60: C60,
  electronic: Electronic,
  chiral: Chiral,
  carvone: Carvone,
  optical: Optical,
  recap: Recap,
  outro: Outro,
};
