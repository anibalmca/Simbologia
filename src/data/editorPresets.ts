import { EditorComponent, EditorComponentType, EditorWire } from '../types/electrical';

export interface PaletteItemDef {
  type: EditorComponentType;
  label: string;
  defaultTag: string;
  group: 'alimentacion' | 'proteccion' | 'maniobra' | 'mando' | 'actuador';
}

export const EDITOR_PALETTE: PaletteItemDef[] = [
  { type: 'power-3p', label: 'L1 / L2 / L3', defaultTag: '3~', group: 'alimentacion' },
  { type: 'power-l', label: 'Fase Mando (L)', defaultTag: 'L', group: 'alimentacion' },
  { type: 'power-n', label: 'Neutro (N)', defaultTag: 'N', group: 'alimentacion' },
  { type: 'itm-3p', label: 'ITM 3P (Q)', defaultTag: 'Q1', group: 'proteccion' },
  { type: 'itm-1p', label: 'ITM 1P (Q)', defaultTag: 'Q2', group: 'proteccion' },
  { type: 'thermal-relay', label: 'Relé Térmico', defaultTag: 'F2', group: 'proteccion' },
  { type: 'contactor-poles', label: 'Contactor Fuerza', defaultTag: 'KM1', group: 'maniobra' },
  { type: 'aux-na', label: 'Contacto Aux NA', defaultTag: 'KM1', group: 'maniobra' },
  { type: 'aux-nc', label: 'Contacto Aux NC', defaultTag: 'KM2', group: 'maniobra' },
  { type: 'coil', label: 'Bobina (A1-A2)', defaultTag: 'KM1', group: 'maniobra' },
  { type: 'push-na', label: 'Pulsador NA', defaultTag: 'S1', group: 'mando' },
  { type: 'push-nc', label: 'Pulsador NC', defaultTag: 'S0', group: 'mando' },
  { type: 'pilot-lamp', label: 'Piloto Luminoso', defaultTag: 'H1', group: 'mando' },
  { type: 'motor-3p', label: 'Motor 3~ (M)', defaultTag: 'M1', group: 'actuador' },
];

export const PRESET_DIRECT_START: {
  name: string;
  components: EditorComponent[];
  wires: EditorWire[];
} = {
  name: 'Arranque Directo (Fuerza y Mando)',
  components: [
    // Fuerza (left side)
    { id: 'c-p3', type: 'power-3p', tag: '3~', x: 160, y: 60, rotation: 0 },
    { id: 'c-q1', type: 'itm-3p', tag: 'Q1', x: 160, y: 160, rotation: 0 },
    { id: 'c-km1p', type: 'contactor-poles', tag: 'KM1', x: 160, y: 280, rotation: 0 },
    { id: 'c-f2', type: 'thermal-relay', tag: 'F2', x: 160, y: 400, rotation: 0 },
    { id: 'c-m1', type: 'motor-3p', tag: 'M1', x: 160, y: 520, rotation: 0 },

    // Mando (right side)
    { id: 'c-pl', type: 'power-l', tag: 'L', x: 480, y: 60, rotation: 0 },
    { id: 'c-q2', type: 'itm-1p', tag: 'Q2', x: 480, y: 140, rotation: 0 },
    { id: 'c-f2nc', type: 'aux-nc', tag: 'F2', x: 480, y: 230, rotation: 0 },
    { id: 'c-s0', type: 'push-nc', tag: 'S0', x: 480, y: 320, rotation: 0 },
    { id: 'c-s1', type: 'push-na', tag: 'S1', x: 480, y: 420, rotation: 0 },
    { id: 'c-km1aux', type: 'aux-na', tag: 'KM1', x: 580, y: 420, rotation: 0 },
    { id: 'c-km1coil', type: 'coil', tag: 'KM1', x: 480, y: 530, rotation: 0 },
    { id: 'c-h1', type: 'pilot-lamp', tag: 'H1', x: 680, y: 530, rotation: 0, color: 'green' },
    { id: 'c-f2na', type: 'aux-na', tag: 'F2', x: 780, y: 230, rotation: 0 },
    { id: 'c-h2', type: 'pilot-lamp', tag: 'H2', x: 780, y: 530, rotation: 0, color: 'amber' },
    { id: 'c-pn', type: 'power-n', tag: 'N', x: 580, y: 620, rotation: 0 },
  ],
  wires: [
    // Fuerza L1, L2, L3
    { id: 'w1', fromCompId: 'c-p3', fromTermId: 'L1', toCompId: 'c-q1', toTermId: '1', kind: 'power' },
    { id: 'w2', fromCompId: 'c-p3', fromTermId: 'L2', toCompId: 'c-q1', toTermId: '3', kind: 'power' },
    { id: 'w3', fromCompId: 'c-p3', fromTermId: 'L3', toCompId: 'c-q1', toTermId: '5', kind: 'power' },
    { id: 'w4', fromCompId: 'c-q1', fromTermId: '2', toCompId: 'c-km1p', toTermId: '1', kind: 'power' },
    { id: 'w5', fromCompId: 'c-q1', fromTermId: '4', toCompId: 'c-km1p', toTermId: '3', kind: 'power' },
    { id: 'w6', fromCompId: 'c-q1', fromTermId: '6', toCompId: 'c-km1p', toTermId: '5', kind: 'power' },
    { id: 'w7', fromCompId: 'c-km1p', fromTermId: '2', toCompId: 'c-f2', toTermId: '1', kind: 'power' },
    { id: 'w8', fromCompId: 'c-km1p', fromTermId: '4', toCompId: 'c-f2', toTermId: '3', kind: 'power' },
    { id: 'w9', fromCompId: 'c-km1p', fromTermId: '6', toCompId: 'c-f2', toTermId: '5', kind: 'power' },
    { id: 'w10', fromCompId: 'c-f2', fromTermId: '2', toCompId: 'c-m1', toTermId: 'U1', kind: 'power' },
    { id: 'w11', fromCompId: 'c-f2', fromTermId: '4', toCompId: 'c-m1', toTermId: 'V1', kind: 'power' },
    { id: 'w12', fromCompId: 'c-f2', fromTermId: '6', toCompId: 'c-m1', toTermId: 'W1', kind: 'power' },

    // Mando
    { id: 'wm1', fromCompId: 'c-pl', fromTermId: 'L', toCompId: 'c-q2', toTermId: '1', kind: 'control' },
    { id: 'wm2', fromCompId: 'c-q2', fromTermId: '2', toCompId: 'c-f2nc', toTermId: '21', kind: 'control' },
    { id: 'wm3', fromCompId: 'c-q2', fromTermId: '2', toCompId: 'c-f2na', toTermId: '13', kind: 'control' },
    { id: 'wm4', fromCompId: 'c-f2nc', fromTermId: '22', toCompId: 'c-s0', toTermId: '1', kind: 'control' },
    { id: 'wm5', fromCompId: 'c-s0', fromTermId: '2', toCompId: 'c-s1', toTermId: '3', kind: 'control' },
    { id: 'wm6', fromCompId: 'c-s0', fromTermId: '2', toCompId: 'c-km1aux', toTermId: '13', kind: 'control' },
    { id: 'wm7', fromCompId: 'c-s1', fromTermId: '4', toCompId: 'c-km1coil', toTermId: 'A1', kind: 'control' },
    { id: 'wm8', fromCompId: 'c-km1aux', fromTermId: '14', toCompId: 'c-km1coil', toTermId: 'A1', kind: 'control' },
    { id: 'wm9', fromCompId: 'c-km1coil', fromTermId: 'A1', toCompId: 'c-h1', toTermId: 'X1', kind: 'control' },
    { id: 'wm10', fromCompId: 'c-f2na', fromTermId: '14', toCompId: 'c-h2', toTermId: 'X1', kind: 'control' },
    { id: 'wm11', fromCompId: 'c-km1coil', fromTermId: 'A2', toCompId: 'c-pn', toTermId: 'N', kind: 'control' },
    { id: 'wm12', fromCompId: 'c-h1', fromTermId: 'X2', toCompId: 'c-pn', toTermId: 'N', kind: 'control' },
    { id: 'wm13', fromCompId: 'c-h2', fromTermId: 'X2', toCompId: 'c-pn', toTermId: 'N', kind: 'control' },
  ],
};

export const PRESET_REVERSING: {
  name: string;
  components: EditorComponent[];
  wires: EditorWire[];
} = {
  name: 'Inversión de Giro (KM1 Horario / KM2 Antihorario)',
  components: [
    // Fuerza
    { id: 'r-p3', type: 'power-3p', tag: '3~', x: 160, y: 60, rotation: 0 },
    { id: 'r-q1', type: 'itm-3p', tag: 'Q1', x: 160, y: 160, rotation: 0 },
    { id: 'r-km1p', type: 'contactor-poles', tag: 'KM1', x: 120, y: 280, rotation: 0 },
    { id: 'r-km2p', type: 'contactor-poles', tag: 'KM2', x: 240, y: 280, rotation: 0 },
    { id: 'r-f2', type: 'thermal-relay', tag: 'F2', x: 160, y: 400, rotation: 0 },
    { id: 'r-m1', type: 'motor-3p', tag: 'M1', x: 160, y: 520, rotation: 0 },

    // Mando
    { id: 'r-pl', type: 'power-l', tag: 'L', x: 460, y: 60, rotation: 0 },
    { id: 'r-q2', type: 'itm-1p', tag: 'Q2', x: 460, y: 130, rotation: 0 },
    { id: 'r-f2nc', type: 'aux-nc', tag: 'F2', x: 460, y: 210, rotation: 0 },
    { id: 'r-s0', type: 'push-nc', tag: 'S0', x: 460, y: 290, rotation: 0 },

    // Rama KM1 (Derecha / Horario)
    { id: 'r-s1', type: 'push-na', tag: 'S1', x: 440, y: 380, rotation: 0 },
    { id: 'r-km1a', type: 'aux-na', tag: 'KM1', x: 520, y: 380, rotation: 0 },
    { id: 'r-km2lock', type: 'aux-nc', tag: 'KM2', x: 440, y: 460, rotation: 0 },
    { id: 'r-km1c', type: 'coil', tag: 'KM1', x: 440, y: 550, rotation: 0 },
    { id: 'r-h1', type: 'pilot-lamp', tag: 'H1', x: 520, y: 550, rotation: 0, color: 'green' },

    // Rama KM2 (Izquierda / Antihorario)
    { id: 'r-s2', type: 'push-na', tag: 'S2', x: 640, y: 380, rotation: 0 },
    { id: 'r-km2a', type: 'aux-na', tag: 'KM2', x: 720, y: 380, rotation: 0 },
    { id: 'r-km1lock', type: 'aux-nc', tag: 'KM1', x: 640, y: 460, rotation: 0 },
    { id: 'r-km2c', type: 'coil', tag: 'KM2', x: 640, y: 550, rotation: 0 },
    { id: 'r-h2', type: 'pilot-lamp', tag: 'H2', x: 720, y: 550, rotation: 0, color: 'amber' },

    { id: 'r-pn', type: 'power-n', tag: 'N', x: 580, y: 630, rotation: 0 },
  ],
  wires: [
    // Fuerza Q1 -> KM1
    { id: 'rw1', fromCompId: 'r-p3', fromTermId: 'L1', toCompId: 'r-q1', toTermId: '1', kind: 'power' },
    { id: 'rw2', fromCompId: 'r-p3', fromTermId: 'L2', toCompId: 'r-q1', toTermId: '3', kind: 'power' },
    { id: 'rw3', fromCompId: 'r-p3', fromTermId: 'L3', toCompId: 'r-q1', toTermId: '5', kind: 'power' },

    { id: 'rw4', fromCompId: 'r-q1', fromTermId: '2', toCompId: 'r-km1p', toTermId: '1', kind: 'power' },
    { id: 'rw5', fromCompId: 'r-q1', fromTermId: '4', toCompId: 'r-km1p', toTermId: '3', kind: 'power' },
    { id: 'rw6', fromCompId: 'r-q1', fromTermId: '6', toCompId: 'r-km1p', toTermId: '5', kind: 'power' },

    // Fuerza Q1 -> KM2 (entrada L1, L2, L3)
    { id: 'rw7', fromCompId: 'r-q1', fromTermId: '2', toCompId: 'r-km2p', toTermId: '1', kind: 'power' },
    { id: 'rw8', fromCompId: 'r-q1', fromTermId: '4', toCompId: 'r-km2p', toTermId: '3', kind: 'power' },
    { id: 'rw9', fromCompId: 'r-q1', fromTermId: '6', toCompId: 'r-km2p', toTermId: '5', kind: 'power' },

    // Salida KM1 -> F2 (L1->U1, L2->V1, L3->W1)
    { id: 'rw10', fromCompId: 'r-km1p', fromTermId: '2', toCompId: 'r-f2', toTermId: '1', kind: 'power' },
    { id: 'rw11', fromCompId: 'r-km1p', fromTermId: '4', toCompId: 'r-f2', toTermId: '3', kind: 'power' },
    { id: 'rw12', fromCompId: 'r-km1p', fromTermId: '6', toCompId: 'r-f2', toTermId: '5', kind: 'power' },

    // Salida KM2 -> F2 (INVERSIÓN L1 <-> L3!)
    { id: 'rw13', fromCompId: 'r-km2p', fromTermId: '2', toCompId: 'r-f2', toTermId: '5', kind: 'power' },
    { id: 'rw14', fromCompId: 'r-km2p', fromTermId: '4', toCompId: 'r-f2', toTermId: '3', kind: 'power' },
    { id: 'rw15', fromCompId: 'r-km2p', fromTermId: '6', toCompId: 'r-f2', toTermId: '1', kind: 'power' },

    // F2 -> Motor
    { id: 'rw16', fromCompId: 'r-f2', fromTermId: '2', toCompId: 'r-m1', toTermId: 'U1', kind: 'power' },
    { id: 'rw17', fromCompId: 'r-f2', fromTermId: '4', toCompId: 'r-m1', toTermId: 'V1', kind: 'power' },
    { id: 'rw18', fromCompId: 'r-f2', fromTermId: '6', toCompId: 'r-m1', toTermId: 'W1', kind: 'power' },

    // Mando común
    { id: 'rm1', fromCompId: 'r-pl', fromTermId: 'L', toCompId: 'r-q2', toTermId: '1', kind: 'control' },
    { id: 'rm2', fromCompId: 'r-q2', fromTermId: '2', toCompId: 'r-f2nc', toTermId: '21', kind: 'control' },
    { id: 'rm3', fromCompId: 'r-f2nc', fromTermId: '22', toCompId: 'r-s0', toTermId: '1', kind: 'control' },

    // Rama KM1
    { id: 'rm4', fromCompId: 'r-s0', fromTermId: '2', toCompId: 'r-s1', toTermId: '3', kind: 'control' },
    { id: 'rm5', fromCompId: 'r-s0', fromTermId: '2', toCompId: 'r-km1a', toTermId: '13', kind: 'control' },
    { id: 'rm6', fromCompId: 'r-s1', fromTermId: '4', toCompId: 'r-km2lock', toTermId: '21', kind: 'control' },
    { id: 'rm7', fromCompId: 'r-km1a', fromTermId: '14', toCompId: 'r-km2lock', toTermId: '21', kind: 'control' },
    { id: 'rm8', fromCompId: 'r-km2lock', fromTermId: '22', toCompId: 'r-km1c', toTermId: 'A1', kind: 'control' },
    { id: 'rm9', fromCompId: 'r-km1c', fromTermId: 'A1', toCompId: 'r-h1', toTermId: 'X1', kind: 'control' },

    // Rama KM2
    { id: 'rm10', fromCompId: 'r-s0', fromTermId: '2', toCompId: 'r-s2', toTermId: '3', kind: 'control' },
    { id: 'rm11', fromCompId: 'r-s0', fromTermId: '2', toCompId: 'r-km2a', toTermId: '13', kind: 'control' },
    { id: 'rm12', fromCompId: 'r-s2', fromTermId: '4', toCompId: 'r-km1lock', toTermId: '21', kind: 'control' },
    { id: 'rm13', fromCompId: 'r-km2a', fromTermId: '14', toCompId: 'r-km1lock', toTermId: '21', kind: 'control' },
    { id: 'rm14', fromCompId: 'r-km1lock', fromTermId: '22', toCompId: 'r-km2c', toTermId: 'A1', kind: 'control' },
    { id: 'rm15', fromCompId: 'r-km2c', fromTermId: 'A1', toCompId: 'r-h2', toTermId: 'X1', kind: 'control' },

    // Neutro común
    { id: 'rm16', fromCompId: 'r-km1c', fromTermId: 'A2', toCompId: 'r-pn', toTermId: 'N', kind: 'control' },
    { id: 'rm17', fromCompId: 'r-h1', fromTermId: 'X2', toCompId: 'r-pn', toTermId: 'N', kind: 'control' },
    { id: 'rm18', fromCompId: 'r-km2c', fromTermId: 'A2', toCompId: 'r-pn', toTermId: 'N', kind: 'control' },
    { id: 'rm19', fromCompId: 'r-h2', fromTermId: 'X2', toCompId: 'r-pn', toTermId: 'N', kind: 'control' },
  ],
};
