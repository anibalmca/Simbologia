export type AppModule = 'catalog' | 'schematics' | 'editor';

export type CatalogSectionId =
  | 'protecciones'
  | 'maniobra'
  | 'mando'
  | 'maquinas';

export interface CatalogComponentItem {
  id: string;
  sectionId: CatalogSectionId;
  name: string;
  shortCode: string;
  iecRef: string;
  terminals: string;
  whatIsIt: string;
  panelPurpose: string;
  technicalNotes: string;
}

export interface CatalogSection {
  id: CatalogSectionId;
  number: string;
  title: string;
  subtitle: string;
}

export type EditorComponentType =
  | 'power-3p'
  | 'power-l'
  | 'power-n'
  | 'power-pe'
  | 'itm-3p'
  | 'itm-1p'
  | 'thermal-relay'
  | 'contactor-poles'
  | 'aux-na'
  | 'aux-nc'
  | 'coil'
  | 'push-na'
  | 'push-nc'
  | 'pilot-lamp'
  | 'motor-3p';

export interface TerminalOffset {
  id: string;
  label: string;
  dx: number;
  dy: number;
}

export interface EditorComponent {
  id: string;
  type: EditorComponentType;
  tag: string;
  x: number;
  y: number;
  rotation: 0 | 90 | 180 | 270;
  color?: 'green' | 'red' | 'amber';
}

export type WireKind = 'power' | 'control';

export interface EditorWire {
  id: string;
  fromCompId: string;
  fromTermId: string;
  toCompId: string;
  toTermId: string;
  kind: WireKind;
  bendOffset?: number;
}

export interface SavedSchematicSlot {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  standard: string;
  isAvailableSlot: boolean;
  components?: EditorComponent[];
  wires?: EditorWire[];
}

export interface SimulationResult {
  energizedCoils: Set<string>;
  energizedWires: Set<string>;
  wirePotentials: Map<string, string>;
  energizedLamps: Set<string>;
  motorStates: Map<string, 'stopped' | 'cw' | 'ccw'>;
  trippedThermals: Set<string>;
  closedBreakers: Set<string>;
  pressedButtons: Set<string>;
}
