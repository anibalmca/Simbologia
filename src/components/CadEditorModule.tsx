import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Square,
  RotateCw,
  Trash2,
  MousePointer,
  Cable,
  Save,
  Check,
  Zap,
  Move,
  Pencil,
  SlidersHorizontal,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  X,
} from 'lucide-react';
import {
  EditorComponent,
  EditorComponentType,
  EditorWire,
  SavedSchematicSlot,
  WireKind,
} from '../types/electrical';
import {
  EDITOR_PALETTE,
  PRESET_DIRECT_START,
  PRESET_REVERSING,
} from '../data/editorPresets';
import {
  getAllComponentTerminals,
  getRotatedTerminalPos,
  solveCircuit,
} from '../utils/circuitSolver';

interface CadEditorModuleProps {
  initialPreset?: 'dol' | 'reversing';
  onSaveToGallery: (slot: SavedSchematicSlot) => void;
}

type ToolMode = 'select' | 'wire-power' | 'wire-control' | 'place';

const GRID_SIZE = 20;
const CANVAS_W = 960;
const CANVAS_H = 680;
const snap = (val: number) => Math.round(val / GRID_SIZE) * GRID_SIZE;

export const CadEditorModule: React.FC<CadEditorModuleProps> = ({
  initialPreset = 'dol',
  onSaveToGallery,
}) => {
  const [components, setComponents] = useState<EditorComponent[]>(() =>
    initialPreset === 'reversing'
      ? PRESET_REVERSING.components
      : PRESET_DIRECT_START.components
  );
  const [wires, setWires] = useState<EditorWire[]>(() =>
    initialPreset === 'reversing'
      ? PRESET_REVERSING.wires
      : PRESET_DIRECT_START.wires
  );

  const [toolMode, setToolMode] = useState<ToolMode>('select');
  const [pendingPlaceType, setPendingPlaceType] = useState<EditorComponentType | null>(null);
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);
  const [selectedWireId, setSelectedWireId] = useState<string | null>(null);
  const [moveArmedCompId, setMoveArmedCompId] = useState<string | null>(null);
  const [editingCompId, setEditingCompId] = useState<string | null>(null);
  const [adjustingWireId, setAdjustingWireId] = useState<string | null>(null);
  const [wireStart, setWireStart] = useState<{ compId: string; termId: string } | null>(null);

  // Active Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [closedBreakers, setClosedBreakers] = useState<Set<string>>(new Set());
  const [trippedThermals, setTrippedThermals] = useState<Set<string>>(new Set());
  const [pressedButtons, setPressedButtons] = useState<Set<string>>(new Set());
  const [latchedCoils, setLatchedCoils] = useState<Set<string>>(new Set());
  const [savedNotice, setSavedNotice] = useState(false);

  // Dragging refs
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingCompId, setDraggingCompId] = useState<string | null>(null);
  const [draggingWireElbowId, setDraggingWireElbowId] = useState<string | null>(null);
  const dragOffset = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const buttonPressTimers = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const preset = initialPreset === 'reversing' ? PRESET_REVERSING : PRESET_DIRECT_START;
    setComponents(preset.components);
    setWires(preset.wires);
    setIsSimulating(false);
    setLatchedCoils(new Set());
    setSelectedCompId(null);
    setSelectedWireId(null);
  }, [initialPreset]);

  const startSimulation = () => {
    const allBreakers = new Set(
      components
        .filter((c) => c.type === 'itm-3p' || c.type === 'itm-1p')
        .map((c) => c.id)
    );
    setClosedBreakers(allBreakers);
    setTrippedThermals(new Set());
    setPressedButtons(new Set());
    setLatchedCoils(new Set());
    setSelectedCompId(null);
    setSelectedWireId(null);
    setEditingCompId(null);
    setMoveArmedCompId(null);
    setAdjustingWireId(null);
    setToolMode('select');
    setWireStart(null);
    setIsSimulating(true);
  };

  const stopSimulation = () => {
    setIsSimulating(false);
    setLatchedCoils(new Set());
    setPressedButtons(new Set());
  };

  const simResult = useMemo(() => {
    if (!isSimulating) {
      return {
        energizedCoils: new Set<string>(),
        energizedWires: new Set<string>(),
        wirePotentials: new Map<string, string>(),
        energizedLamps: new Set<string>(),
        motorStates: new Map<string, 'stopped' | 'cw' | 'ccw'>(),
        trippedThermals: new Set<string>(),
        closedBreakers: new Set<string>(),
        pressedButtons: new Set<string>(),
      };
    }
    return solveCircuit(
      components,
      wires,
      latchedCoils,
      closedBreakers,
      trippedThermals,
      pressedButtons
    );
  }, [isSimulating, components, wires, latchedCoils, closedBreakers, trippedThermals, pressedButtons]);

  useEffect(() => {
    if (!isSimulating) return;
    const same =
      simResult.energizedCoils.size === latchedCoils.size &&
      Array.from(simResult.energizedCoils).every((c) => latchedCoils.has(c));
    if (!same) {
      setLatchedCoils(new Set(simResult.energizedCoils));
    }
  }, [isSimulating, simResult.energizedCoils, latchedCoils]);

  const handlePressButtonStart = (compId: string) => {
    buttonPressTimers.current.set(compId, Date.now());
    setPressedButtons((prev) => {
      const next = new Set(prev);
      next.add(compId);
      return next;
    });
  };

  const handlePressButtonEnd = (compId: string) => {
    const startTs = buttonPressTimers.current.get(compId) ?? 0;
    const elapsed = Date.now() - startTs;
    const minHoldMs = 240;
    const delay = Math.max(0, minHoldMs - elapsed);
    window.setTimeout(() => {
      setPressedButtons((prev) => {
        const next = new Set(prev);
        next.delete(compId);
        return next;
      });
    }, delay);
  };

  const handleToggleBreaker = (compId: string) => {
    setClosedBreakers((prev) => {
      const next = new Set(prev);
      if (next.has(compId)) next.delete(compId);
      else next.add(compId);
      return next;
    });
  };

  const handleToggleThermal = (tag: string) => {
    const cleanTag = tag.trim().toUpperCase();
    setTrippedThermals((prev) => {
      const next = new Set(prev);
      if (next.has(cleanTag)) next.delete(cleanTag);
      else next.add(cleanTag);
      return next;
    });
  };

  const getSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 100, y: 100 };
    const rect = svg.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    return {
      x: snap((clientX - rect.left) * scaleX),
      y: snap((clientY - rect.top) * scaleY),
    };
  };

  const addComponentAt = (type: EditorComponentType, x: number, y: number) => {
    const def = EDITOR_PALETTE.find((p) => p.type === type)!;
    const newComp: EditorComponent = {
      id: `comp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      tag: def.defaultTag,
      x: Math.max(40, Math.min(920, snap(x))),
      y: Math.max(40, Math.min(640, snap(y))),
      rotation: 0,
      color: type === 'pilot-lamp' ? 'green' : undefined,
    };
    setComponents((prev) => [...prev, newComp]);
    setSelectedCompId(newComp.id);
    setSelectedWireId(null);
    setEditingCompId(null);
    setMoveArmedCompId(null);
  };

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isSimulating) return;
    if (toolMode === 'place' && pendingPlaceType) {
      const pt = getSvgCoords(e.clientX, e.clientY);
      addComponentAt(pendingPlaceType, pt.x, pt.y);
      setToolMode('select');
      setPendingPlaceType(null);
      return;
    }

    // If "Mover" mode was armed via context menu, clicking on canvas moves component there
    if (moveArmedCompId && e.target === svgRef.current) {
      const pt = getSvgCoords(e.clientX, e.clientY);
      setComponents((prev) =>
        prev.map((c) =>
          c.id === moveArmedCompId
            ? {
                ...c,
                x: Math.max(40, Math.min(920, snap(pt.x))),
                y: Math.max(40, Math.min(640, snap(pt.y))),
              }
            : c
        )
      );
      setMoveArmedCompId(null);
      return;
    }

    if (e.target === svgRef.current) {
      setSelectedCompId(null);
      setSelectedWireId(null);
      setEditingCompId(null);
      setMoveArmedCompId(null);
      setAdjustingWireId(null);
      setWireStart(null);
    }
  };

  const handleDropOnCanvas = (e: React.DragEvent<SVGSVGElement>) => {
    e.preventDefault();
    if (isSimulating) return;
    const type = e.dataTransfer.getData('componentType') as EditorComponentType;
    if (!type) return;
    const pt = getSvgCoords(e.clientX, e.clientY);
    addComponentAt(type, pt.x, pt.y);
  };

  const handleTerminalClick = (compId: string, termId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSimulating) return;
    if (toolMode !== 'wire-power' && toolMode !== 'wire-control') return;

    if (!wireStart) {
      setWireStart({ compId, termId });
    } else {
      if (wireStart.compId === compId && wireStart.termId === termId) {
        setWireStart(null);
        return;
      }
      const kind: WireKind = toolMode === 'wire-power' ? 'power' : 'control';
      const newWire: EditorWire = {
        id: `wire-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        fromCompId: wireStart.compId,
        fromTermId: wireStart.termId,
        toCompId: compId,
        toTermId: termId,
        kind,
        bendOffset: 0,
      };
      setWires((prev) => [...prev, newWire]);
      setWireStart(null);
    }
  };

  const selectedComp = components.find((c) => c.id === selectedCompId) ?? null;
  const selectedWire = wires.find((w) => w.id === selectedWireId) ?? null;

  const rotateComponent = (compId: string) => {
    if (isSimulating) return;
    setComponents((prev) =>
      prev.map((c) =>
        c.id === compId
          ? { ...c, rotation: ((c.rotation + 90) % 360) as 0 | 90 | 180 | 270 }
          : c
      )
    );
  };

  const nudgeComponent = (compId: string, dx: number, dy: number) => {
    if (isSimulating) return;
    setComponents((prev) =>
      prev.map((c) =>
        c.id === compId
          ? {
              ...c,
              x: Math.max(40, Math.min(920, c.x + dx)),
              y: Math.max(40, Math.min(640, c.y + dy)),
            }
          : c
      )
    );
  };

  const deleteComponent = (compId: string) => {
    if (isSimulating) return;
    setComponents((prev) => prev.filter((c) => c.id !== compId));
    setWires((prev) => prev.filter((w) => w.fromCompId !== compId && w.toCompId !== compId));
    setSelectedCompId(null);
    setEditingCompId(null);
    setMoveArmedCompId(null);
  };

  const deleteWire = (wireId: string) => {
    if (isSimulating) return;
    setWires((prev) => prev.filter((w) => w.id !== wireId));
    setSelectedWireId(null);
    setAdjustingWireId(null);
  };

  const adjustWireBend = (wireId: string, delta: number) => {
    if (isSimulating) return;
    setWires((prev) =>
      prev.map((w) =>
        w.id === wireId ? { ...w, bendOffset: (w.bendOffset ?? 0) + delta } : w
      )
    );
  };

  const toggleWireKind = (wireId: string) => {
    if (isSimulating) return;
    setWires((prev) =>
      prev.map((w) =>
        w.id === wireId
          ? { ...w, kind: w.kind === 'power' ? 'control' : 'power' }
          : w
      )
    );
  };

  const loadPreset = (presetKey: 'dol' | 'reversing' | 'blank') => {
    stopSimulation();
    setSelectedCompId(null);
    setSelectedWireId(null);
    setEditingCompId(null);
    setMoveArmedCompId(null);
    setAdjustingWireId(null);
    setWireStart(null);
    if (presetKey === 'dol') {
      setComponents(PRESET_DIRECT_START.components);
      setWires(PRESET_DIRECT_START.wires);
    } else if (presetKey === 'reversing') {
      setComponents(PRESET_REVERSING.components);
      setWires(PRESET_REVERSING.wires);
    } else {
      setComponents([]);
      setWires([]);
    }
  };

  const handleSaveSlot = () => {
    onSaveToGallery({
      id: `custom-${Date.now()}`,
      code: 'EL-002',
      title: `Esquema CAD Personalizado (${components.length} elem.)`,
      subtitle: 'Plano diseñado y verificado en el Simulador CADe SIMU de MCOASAC Electric.',
      standard: 'IEC 60617',
      isAvailableSlot: false,
      components,
      wires,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  // Compute wire midpoint for contextual menu positioning
  const selectedWireGeometry = useMemo(() => {
    if (!selectedWire) return null;
    const fromComp = components.find((c) => c.id === selectedWire.fromCompId);
    const toComp = components.find((c) => c.id === selectedWire.toCompId);
    if (!fromComp || !toComp) return null;
    const p1 = getRotatedTerminalPos(fromComp, selectedWire.fromTermId);
    const p2 = getRotatedTerminalPos(toComp, selectedWire.toTermId);
    if (!p1 || !p2) return null;
    const midY = snap((p1.y + p2.y) / 2 + (selectedWire.bendOffset ?? 0));
    const midX = Math.round((p1.x + p2.x) / 2);
    return { p1, p2, midX, midY };
  }, [selectedWire, components]);

  // Helper to compute floating menu percentage position inside the SVG viewport
  const getMenuPositionStyle = (svgX: number, svgY: number): React.CSSProperties => {
    const leftPct = Math.min(72, Math.max(4, (svgX / CANVAS_W) * 100 + 3.5));
    const topPct = Math.min(78, Math.max(4, (svgY / CANVAS_H) * 100 - 4));
    return { left: `${leftPct}%`, top: `${topPct}%` };
  };

  const renderEditorSymbol = (comp: EditorComponent) => {
    const tagUpper = comp.tag.trim().toUpperCase();
    const isCoilEnergized = simResult.energizedCoils.has(tagUpper);
    const isThermalTripped = simResult.trippedThermals.has(tagUpper);
    const isBreakerClosed = isSimulating ? simResult.closedBreakers.has(comp.id) : false;
    const isBtnPressed = simResult.pressedButtons.has(comp.id);
    const isLampLit = simResult.energizedLamps.has(comp.id);
    const motorState = simResult.motorStates.get(comp.id) ?? 'stopped';

    const baseStroke = '#E2E8F0';
    const accentStroke = '#38BDF8';

    switch (comp.type) {
      case 'power-3p':
        return (
          <g>
            <rect x="-30" y="-12" width="60" height="24" rx="2" fill="#0B1322" stroke="#F59E0B" strokeWidth="1.6" />
            <text x="-20" y="3" fill="#F59E0B" fontSize="9" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">L1</text>
            <text x="0" y="3" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">L2</text>
            <text x="20" y="3" fill="#38BDF8" fontSize="9" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">L3</text>
            <line x1="-20" y1="12" x2="-20" y2="20" stroke="#F59E0B" strokeWidth="2.5" />
            <line x1="0" y1="12" x2="0" y2="20" stroke="#E2E8F0" strokeWidth="2.5" />
            <line x1="20" y1="12" x2="20" y2="20" stroke="#38BDF8" strokeWidth="2.5" />
          </g>
        );
      case 'power-l':
        return (
          <g>
            <rect x="-16" y="-12" width="32" height="22" rx="2" fill="#0B1322" stroke="#38BDF8" strokeWidth="1.6" />
            <text x="0" y="3" fill="#38BDF8" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">{comp.tag}</text>
            <line x1="0" y1="10" x2="0" y2="20" stroke="#38BDF8" strokeWidth="2" />
          </g>
        );
      case 'power-n':
        return (
          <g>
            <line x1="0" y1="-20" x2="0" y2="-10" stroke="#60A5FA" strokeWidth="2" />
            <rect x="-16" y="-10" width="32" height="22" rx="2" fill="#0B1322" stroke="#60A5FA" strokeWidth="1.6" />
            <text x="0" y="5" fill="#60A5FA" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">{comp.tag}</text>
          </g>
        );
      case 'power-pe':
        return (
          <g>
            <line x1="0" y1="-20" x2="0" y2="0" stroke="#22C55E" strokeWidth="2" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#22C55E" strokeWidth="2" />
            <line x1="-8" y1="5" x2="8" y2="5" stroke="#22C55E" strokeWidth="2" />
            <line x1="-4" y1="10" x2="4" y2="10" stroke="#22C55E" strokeWidth="2" />
          </g>
        );
      case 'itm-3p':
        return (
          <g>
            {[-20, 0, 20].map((px) => (
              <g key={px}>
                <line x1={px} y1="-40" x2={px} y2="-16" stroke={baseStroke} strokeWidth="2.4" />
                <line x1={px} y1="16" x2={px} y2="40" stroke={baseStroke} strokeWidth="2.4" />
                <line x1={px - 4} y1="-20" x2={px + 4} y2="-12" stroke={accentStroke} strokeWidth="1.6" />
                <line x1={px + 4} y1="-20" x2={px - 4} y2="-12" stroke={accentStroke} strokeWidth="1.6" />
                <line
                  x1={px}
                  y1="16"
                  x2={isBreakerClosed ? px : px - 10}
                  y2="-14"
                  stroke={isBreakerClosed ? '#22C55E' : baseStroke}
                  strokeWidth="2.5"
                />
              </g>
            ))}
            <line x1="-26" y1="0" x2="14" y2="0" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="-38" y="4" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="end">{comp.tag}</text>
          </g>
        );
      case 'itm-1p':
        return (
          <g>
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <line x1="-4" y1="-20" x2="4" y2="-12" stroke={accentStroke} strokeWidth="1.6" />
            <line x1="4" y1="-20" x2="-4" y2="-12" stroke={accentStroke} strokeWidth="1.6" />
            <line
              x1="0"
              y1="16"
              x2={isBreakerClosed ? 0 : -10}
              y2="-14"
              stroke={isBreakerClosed ? '#22C55E' : baseStroke}
              strokeWidth="2.2"
            />
            <text x="-16" y="4" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="end">{comp.tag}</text>
          </g>
        );
      case 'thermal-relay':
        return (
          <g>
            {[-20, 0, 20].map((px) => (
              <g key={px}>
                <line x1={px} y1="-40" x2={px} y2="-10" stroke={baseStroke} strokeWidth="2.2" />
                <polyline points={`${px},-10 ${px - 7},-10 ${px - 7},10 ${px},10`} fill="none" stroke={isThermalTripped ? '#EF4444' : '#F59E0B'} strokeWidth="2.2" />
                <line x1={px} y1="10" x2={px} y2="40" stroke={baseStroke} strokeWidth="2.2" />
              </g>
            ))}
            <text x="-34" y="4" fill={isThermalTripped ? '#EF4444' : '#F59E0B'} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="end">
              {comp.tag} {isThermalTripped ? '!' : ''}
            </text>
          </g>
        );
      case 'contactor-poles':
        return (
          <g>
            {[-20, 0, 20].map((px) => (
              <g key={px}>
                <line x1={px} y1="-40" x2={px} y2="-16" stroke={baseStroke} strokeWidth="2.4" />
                <line x1={px} y1="16" x2={px} y2="40" stroke={baseStroke} strokeWidth="2.4" />
                <line
                  x1={px}
                  y1="16"
                  x2={isCoilEnergized ? px : px - 10}
                  y2="-14"
                  stroke={isCoilEnergized ? '#22C55E' : baseStroke}
                  strokeWidth="2.5"
                />
              </g>
            ))}
            <line x1="-26" y1="0" x2="14" y2="0" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="-34" y="4" fill={isCoilEnergized ? '#22C55E' : '#CBD5E1'} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="end">
              {comp.tag}
            </text>
          </g>
        );
      case 'aux-na': {
        const closed = isCoilEnergized || isThermalTripped;
        return (
          <g>
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2={closed ? 0 : -12} y2="-14" stroke={closed ? '#22C55E' : accentStroke} strokeWidth="2.4" />
            <text x="14" y="4" fill={closed ? '#22C55E' : '#38BDF8'} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700">{comp.tag}</text>
          </g>
        );
      }
      case 'aux-nc': {
        const open = isCoilEnergized || isThermalTripped;
        return (
          <g>
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="-10" y1="-16" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2={open ? -14 : -4} y2="-18" stroke={open ? '#EF4444' : '#F59E0B'} strokeWidth="2.4" />
            <text x="14" y="4" fill={open ? '#EF4444' : '#F59E0B'} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700">{comp.tag}</text>
          </g>
        );
      }
      case 'coil':
        return (
          <g>
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            {isCoilEnergized && (
              <rect x="-24" y="-22" width="48" height="44" rx="4" fill="rgba(56, 189, 248, 0.2)" />
            )}
            <rect
              x="-18"
              y="-16"
              width="36"
              height="32"
              fill={isCoilEnergized ? '#0284C7' : '#0B1528'}
              stroke={isCoilEnergized ? '#7DD3FC' : accentStroke}
              strokeWidth="2.2"
            />
            <text x="0" y="4" fill="#FFF" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              {comp.tag}
            </text>
          </g>
        );
      case 'push-na':
        return (
          <g>
            {isSimulating && (
              <circle cx="0" cy="0" r="24" fill="rgba(34, 197, 94, 0.1)" stroke="rgba(34, 197, 94, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
            )}
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2={isBtnPressed ? 0 : -12} y2="-14" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="-22" y1="0" x2="-6" y2="0" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
            <polyline points="-27,-7 -22,-7 -22,7 -27,7" fill="none" stroke="#22C55E" strokeWidth="2" />
            <text x="14" y="4" fill="#22C55E" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700">{comp.tag}</text>
          </g>
        );
      case 'push-nc':
        return (
          <g>
            {isSimulating && (
              <circle cx="0" cy="0" r="24" fill="rgba(239, 68, 68, 0.1)" stroke="rgba(239, 68, 68, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
            )}
            <line x1="0" y1="-40" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="-10" y1="-16" x2="0" y2="-16" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="16" x2={isBtnPressed ? -15 : -4} y2="-18" stroke="#EF4444" strokeWidth="2.4" />
            <line x1="-22" y1="0" x2="-6" y2="0" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
            <polyline points="-27,-7 -22,-7 -22,7 -27,7" fill="none" stroke="#EF4444" strokeWidth="2" />
            <text x="14" y="4" fill="#EF4444" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700">{comp.tag}</text>
          </g>
        );
      case 'pilot-lamp': {
        const lampColor =
          comp.color === 'red' ? '#EF4444' : comp.color === 'amber' ? '#F59E0B' : '#22C55E';
        return (
          <g>
            {isLampLit && (
              <circle cx="0" cy="0" r="25" fill={lampColor} fillOpacity="0.25" />
            )}
            <line x1="0" y1="-40" x2="0" y2="-18" stroke={baseStroke} strokeWidth="2" />
            <line x1="0" y1="18" x2="0" y2="40" stroke={baseStroke} strokeWidth="2" />
            <circle
              cx="0"
              cy="0"
              r="18"
              fill={isLampLit ? lampColor : '#0B1528'}
              fillOpacity={isLampLit ? 0.5 : 1}
              stroke={lampColor}
              strokeWidth="2.2"
            />
            <line x1="-12" y1="-12" x2="12" y2="12" stroke={isLampLit ? '#FFFFFF' : lampColor} strokeWidth="1.8" />
            <line x1="12" y1="-12" x2="-12" y2="12" stroke={isLampLit ? '#FFFFFF' : lampColor} strokeWidth="1.8" />
            <text x="24" y="4" fill={lampColor} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700">{comp.tag}</text>
          </g>
        );
      }
      case 'motor-3p':
        return (
          <g>
            <line x1="-20" y1="-40" x2="-20" y2="-20" stroke={baseStroke} strokeWidth="2.2" />
            <line x1="0" y1="-40" x2="0" y2="-26" stroke={baseStroke} strokeWidth="2.2" />
            <line x1="20" y1="-40" x2="20" y2="-20" stroke={baseStroke} strokeWidth="2.2" />
            {motorState !== 'stopped' && (
              <circle cx="0" cy="6" r="36" fill="rgba(34, 197, 94, 0.12)" stroke="#22C55E" strokeWidth="1" />
            )}
            <circle
              cx="0"
              cy="6"
              r="30"
              fill="#0B1528"
              stroke={motorState === 'stopped' ? baseStroke : '#22C55E'}
              strokeWidth="2.6"
            />
            <g
              transform="translate(0,6)"
              className={
                motorState === 'cw'
                  ? 'motor-spin-cw'
                  : motorState === 'ccw'
                  ? 'motor-spin-ccw'
                  : ''
              }
            >
              <circle cx="0" cy="0" r="24" fill="none" stroke={motorState === 'stopped' ? '#334155' : '#38BDF8'} strokeWidth="2" strokeDasharray="7 5" />
              <line x1="0" y1="-26" x2="0" y2="-19" stroke={motorState === 'stopped' ? '#475569' : '#F59E0B'} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="19" x2="0" y2="26" stroke={motorState === 'stopped' ? '#475569' : '#F59E0B'} strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <text x="0" y="6" fill="#FFF" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">M</text>
            <text x="0" y="21" fill="#38BDF8" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="600" textAnchor="middle">3~</text>
            <text x="-38" y="10" fill={motorState === 'stopped' ? '#38BDF8' : '#22C55E'} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="end">
              {comp.tag}
            </text>
            {motorState !== 'stopped' && (
              <text x="0" y="52" fill={motorState === 'cw' ? '#4ADE80' : '#FBBF24'} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
                {motorState === 'cw' ? '↻ HORARIO' : '↺ ANTIHORARIO'}
              </text>
            )}
          </g>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Action & Simulation Control Bar */}
      <div className="bg-[#0D1320] border border-slate-800 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Clear Primary Simulation Toggle */}
          {!isSimulating ? (
            <button
              type="button"
              onClick={startSimulation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Iniciar Simulación</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopSimulation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Detener Simulación</span>
            </button>
          )}

          {/* Presets */}
          <div className="h-6 w-px bg-slate-800 mx-1 hidden sm:block" />
          <button
            type="button"
            onClick={() => loadPreset('dol')}
            className="px-3 py-2 rounded-lg bg-[#111929] border border-slate-700 hover:border-blue-500 text-xs text-slate-200 transition-colors whitespace-nowrap"
          >
            Arranque Directo
          </button>
          <button
            type="button"
            onClick={() => loadPreset('reversing')}
            className="px-3 py-2 rounded-lg bg-[#111929] border border-slate-700 hover:border-blue-500 text-xs text-slate-200 transition-colors whitespace-nowrap"
          >
            Inversión de Giro
          </button>
          <button
            type="button"
            onClick={() => loadPreset('blank')}
            className="px-3 py-2 rounded-lg bg-[#111929] border border-slate-700 hover:border-slate-500 text-xs text-slate-400 hover:text-white transition-colors whitespace-nowrap"
          >
            Limpiar Lienzo
          </button>
        </div>

        <button
          type="button"
          onClick={handleSaveSlot}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600/20 border border-blue-500/50 hover:bg-blue-600/30 text-blue-300 text-xs font-medium transition-colors whitespace-nowrap"
        >
          {savedNotice ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
          <span>{savedNotice ? 'Guardado en Galería (EL-002)' : 'Guardar en Galería'}</span>
        </button>
      </div>

      {/* Component & Wire Toolbar */}
      <div className="mt-3 bg-[#0D1320] border border-slate-800 rounded-xl p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={isSimulating}
              onClick={() => {
                setToolMode('select');
                setWireStart(null);
                setPendingPlaceType(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                toolMode === 'select'
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-[#111929] border-slate-700 text-slate-300 hover:text-white disabled:opacity-40'
              }`}
            >
              <MousePointer className="w-3.5 h-3.5" />
              <span>Seleccionar / Editar</span>
            </button>

            <button
              type="button"
              disabled={isSimulating}
              onClick={() => {
                setToolMode('wire-power');
                setWireStart(null);
                setPendingPlaceType(null);
                setSelectedCompId(null);
                setSelectedWireId(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                toolMode === 'wire-power'
                  ? 'bg-amber-500 border-amber-400 text-slate-950'
                  : 'bg-[#111929] border-slate-700 text-slate-300 hover:text-white disabled:opacity-40'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Cable Fuerza (Grueso)</span>
            </button>

            <button
              type="button"
              disabled={isSimulating}
              onClick={() => {
                setToolMode('wire-control');
                setWireStart(null);
                setPendingPlaceType(null);
                setSelectedCompId(null);
                setSelectedWireId(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                toolMode === 'wire-control'
                  ? 'bg-sky-500 border-sky-400 text-slate-950'
                  : 'bg-[#111929] border-slate-700 text-slate-300 hover:text-white disabled:opacity-40'
              }`}
            >
              <Cable className="w-3.5 h-3.5" />
              <span>Cable Mando (Fino)</span>
            </button>
          </div>

          <div className="text-xs font-mono text-slate-400">
            {isSimulating ? (
              <span className="text-emerald-400 font-semibold">
                SIMULACIÓN EN VIVO · Pulse S1/S2/S0, Q1/Q2 o F2 en el esquema
              </span>
            ) : (
              <span>Toque un componente o cable en el esquema para Mover, Cambiar o Eliminar</span>
            )}
          </div>
        </div>

        {/* Component Palette */}
        {!isSimulating && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 mr-1">
              Insertar símbolo:
            </span>
            {EDITOR_PALETTE.map((item) => {
              const isPlacing = toolMode === 'place' && pendingPlaceType === item.type;
              return (
                <button
                  key={item.type}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('componentType', item.type);
                  }}
                  onClick={() => {
                    if (isPlacing) {
                      setToolMode('select');
                      setPendingPlaceType(null);
                    } else {
                      setToolMode('place');
                      setPendingPlaceType(item.type);
                      setWireStart(null);
                      setSelectedCompId(null);
                      setSelectedWireId(null);
                    }
                  }}
                  className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors whitespace-nowrap ${
                    isPlacing
                      ? 'bg-blue-600 border-blue-400 text-white'
                      : 'bg-[#111929] border-slate-700/80 text-slate-300 hover:border-sky-500/70 hover:text-white'
                  }`}
                >
                  + {item.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Live Circuit Readout during Simulation */}
        {isSimulating && (
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-slate-400">
                Bobinas energizadas:{' '}
                <strong className="text-sky-400">
                  {simResult.energizedCoils.size > 0
                    ? Array.from(simResult.energizedCoils).join(', ')
                    : 'Ninguna'}
                </strong>
              </span>
              <span className="text-slate-400">
                Líneas con tensión:{' '}
                <strong className="text-amber-400">{simResult.energizedWires.size}</strong>
              </span>
            </div>
            <div className="text-slate-400">
              {Array.from(simResult.motorStates.entries()).map(([mId, state]) => {
                const mComp = components.find((c) => c.id === mId);
                return (
                  <span key={mId} className={state === 'stopped' ? 'text-slate-400' : 'text-emerald-400 font-semibold'}>
                    Motor {mComp?.tag ?? 'M1'}:{' '}
                    {state === 'stopped'
                      ? 'DETENIDO'
                      : state === 'cw'
                      ? 'GIRANDO HORARIO (↻)'
                      : 'GIRANDO ANTIHORARIO (↺)'}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Pure Fluid 2D CADe SIMU Canvas Stage */}
      <div className="mt-4 relative bg-[#090F1A] border border-slate-800 rounded-xl overflow-auto">
        <div className="relative min-w-[780px] w-full">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className={`w-full h-auto cad-editor-grid select-none block ${
              toolMode === 'place' || moveArmedCompId ? 'cursor-crosshair' : 'cursor-default'
            }`}
            onClick={handleCanvasClick}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropOnCanvas}
            onPointerMove={(e) => {
              if (isSimulating) return;
              const pt = getSvgCoords(e.clientX, e.clientY);
              if (draggingCompId) {
                setComponents((prev) =>
                  prev.map((c) =>
                    c.id === draggingCompId
                      ? {
                          ...c,
                          x: Math.max(40, Math.min(920, snap(pt.x - dragOffset.current.dx))),
                          y: Math.max(40, Math.min(640, snap(pt.y - dragOffset.current.dy))),
                        }
                      : c
                  )
                );
              } else if (draggingWireElbowId) {
                const w = wires.find((item) => item.id === draggingWireElbowId);
                if (!w) return;
                const fromComp = components.find((c) => c.id === w.fromCompId);
                const toComp = components.find((c) => c.id === w.toCompId);
                if (!fromComp || !toComp) return;
                const p1 = getRotatedTerminalPos(fromComp, w.fromTermId);
                const p2 = getRotatedTerminalPos(toComp, w.toTermId);
                if (!p1 || !p2) return;
                const baseMidY = Math.round((p1.y + p2.y) / 2);
                const newOffset = snap(pt.y - baseMidY);
                setWires((prev) =>
                  prev.map((item) =>
                    item.id === draggingWireElbowId ? { ...item, bendOffset: newOffset } : item
                  )
                );
              }
            }}
            onPointerUp={() => {
              setDraggingCompId(null);
              setDraggingWireElbowId(null);
            }}
          >
            {/* Wires */}
            {wires.map((w) => {
              const fromComp = components.find((c) => c.id === w.fromCompId);
              const toComp = components.find((c) => c.id === w.toCompId);
              if (!fromComp || !toComp) return null;
              const p1 = getRotatedTerminalPos(fromComp, w.fromTermId);
              const p2 = getRotatedTerminalPos(toComp, w.toTermId);
              if (!p1 || !p2) return null;

              const midY = snap((p1.y + p2.y) / 2 + (w.bendOffset ?? 0));
              const d =
                p1.x === p2.x && (w.bendOffset ?? 0) === 0
                  ? `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`
                  : `M ${p1.x} ${p1.y} L ${p1.x} ${midY} L ${p2.x} ${midY} L ${p2.x} ${p2.y}`;

              const isEnergized = simResult.energizedWires.has(w.id);
              const pot = simResult.wirePotentials.get(w.id);
              const isSelected = selectedWireId === w.id;

              let strokeColor = w.kind === 'power' ? '#94A3B8' : '#38BDF8';
              if (isEnergized) {
                strokeColor =
                  pot === 'L1'
                    ? '#F59E0B'
                    : pot === 'L2'
                    ? '#F8FAFC'
                    : pot === 'L3'
                    ? '#38BDF8'
                    : '#F43F5E';
              } else if (pot === 'N') {
                strokeColor = '#60A5FA';
              }

              return (
                <g
                  key={w.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isSimulating) {
                      setSelectedWireId(w.id);
                      setSelectedCompId(null);
                      setEditingCompId(null);
                      setMoveArmedCompId(null);
                      setAdjustingWireId(null);
                    }
                  }}
                  className={!isSimulating ? 'cursor-pointer' : ''}
                >
                  {/* Wide hit target */}
                  <path d={d} fill="none" stroke="transparent" strokeWidth="14" />
                  {/* Energized glow under-stroke */}
                  {isEnergized && (
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={w.kind === 'power' ? 7 : 5}
                      strokeOpacity="0.26"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? '#FACC15' : strokeColor}
                    strokeWidth={w.kind === 'power' ? 3.5 : 1.9}
                    className={isEnergized ? 'wire-energized' : ''}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Draggable midpoint elbow handle when selected */}
                  {isSelected && !isSimulating && (
                    <circle
                      cx={Math.round((p1.x + p2.x) / 2)}
                      cy={midY}
                      r="6"
                      fill="#FACC15"
                      stroke="#0F172A"
                      strokeWidth="1.5"
                      className="cursor-ns-resize"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setDraggingWireElbowId(w.id);
                      }}
                    />
                  )}
                </g>
              );
            })}

            {/* Components */}
            {components.map((comp) => {
              const isSelected = selectedCompId === comp.id;
              const isMoving = moveArmedCompId === comp.id;
              const terminals = getAllComponentTerminals(comp);
              const isInteractiveSim =
                isSimulating &&
                (comp.type === 'push-na' ||
                  comp.type === 'push-nc' ||
                  comp.type === 'itm-1p' ||
                  comp.type === 'itm-3p' ||
                  comp.type === 'thermal-relay');

              return (
                <g
                  key={comp.id}
                  transform={`translate(${comp.x}, ${comp.y})`}
                  className={
                    isInteractiveSim
                      ? 'cursor-pointer'
                      : !isSimulating && toolMode === 'select'
                      ? 'cursor-grab active:cursor-grabbing'
                      : ''
                  }
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    if (isSimulating) {
                      if (comp.type === 'push-na' || comp.type === 'push-nc') {
                        handlePressButtonStart(comp.id);
                      } else if (comp.type === 'itm-1p' || comp.type === 'itm-3p') {
                        handleToggleBreaker(comp.id);
                      } else if (comp.type === 'thermal-relay') {
                        handleToggleThermal(comp.tag);
                      }
                      return;
                    }
                    if (toolMode === 'select') {
                      setSelectedCompId(comp.id);
                      setSelectedWireId(null);
                      setAdjustingWireId(null);
                      if (editingCompId && editingCompId !== comp.id) {
                        setEditingCompId(null);
                      }
                      const pt = getSvgCoords(e.clientX, e.clientY);
                      dragOffset.current = { dx: pt.x - comp.x, dy: pt.y - comp.y };
                      setDraggingCompId(comp.id);
                    }
                  }}
                  onPointerUp={() => {
                    if (isSimulating && (comp.type === 'push-na' || comp.type === 'push-nc')) {
                      handlePressButtonEnd(comp.id);
                    }
                  }}
                  onPointerLeave={() => {
                    if (
                      isSimulating &&
                      (comp.type === 'push-na' || comp.type === 'push-nc') &&
                      simResult.pressedButtons.has(comp.id)
                    ) {
                      handlePressButtonEnd(comp.id);
                    }
                  }}
                >
                  {/* Selection Outline */}
                  {(isSelected || isMoving) && !isSimulating && (
                    <rect
                      x="-38"
                      y="-44"
                      width="76"
                      height="88"
                      rx="6"
                      fill={isMoving ? 'rgba(245, 158, 11, 0.1)' : 'rgba(56, 189, 248, 0.08)'}
                      stroke={isMoving ? '#F59E0B' : '#38BDF8'}
                      strokeWidth="1.4"
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Rotated Symbol */}
                  <g transform={`rotate(${comp.rotation})`}>{renderEditorSymbol(comp)}</g>

                  {/* Terminal Connection Nodes */}
                  {terminals.map((term) => {
                    const rx = term.x - comp.x;
                    const ry = term.y - comp.y;
                    const isWireOrigin =
                      wireStart?.compId === comp.id && wireStart?.termId === term.id;
                    const showTerminals =
                      !isSimulating && (toolMode === 'wire-power' || toolMode === 'wire-control');

                    return (
                      <g
                        key={term.id}
                        transform={`translate(${rx}, ${ry})`}
                        onClick={(e) => handleTerminalClick(comp.id, term.id, e)}
                        className={showTerminals ? 'cursor-crosshair' : ''}
                      >
                        <circle
                          cx="0"
                          cy="0"
                          r={showTerminals ? 7.5 : 2.8}
                          fill={
                            isWireOrigin
                              ? '#FACC15'
                              : showTerminals
                              ? 'rgba(56,189,248,0.28)'
                              : '#38BDF8'
                          }
                          stroke={showTerminals ? '#38BDF8' : 'none'}
                          strokeWidth="1.5"
                        />
                        {showTerminals && (
                          <text x="9" y="3" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">
                            {term.label}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>

          {/* CONTEXTUAL FLOATING QUICK BAR FOR SELECTED COMPONENT */}
          {selectedComp && !isSimulating && (
            <div
              style={getMenuPositionStyle(selectedComp.x, selectedComp.y)}
              onClick={(e) => e.stopPropagation()}
              className="absolute z-20 bg-[#101827] border border-sky-500/70 rounded-lg shadow-2xl p-2 min-w-[235px]"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-800">
                <span className="text-[11px] font-mono text-sky-400 font-semibold">
                  {selectedComp.tag} · {EDITOR_PALETTE.find((p) => p.type === selectedComp.type)?.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCompId(null);
                    setEditingCompId(null);
                    setMoveArmedCompId(null);
                  }}
                  aria-label="Cerrar menú del componente"
                  className="text-slate-400 hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Actions Row: Mover · Cambiar / Editar · Eliminar */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setMoveArmedCompId((prev) => (prev === selectedComp.id ? null : selectedComp.id));
                    setEditingCompId(null);
                  }}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    moveArmedCompId === selectedComp.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-[#172133] hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Move className="w-3.5 h-3.5" />
                  <span>Mover</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingCompId((prev) => (prev === selectedComp.id ? null : selectedComp.id));
                    setMoveArmedCompId(null);
                  }}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    editingCompId === selectedComp.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#172133] hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Cambiar / Editar</span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteComponent(selectedComp.id)}
                  className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-medium bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors whitespace-nowrap"
                  title="Eliminar componente"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Eliminar</span>
                </button>
              </div>

              {/* Sub-panel: Mover (Step Nudges + Drag hint) */}
              {moveArmedCompId === selectedComp.id && (
                <div className="mt-2 pt-2 border-t border-slate-800 space-y-1.5">
                  <p className="text-[11px] text-amber-300">
                    Arrastre el componente o toque un punto de la cuadrícula:
                  </p>
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => nudgeComponent(selectedComp.id, -20, 0)}
                      className="p-1.5 rounded bg-[#172133] hover:bg-slate-700 text-slate-200"
                      aria-label="Mover izquierda"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => nudgeComponent(selectedComp.id, 0, -20)}
                      className="p-1.5 rounded bg-[#172133] hover:bg-slate-700 text-slate-200"
                      aria-label="Mover arriba"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => nudgeComponent(selectedComp.id, 0, 20)}
                      className="p-1.5 rounded bg-[#172133] hover:bg-slate-700 text-slate-200"
                      aria-label="Mover abajo"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => nudgeComponent(selectedComp.id, 20, 0)}
                      className="p-1.5 rounded bg-[#172133] hover:bg-slate-700 text-slate-200"
                      aria-label="Mover derecha"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-panel: Cambiar / Editar */}
              {editingCompId === selectedComp.id && (
                <div className="mt-2 pt-2 border-t border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="ctx-tag-input" className="text-slate-400">
                      Etiqueta:
                    </label>
                    <input
                      id="ctx-tag-input"
                      type="text"
                      maxLength={8}
                      value={selectedComp.tag}
                      onChange={(e) =>
                        setComponents((prev) =>
                          prev.map((c) =>
                            c.id === selectedComp.id
                              ? { ...c, tag: e.target.value.toUpperCase() }
                              : c
                          )
                        )
                      }
                      className="w-28 px-2 py-1 font-mono bg-[#080C14] border border-slate-600 rounded text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="ctx-type-select" className="text-slate-400">
                      Tipo:
                    </label>
                    <select
                      id="ctx-type-select"
                      value={selectedComp.type}
                      onChange={(e) =>
                        setComponents((prev) =>
                          prev.map((c) =>
                            c.id === selectedComp.id
                              ? { ...c, type: e.target.value as EditorComponentType }
                              : c
                          )
                        )
                      }
                      className="w-36 px-2 py-1 bg-[#080C14] border border-slate-600 rounded text-slate-200"
                    >
                      {EDITOR_PALETTE.map((p) => (
                        <option key={p.type} value={p.type}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedComp.type === 'pilot-lamp' && (
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="ctx-color-select" className="text-slate-400">
                        Color:
                      </label>
                      <select
                        id="ctx-color-select"
                        value={selectedComp.color ?? 'green'}
                        onChange={(e) =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id
                                ? { ...c, color: e.target.value as 'green' | 'red' | 'amber' }
                                : c
                            )
                          )
                        }
                        className="w-28 px-2 py-1 bg-[#080C14] border border-slate-600 rounded text-slate-200"
                      >
                        <option value="green">Verde</option>
                        <option value="amber">Ámbar</option>
                        <option value="red">Rojo</option>
                      </select>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => rotateComponent(selectedComp.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#172133] hover:bg-slate-700 text-slate-200"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Rotar 90° ({selectedComp.rotation}°)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CONTEXTUAL FLOATING QUICK BAR FOR SELECTED WIRE */}
          {selectedWire && selectedWireGeometry && !isSimulating && (
            <div
              style={getMenuPositionStyle(selectedWireGeometry.midX, selectedWireGeometry.midY)}
              onClick={(e) => e.stopPropagation()}
              className="absolute z-20 bg-[#101827] border border-amber-400/80 rounded-lg shadow-2xl p-2 min-w-[225px]"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-800">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">
                  {selectedWire.kind === 'power' ? 'Cable de Fuerza' : 'Cable de Mando'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedWireId(null);
                    setAdjustingWireId(null);
                  }}
                  aria-label="Cerrar menú del cable"
                  className="text-slate-400 hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setAdjustingWireId((prev) =>
                      prev === selectedWire.id ? null : selectedWire.id
                    )
                  }
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    adjustingWireId === selectedWire.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-[#172133] hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Mover / Ajustar</span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteWire(selectedWire.id)}
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Eliminar</span>
                </button>
              </div>

              {adjustingWireId === selectedWire.id && (
                <div className="mt-2 pt-2 border-t border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Ajustar codo:</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustWireBend(selectedWire.id, -20)}
                        className="px-2 py-1 rounded bg-[#172133] hover:bg-slate-700 text-slate-200 inline-flex items-center gap-1"
                      >
                        <ArrowUp className="w-3 h-3" />
                        <span>Subir</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustWireBend(selectedWire.id, 20)}
                        className="px-2 py-1 rounded bg-[#172133] hover:bg-slate-700 text-slate-200 inline-flex items-center gap-1"
                      >
                        <ArrowDown className="w-3 h-3" />
                        <span>Bajar</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Calibre línea:</span>
                    <button
                      type="button"
                      onClick={() => toggleWireKind(selectedWire.id)}
                      className="px-2.5 py-1 rounded bg-[#172133] hover:bg-slate-700 text-sky-300 font-medium"
                    >
                      Cambiar a {selectedWire.kind === 'power' ? 'Mando (Fino)' : 'Fuerza (Grueso)'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
