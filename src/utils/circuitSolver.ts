import {
  EditorComponent,
  EditorComponentType,
  EditorWire,
  SimulationResult,
  TerminalOffset,
} from '../types/electrical';

export function getBaseTerminals(type: EditorComponentType): TerminalOffset[] {
  switch (type) {
    case 'power-3p':
      return [
        { id: 'L1', label: 'L1', dx: -20, dy: 20 },
        { id: 'L2', label: 'L2', dx: 0, dy: 20 },
        { id: 'L3', label: 'L3', dx: 20, dy: 20 },
      ];
    case 'power-l':
      return [{ id: 'L', label: 'L', dx: 0, dy: 20 }];
    case 'power-n':
      return [{ id: 'N', label: 'N', dx: 0, dy: -20 }];
    case 'power-pe':
      return [{ id: 'PE', label: 'PE', dx: 0, dy: -20 }];
    case 'itm-3p':
    case 'contactor-poles':
      return [
        { id: '1', label: '1', dx: -20, dy: -40 },
        { id: '3', label: '3', dx: 0, dy: -40 },
        { id: '5', label: '5', dx: 20, dy: -40 },
        { id: '2', label: '2', dx: -20, dy: 40 },
        { id: '4', label: '4', dx: 0, dy: 40 },
        { id: '6', label: '6', dx: 20, dy: 40 },
      ];
    case 'thermal-relay':
      return [
        { id: '1', label: '1', dx: -20, dy: -40 },
        { id: '3', label: '3', dx: 0, dy: -40 },
        { id: '5', label: '5', dx: 20, dy: -40 },
        { id: '2', label: '2', dx: -20, dy: 40 },
        { id: '4', label: '4', dx: 0, dy: 40 },
        { id: '6', label: '6', dx: 20, dy: 40 },
      ];
    case 'itm-1p':
      return [
        { id: '1', label: '1', dx: 0, dy: -40 },
        { id: '2', label: '2', dx: 0, dy: 40 },
      ];
    case 'aux-na':
      return [
        { id: '13', label: '13', dx: 0, dy: -40 },
        { id: '14', label: '14', dx: 0, dy: 40 },
      ];
    case 'aux-nc':
      return [
        { id: '21', label: '21', dx: 0, dy: -40 },
        { id: '22', label: '22', dx: 0, dy: 40 },
      ];
    case 'coil':
      return [
        { id: 'A1', label: 'A1', dx: 0, dy: -40 },
        { id: 'A2', label: 'A2', dx: 0, dy: 40 },
      ];
    case 'push-na':
      return [
        { id: '3', label: '3', dx: 0, dy: -40 },
        { id: '4', label: '4', dx: 0, dy: 40 },
      ];
    case 'push-nc':
      return [
        { id: '1', label: '1', dx: 0, dy: -40 },
        { id: '2', label: '2', dx: 0, dy: 40 },
      ];
    case 'pilot-lamp':
      return [
        { id: 'X1', label: 'X1', dx: 0, dy: -40 },
        { id: 'X2', label: 'X2', dx: 0, dy: 40 },
      ];
    case 'motor-3p':
      return [
        { id: 'U1', label: 'U1', dx: -20, dy: -40 },
        { id: 'V1', label: 'V1', dx: 0, dy: -40 },
        { id: 'W1', label: 'W1', dx: 20, dy: -40 },
      ];
  }
}

export function getRotatedTerminalPos(
  comp: EditorComponent,
  termId: string
): { x: number; y: number } | null {
  const base = getBaseTerminals(comp.type).find((t) => t.id === termId);
  if (!base) return null;

  let rx = base.dx;
  let ry = base.dy;

  if (comp.rotation === 90) {
    rx = -base.dy;
    ry = base.dx;
  } else if (comp.rotation === 180) {
    rx = -base.dx;
    ry = -base.dy;
  } else if (comp.rotation === 270) {
    rx = base.dy;
    ry = -base.dx;
  }

  return { x: comp.x + rx, y: comp.y + ry };
}

export function getAllComponentTerminals(comp: EditorComponent) {
  return getBaseTerminals(comp.type).map((t) => {
    const pos = getRotatedTerminalPos(comp, t.id)!;
    return { ...t, x: pos.x, y: pos.y };
  });
}

function nodeKey(compId: string, termId: string) {
  return `${compId}::${termId}`;
}

export function solveCircuit(
  components: EditorComponent[],
  wires: EditorWire[],
  prevEnergizedCoils: Set<string>,
  closedBreakers: Set<string>,
  trippedThermals: Set<string>,
  pressedButtons: Set<string>
): SimulationResult {
  let currentCoils = new Set<string>(prevEnergizedCoils);

  let finalNodePotentials = new Map<string, Set<string>>();

  // Iterative fixed-point convergence for relays/latching
  for (let pass = 0; pass < 5; pass++) {
    const adj = new Map<string, string[]>();

    const link = (a: string, b: string) => {
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a)!.push(b);
      adj.get(b)!.push(a);
    };

    // Wires
    for (const w of wires) {
      link(nodeKey(w.fromCompId, w.fromTermId), nodeKey(w.toCompId, w.toTermId));
    }

    // Component internal conduction paths
    for (const comp of components) {
      const tag = comp.tag.trim().toUpperCase();
      switch (comp.type) {
        case 'itm-3p':
          if (closedBreakers.has(comp.id)) {
            link(nodeKey(comp.id, '1'), nodeKey(comp.id, '2'));
            link(nodeKey(comp.id, '3'), nodeKey(comp.id, '4'));
            link(nodeKey(comp.id, '5'), nodeKey(comp.id, '6'));
          }
          break;
        case 'itm-1p':
          if (closedBreakers.has(comp.id)) {
            link(nodeKey(comp.id, '1'), nodeKey(comp.id, '2'));
          }
          break;
        case 'thermal-relay':
          // Main bimetallic power strips conduct continuously
          link(nodeKey(comp.id, '1'), nodeKey(comp.id, '2'));
          link(nodeKey(comp.id, '3'), nodeKey(comp.id, '4'));
          link(nodeKey(comp.id, '5'), nodeKey(comp.id, '6'));
          break;
        case 'contactor-poles':
          if (currentCoils.has(tag)) {
            link(nodeKey(comp.id, '1'), nodeKey(comp.id, '2'));
            link(nodeKey(comp.id, '3'), nodeKey(comp.id, '4'));
            link(nodeKey(comp.id, '5'), nodeKey(comp.id, '6'));
          }
          break;
        case 'aux-na':
          if (currentCoils.has(tag) || trippedThermals.has(tag)) {
            link(nodeKey(comp.id, '13'), nodeKey(comp.id, '14'));
          }
          break;
        case 'aux-nc':
          if (!currentCoils.has(tag) && !trippedThermals.has(tag)) {
            link(nodeKey(comp.id, '21'), nodeKey(comp.id, '22'));
          }
          break;
        case 'push-na':
          if (pressedButtons.has(comp.id)) {
            link(nodeKey(comp.id, '3'), nodeKey(comp.id, '4'));
          }
          break;
        case 'push-nc':
          if (!pressedButtons.has(comp.id)) {
            link(nodeKey(comp.id, '1'), nodeKey(comp.id, '2'));
          }
          break;
        default:
          break;
      }
    }

    // BFS propagation from each power source terminal
    const potentials = new Map<string, Set<string>>();
    const addPotential = (startNode: string, label: string) => {
      const visited = new Set<string>();
      const queue = [startNode];
      visited.add(startNode);
      while (queue.length > 0) {
        const curr = queue.shift()!;
        if (!potentials.has(curr)) potentials.set(curr, new Set());
        potentials.get(curr)!.add(label);
        const neighbors = adj.get(curr) || [];
        for (const nb of neighbors) {
          if (!visited.has(nb)) {
            visited.add(nb);
            queue.push(nb);
          }
        }
      }
    };

    for (const comp of components) {
      if (comp.type === 'power-3p') {
        addPotential(nodeKey(comp.id, 'L1'), 'L1');
        addPotential(nodeKey(comp.id, 'L2'), 'L2');
        addPotential(nodeKey(comp.id, 'L3'), 'L3');
      } else if (comp.type === 'power-l') {
        addPotential(nodeKey(comp.id, 'L'), 'L');
      } else if (comp.type === 'power-n') {
        addPotential(nodeKey(comp.id, 'N'), 'N');
      } else if (comp.type === 'power-pe') {
        addPotential(nodeKey(comp.id, 'PE'), 'PE');
      }
    }

    finalNodePotentials = potentials;

    const isHot = (set?: Set<string>) =>
      Boolean(set && (set.has('L') || set.has('L1') || set.has('L2') || set.has('L3')));
    const isNeutral = (set?: Set<string>) => Boolean(set && set.has('N'));

    const nextCoils = new Set<string>();
    for (const comp of components) {
      if (comp.type === 'coil') {
        const p1 = potentials.get(nodeKey(comp.id, 'A1'));
        const p2 = potentials.get(nodeKey(comp.id, 'A2'));
        if ((isHot(p1) && isNeutral(p2)) || (isHot(p2) && isNeutral(p1))) {
          nextCoils.add(comp.tag.trim().toUpperCase());
        }
      }
    }

    const same =
      nextCoils.size === currentCoils.size &&
      Array.from(nextCoils).every((c) => currentCoils.has(c));
    currentCoils = nextCoils;
    if (same) break;
  }

  // Evaluate lamps, wires, motors
  const isHot = (set?: Set<string>) =>
    Boolean(set && (set.has('L') || set.has('L1') || set.has('L2') || set.has('L3')));
  const isNeutral = (set?: Set<string>) => Boolean(set && set.has('N'));

  const energizedLamps = new Set<string>();
  const motorStates = new Map<string, 'stopped' | 'cw' | 'ccw'>();

  for (const comp of components) {
    if (comp.type === 'pilot-lamp') {
      const p1 = finalNodePotentials.get(nodeKey(comp.id, 'X1'));
      const p2 = finalNodePotentials.get(nodeKey(comp.id, 'X2'));
      if ((isHot(p1) && isNeutral(p2)) || (isHot(p2) && isNeutral(p1))) {
        energizedLamps.add(comp.id);
      }
    } else if (comp.type === 'motor-3p') {
      const pU = finalNodePotentials.get(nodeKey(comp.id, 'U1'));
      const pV = finalNodePotentials.get(nodeKey(comp.id, 'V1'));
      const pW = finalNodePotentials.get(nodeKey(comp.id, 'W1'));

      const getPhase = (s?: Set<string>) => {
        if (!s) return null;
        if (s.has('L1') && !s.has('L2') && !s.has('L3')) return 'L1';
        if (s.has('L2') && !s.has('L1') && !s.has('L3')) return 'L2';
        if (s.has('L3') && !s.has('L1') && !s.has('L2')) return 'L3';
        return null;
      };

      const u = getPhase(pU);
      const v = getPhase(pV);
      const w = getPhase(pW);

      if (u && v && w && u !== v && v !== w && u !== w) {
        const seq = `${u}-${v}-${w}`;
        if (seq === 'L1-L2-L3' || seq === 'L2-L3-L1' || seq === 'L3-L1-L2') {
          motorStates.set(comp.id, 'cw');
        } else {
          motorStates.set(comp.id, 'ccw');
        }
      } else {
        motorStates.set(comp.id, 'stopped');
      }
    }
  }

  const energizedWires = new Set<string>();
  const wirePotentials = new Map<string, string>();
  for (const w of wires) {
    const pFrom = finalNodePotentials.get(nodeKey(w.fromCompId, w.fromTermId));
    if (pFrom) {
      if (pFrom.has('L1')) wirePotentials.set(w.id, 'L1');
      else if (pFrom.has('L2')) wirePotentials.set(w.id, 'L2');
      else if (pFrom.has('L3')) wirePotentials.set(w.id, 'L3');
      else if (pFrom.has('L')) wirePotentials.set(w.id, 'L');
      else if (pFrom.has('N')) wirePotentials.set(w.id, 'N');
      if (isHot(pFrom)) {
        energizedWires.add(w.id);
      }
    }
  }

  return {
    energizedCoils: currentCoils,
    energizedWires,
    wirePotentials,
    energizedLamps,
    motorStates,
    trippedThermals,
    closedBreakers,
    pressedButtons,
  };
}
