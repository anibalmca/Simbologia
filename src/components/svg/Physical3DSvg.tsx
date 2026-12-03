import React from 'react';

interface Physical3DSvgProps {
  componentId: string;
  className?: string;
}

/**
 * High-precision industrial switchgear & motor physical illustrations
 * styled after real DIN-rail & panel-mounted equipment (Schneider / ABB / Siemens).
 */
export const Physical3DSvg: React.FC<Physical3DSvgProps> = ({
  componentId,
  className = 'w-full h-full',
}) => {
  const renderScrewTerminal = (cx: number, cy: number, key?: string | number) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r="5.2" fill="#1E293B" stroke="#64748B" strokeWidth="0.9" />
      <circle cx={cx} cy={cy} r="3.6" fill="#B45309" />
      <line x1={cx - 2.3} y1={cy - 1.2} x2={cx + 2.3} y2={cy + 1.2} stroke="#1E293B" strokeWidth="1.1" />
    </g>
  );

  const renderComponent = () => {
    switch (componentId) {
      case 'itm-1p':
        return (
          <g>
            {/* DIN clip shadow */}
            <rect x="61" y="13" width="38" height="114" rx="2" fill="#0F172A" opacity="0.6" />
            {/* Main white-grey polycarbonate body */}
            <rect x="64" y="15" width="32" height="110" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Upper & Lower terminal tunnel shrouds */}
            <rect x="66" y="17" width="28" height="20" fill="#CBD5E1" />
            <rect x="66" y="103" width="28" height="20" fill="#CBD5E1" />
            {renderScrewTerminal(80, 27)}
            {renderScrewTerminal(80, 113)}
            {/* Manufacturer label & rating */}
            <rect x="66" y="40" width="28" height="14" fill="#1D4ED8" rx="1" />
            <text x="80" y="49" fill="#FFFFFF" fontSize="7" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              C16
            </text>
            <text x="80" y="61" fill="#334155" fontSize="5.2" fontFamily="IBM Plex Mono" textAnchor="middle">
              6000A 230V~
            </text>
            {/* Status Flag (ON/OFF) */}
            <rect x="73" y="64" width="14" height="5" rx="1" fill="#DC2626" />
            {/* Toggle recess & handle */}
            <rect x="68" y="72" width="24" height="22" rx="2" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.8" />
            <rect x="69" y="75" width="22" height="9" rx="1.5" fill="#0F172A" />
            <rect x="69" y="75" width="22" height="3" rx="1" fill="#334155" />
            <text x="80" y="99" fill="#475569" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              I-ON
            </text>
          </g>
        );

      case 'itm-3p':
        return (
          <g>
            {/* 3-Pole Industrial MCB */}
            <rect x="33" y="15" width="94" height="110" rx="2.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Pole divider grooves */}
            <line x1="64" y1="15" x2="64" y2="125" stroke="#94A3B8" strokeWidth="1" />
            <line x1="96" y1="15" x2="96" y2="125" stroke="#94A3B8" strokeWidth="1" />
            {/* Shrouds & Terminals */}
            <rect x="35" y="17" width="90" height="20" fill="#CBD5E1" />
            <rect x="35" y="103" width="90" height="20" fill="#CBD5E1" />
            {[48, 80, 112].map((x, idx) => (
              <g key={x}>
                {renderScrewTerminal(x, 27, `t-${idx}`)}
                {renderScrewTerminal(x, 113, `b-${idx}`)}
              </g>
            ))}
            {/* Rating strip */}
            <rect x="36" y="40" width="88" height="14" fill="#1D4ED8" rx="1" />
            <text x="80" y="50" fill="#FFFFFF" fontSize="7.5" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              C32 · 3P 400V~ 10kA
            </text>
            {/* Status flags */}
            {[48, 80, 112].map((x) => (
              <rect key={`f-${x}`} x={x - 6} y="60" width="12" height="5" rx="1" fill="#DC2626" />
            ))}
            {/* Linked 3-pole toggle bar */}
            <rect x="39" y="69" width="82" height="24" rx="2" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.8" />
            <rect x="42" y="73" width="76" height="10" rx="1.5" fill="#0F172A" />
            <rect x="42" y="73" width="76" height="3.5" rx="1" fill="#334155" />
            <text x="80" y="99" fill="#334155" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              IEC 60898-1
            </text>
          </g>
        );

      case 'id-rcd':
        return (
          <g>
            {/* 2-Pole RCD / Differential */}
            <rect x="44" y="15" width="72" height="110" rx="2.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="80" y1="15" x2="80" y2="125" stroke="#94A3B8" strokeWidth="1" />
            <rect x="46" y="17" width="68" height="20" fill="#CBD5E1" />
            <rect x="46" y="103" width="68" height="20" fill="#CBD5E1" />
            {renderScrewTerminal(62, 27)}
            {renderScrewTerminal(98, 27)}
            {renderScrewTerminal(62, 113)}
            {renderScrewTerminal(98, 113)}
            <text x="98" y="44" fill="#1D4ED8" fontSize="6" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">N</text>
            {/* Blue TEST button */}
            <rect x="86" y="48" width="24" height="14" rx="2" fill="#2563EB" stroke="#1E40AF" />
            <text x="98" y="57" fill="#FFFFFF" fontSize="6.5" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              TEST
            </text>
            {/* Sensitivity rating */}
            <rect x="48" y="42" width="30" height="20" fill="#0F172A" rx="1" />
            <text x="63" y="51" fill="#38BDF8" fontSize="6" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">40A</text>
            <text x="63" y="59" fill="#F59E0B" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">30mA</text>
            {/* Toggle */}
            <rect x="49" y="70" width="62" height="22" rx="2" fill="#CBD5E1" stroke="#94A3B8" />
            <rect x="52" y="74" width="56" height="10" rx="1.5" fill="#0F172A" />
            <text x="80" y="99" fill="#334155" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              ID / RCCB CLASE A
            </text>
          </g>
        );

      case 'guardamotor':
        return (
          <g>
            {/* Industrial Motor Protection Circuit Breaker (TeSys GV2 style) */}
            <rect x="36" y="14" width="88" height="112" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1.2" />
            <rect x="40" y="34" width="80" height="72" rx="2" fill="#E2E8F0" />
            {/* Terminals */}
            {[52, 80, 108].map((x, idx) => (
              <g key={x}>
                {renderScrewTerminal(x, 23, `gt-${idx}`)}
                {renderScrewTerminal(x, 116, `gb-${idx}`)}
              </g>
            ))}
            {/* START (Black I) and STOP (Red 0) pushbuttons */}
            <rect x="48" y="40" width="26" height="22" rx="3" fill="#0F172A" stroke="#475569" />
            <text x="61" y="54" fill="#FFFFFF" fontSize="9" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">I</text>
            <rect x="86" y="40" width="26" height="22" rx="3" fill="#DC2626" stroke="#991B1B" />
            <text x="99" y="54" fill="#FFFFFF" fontSize="9" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">0</text>
            {/* Thermal Dial */}
            <circle cx="80" cy="84" r="16" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
            <circle cx="80" cy="84" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            <line x1="80" y1="84" x2="86" y2="77" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            <text x="53" y="87" fill="#334155" fontSize="5.5" fontFamily="IBM Plex Mono">9-14A</text>
          </g>
        );

      case 'rele-termico':
        return (
          <g>
            {/* Copper Mounting Stabs (connect under contactor) */}
            {[54, 80, 106].map((x) => (
              <rect key={x} x={x - 3} y="10" width="6" height="16" rx="1" fill="#D97706" stroke="#F59E0B" strokeWidth="0.6" />
            ))}
            {/* Dark Charcoal Body */}
            <rect x="34" y="26" width="92" height="94" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
            <rect x="40" y="32" width="80" height="58" rx="2" fill="#334155" />
            {/* Current Adjustment Dial */}
            <circle cx="62" cy="58" r="14" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />
            <circle cx="62" cy="58" r="9" fill="#CBD5E1" />
            <line x1="62" y1="58" x2="68" y2="51" stroke="#DC2626" strokeWidth="2" />
            <text x="62" y="80" fill="#CBD5E1" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">Ir (A)</text>
            {/* Blue RESET & Red STOP buttons */}
            <rect x="86" y="40" width="24" height="16" rx="2" fill="#2563EB" stroke="#1E40AF" />
            <text x="98" y="51" fill="#FFFFFF" fontSize="6" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">RESET</text>
            <rect x="86" y="62" width="24" height="15" rx="2" fill="#DC2626" stroke="#991B1B" />
            <text x="98" y="72" fill="#FFFFFF" fontSize="6" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">STOP</text>
            {/* Aux terminals 95 96 97 98 + Main 2 4 6 */}
            {[46, 68, 90, 112].map((x, idx) => (
              <g key={x}>
                {renderScrewTerminal(x, 108, `th-${idx}`)}
                <text x={x} y="99" fill="#F59E0B" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">
                  {['95', '96', '97', '98'][idx]}
                </text>
              </g>
            ))}
          </g>
        );

      case 'fusible':
        return (
          <g>
            {/* DIN Fuse Disconnect Holder + Ceramic Cartridge */}
            <rect x="52" y="15" width="56" height="110" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
            {renderScrewTerminal(80, 24)}
            {renderScrewTerminal(80, 116)}
            {/* Pivoting Fuse Drawer */}
            <rect x="58" y="38" width="44" height="64" rx="2" fill="#1E293B" stroke="#475569" />
            {/* Visible Ceramic Cartridge */}
            <rect x="68" y="45" width="24" height="44" rx="3" fill="#F8FAFC" stroke="#94A3B8" />
            <rect x="68" y="45" width="24" height="8" fill="#D97706" />
            <rect x="68" y="81" width="24" height="8" fill="#D97706" />
            <text x="80" y="67" fill="#0F172A" fontSize="7" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">10A</text>
            <text x="80" y="76" fill="#475569" fontSize="5.5" fontFamily="IBM Plex Mono" textAnchor="middle">gG 500V</text>
          </g>
        );

      case 'seccionador':
        return (
          <g>
            {/* Heavy Rotary Load-Break Switch */}
            <rect x="38" y="18" width="84" height="104" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1.2" />
            {[54, 80, 106].map((x, idx) => (
              <g key={x}>
                {renderScrewTerminal(x, 26, `st-${idx}`)}
                {renderScrewTerminal(x, 114, `sb-${idx}`)}
              </g>
            ))}
            {/* Yellow Escutcheon Plate */}
            <rect x="46" y="38" width="68" height="64" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" />
            <text x="53" y="48" fill="#0F172A" fontSize="6.5" fontFamily="IBM Plex Mono" fontWeight="700">0</text>
            <text x="103" y="48" fill="#DC2626" fontSize="6.5" fontFamily="IBM Plex Mono" fontWeight="700">I</text>
            {/* Red Padlockable Rotary Handle */}
            <circle cx="80" cy="70" r="18" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
            <rect x="74" y="46" width="12" height="48" rx="3" fill="#EF4444" stroke="#991B1B" transform="rotate(35 80 70)" />
            <circle cx="80" cy="70" r="5" fill="#7F1D1D" />
          </g>
        );

      case 'contactor-3p':
        return (
          <g>
            {/* Industrial 3-Pole Contactor (TeSys D / Siemens 3RT style) */}
            <rect x="34" y="14" width="92" height="112" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
            {/* Upper & Lower terminal decks */}
            <rect x="36" y="16" width="88" height="22" fill="#334155" />
            <rect x="36" y="102" width="88" height="22" fill="#334155" />
            {[48, 70, 92, 112].map((x, idx) => (
              <g key={x}>
                {renderScrewTerminal(x, 27, `ct-${idx}`)}
                {renderScrewTerminal(x, 113, `cb-${idx}`)}
              </g>
            ))}
            <text x="48" y="46" fill="#94A3B8" fontSize="5" fontFamily="IBM Plex Mono" textAnchor="middle">1L1</text>
            <text x="70" y="46" fill="#94A3B8" fontSize="5" fontFamily="IBM Plex Mono" textAnchor="middle">3L2</text>
            <text x="92" y="46" fill="#94A3B8" fontSize="5" fontFamily="IBM Plex Mono" textAnchor="middle">5L3</text>
            <text x="112" y="46" fill="#38BDF8" fontSize="5" fontFamily="IBM Plex Mono" textAnchor="middle">13NO</text>
            {/* Central Armature Plunger */}
            <rect x="46" y="52" width="68" height="36" rx="2" fill="#0F172A" stroke="#475569" />
            <rect x="64" y="58" width="32" height="20" rx="2" fill="#2563EB" stroke="#60A5FA" strokeWidth="0.8" />
            <text x="80" y="71" fill="#FFFFFF" fontSize="6.5" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              KM1
            </text>
            <text x="80" y="96" fill="#CBD5E1" fontSize="5.8" fontFamily="IBM Plex Mono" textAnchor="middle">
              AC-3 · 25A · 220V
            </text>
          </g>
        );

      case 'contacto-fuerza-na':
      case 'contacto-fuerza-nc':
        return (
          <g>
            {/* Internal Contactor Pole Chamber View */}
            <rect x="32" y="18" width="96" height="104" rx="3" fill="#0F172A" stroke="#475569" strokeWidth="1.2" />
            {[52, 80, 108].map((x) => (
              <g key={x}>
                {/* Upper fixed copper busbar */}
                <rect x={x - 7} y="24" width="14" height="24" rx="1" fill="#D97706" />
                <circle cx={x} cy="48" r="4" fill="#E2E8F0" />
                {/* Arc chute plates */}
                <line x1={x - 10} y1="54" x2={x - 6} y2="54" stroke="#64748B" strokeWidth="1.5" />
                <line x1={x + 6} y1="54" x2={x + 10} y2="54" stroke="#64748B" strokeWidth="1.5" />
                {/* Moving silver bridge */}
                <rect
                  x={x - 9}
                  y={componentId === 'contacto-fuerza-nc' ? 50 : 64}
                  width="18"
                  height="9"
                  rx="1"
                  fill="#F59E0B"
                  stroke="#FDE68A"
                  strokeWidth="0.6"
                />
                {/* Lower fixed copper busbar */}
                <rect x={x - 7} y="92" width="14" height="24" rx="1" fill="#D97706" />
                <circle cx={x} cy="92" r="4" fill="#E2E8F0" />
              </g>
            ))}
          </g>
        );

      case 'contacto-aux-na':
      case 'contacto-aux-nc':
        return (
          <g>
            {/* Snap-on Auxiliary Contact Block */}
            <rect x="46" y="20" width="68" height="100" rx="2.5" fill="#334155" stroke="#64748B" strokeWidth="1.2" />
            <rect x="52" y="38" width="56" height="64" rx="2" fill="#0F172A" />
            {renderScrewTerminal(64, 28)}
            {renderScrewTerminal(96, 28)}
            {renderScrewTerminal(64, 112)}
            {renderScrewTerminal(96, 112)}
            <rect
              x="56"
              y="50"
              width="48"
              height="20"
              rx="2"
              fill={componentId === 'contacto-aux-na' ? '#16A34A' : '#D97706'}
            />
            <text x="80" y="63" fill="#FFFFFF" fontSize="8" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              {componentId === 'contacto-aux-na' ? '13-14 NO' : '21-22 NC'}
            </text>
            <text x="80" y="88" fill="#94A3B8" fontSize="6" fontFamily="IBM Plex Mono" textAnchor="middle">
              10A · 690V~
            </text>
          </g>
        );

      case 'temporizador-ton':
      case 'temporizador-tof':
        return (
          <g>
            {/* Modular DIN Industrial Timer Relay */}
            <rect x="48" y="14" width="64" height="112" rx="2.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <rect x="50" y="16" width="60" height="18" fill="#CBD5E1" />
            <rect x="50" y="106" width="60" height="18" fill="#CBD5E1" />
            {renderScrewTerminal(64, 25)}
            {renderScrewTerminal(96, 25)}
            {renderScrewTerminal(64, 115)}
            {renderScrewTerminal(96, 115)}
            <rect x="52" y="36" width="56" height="12" fill="#0F172A" rx="1" />
            <text
              x="80"
              y="45"
              fill={componentId === 'temporizador-ton' ? '#38BDF8' : '#F59E0B'}
              fontSize="7"
              fontFamily="IBM Plex Mono"
              fontWeight="700"
              textAnchor="middle"
            >
              {componentId === 'temporizador-ton' ? 'TON 0.1-30s' : 'TOF 0.1-30s'}
            </text>
            {/* Precision Time Potentiometer Dial */}
            <circle cx="80" cy="70" r="16" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
            <circle cx="80" cy="70" r="11" fill={componentId === 'temporizador-ton' ? '#0284C7' : '#D97706'} />
            <line x1="80" y1="70" x2="88" y2="62" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="64" cy="96" r="3" fill="#22C55E" />
            <circle cx="96" cy="96" r="3" fill="#F59E0B" />
          </g>
        );

      case 'pulsador-na':
      case 'pulsador-nc':
        return (
          <g>
            {/* Industrial 22mm Flush Pushbutton Front + Contact Base */}
            <circle cx="80" cy="70" r="40" fill="#1E293B" stroke="#94A3B8" strokeWidth="3.5" />
            <circle cx="80" cy="70" r="32" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
            <circle
              cx="80"
              cy="70"
              r="26"
              fill={componentId === 'pulsador-na' ? '#16A34A' : '#DC2626'}
              stroke={componentId === 'pulsador-na' ? '#22C55E' : '#EF4444'}
              strokeWidth="2"
            />
            <text x="80" y="76" fill="#FFFFFF" fontSize="16" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              {componentId === 'pulsador-na' ? 'I' : 'O'}
            </text>
          </g>
        );

      case 'pulsador-doble':
        return (
          <g>
            {/* Double-Headed Start/Stop Pushbutton Ø22mm */}
            <rect x="52" y="18" width="56" height="104" rx="28" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
            <rect x="58" y="25" width="44" height="40" rx="18" fill="#16A34A" stroke="#22C55E" strokeWidth="1.5" />
            <text x="80" y="50" fill="#FFFFFF" fontSize="13" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">I</text>
            <rect x="58" y="75" width="44" height="40" rx="18" fill="#DC2626" stroke="#EF4444" strokeWidth="1.5" />
            <text x="80" y="100" fill="#FFFFFF" fontSize="13" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">O</text>
          </g>
        );

      case 'parada-emergencia':
        return (
          <g>
            {/* Yellow Emergency Legend Plate */}
            <rect x="34" y="24" width="92" height="92" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <text x="80" y="36" fill="#0F172A" fontSize="6.5" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              PARADA DE EMERGENCIA
            </text>
            <circle cx="80" cy="73" r="29" fill="#991B1B" />
            <circle cx="80" cy="73" r="25" fill="#DC2626" stroke="#EF4444" strokeWidth="2" />
            {/* Twist-release arrows */}
            <path d="M 67 66 A 14 14 0 0 1 93 66" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="94,61 97,68 89,68" fill="#FFFFFF" />
            <path d="M 93 80 A 14 14 0 0 1 67 80" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="66,85 63,78 71,78" fill="#FFFFFF" />
          </g>
        );

      case 'selector-rotativo':
        return (
          <g>
            {/* 2/3-Position Rotary Selector Switch */}
            <circle cx="80" cy="70" r="38" fill="#1E293B" stroke="#94A3B8" strokeWidth="3.5" />
            <circle cx="80" cy="70" r="29" fill="#0F172A" />
            <text x="58" y="45" fill="#94A3B8" fontSize="7" fontFamily="IBM Plex Mono">MAN</text>
            <text x="90" y="45" fill="#38BDF8" fontSize="7" fontFamily="IBM Plex Mono">AUT</text>
            <rect x="74" y="38" width="12" height="64" rx="4" fill="#F8FAFC" stroke="#64748B" transform="rotate(35 80 70)" />
            <line x1="63" y1="95" x2="97" y2="45" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );

      case 'piloto-luminoso':
        return (
          <g>
            <defs>
              <radialGradient id="pilotLedReal" cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#DCFCE7" />
                <stop offset="45%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#14532D" />
              </radialGradient>
            </defs>
            <circle cx="80" cy="70" r="38" fill="#1E293B" stroke="#94A3B8" strokeWidth="3.5" />
            <circle cx="80" cy="70" r="30" fill="url(#pilotLedReal)" stroke="#16A34A" strokeWidth="1.5" />
            {/* Fresnel diffuser rings */}
            <circle cx="80" cy="70" r="20" fill="none" stroke="#86EFAC" strokeWidth="0.8" opacity="0.55" />
            <circle cx="80" cy="70" r="11" fill="none" stroke="#86EFAC" strokeWidth="0.8" opacity="0.55" />
            <ellipse cx="70" cy="58" rx="6" ry="4" fill="#FFFFFF" opacity="0.5" transform="rotate(-25 70 58)" />
          </g>
        );

      case 'final-carrera':
        return (
          <g>
            {/* Heavy Die-Cast Industrial Limit Switch */}
            <rect x="52" y="54" width="56" height="62" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
            <rect x="57" y="64" width="46" height="44" rx="2" fill="#1E293B" />
            <text x="80" y="88" fill="#CBD5E1" fontSize="6.5" fontFamily="IBM Plex Mono" textAnchor="middle">IP67 · XCKP</text>
            {/* Turret Head + Roller Lever */}
            <rect x="64" y="40" width="32" height="16" rx="2" fill="#475569" stroke="#64748B" />
            <line x1="80" y1="44" x2="54" y2="20" stroke="#CBD5E1" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="52" cy="19" r="9" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="52" cy="19" r="3" fill="#0F172A" />
            {/* Brass Cable Gland */}
            <rect x="72" y="116" width="16" height="12" rx="2" fill="#D97706" />
          </g>
        );

      case 'motor-trifasico':
        return (
          <g>
            {/* Cast-Iron Ribbed 3-Phase Induction Motor */}
            <rect x="34" y="106" width="84" height="10" rx="2" fill="#1E293B" />
            {/* Fan cowl left */}
            <rect x="26" y="42" width="24" height="62" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="1" />
            {/* Stator housing */}
            <rect x="46" y="38" width="66" height="70" rx="3" fill="#2563EB" stroke="#3B82F6" strokeWidth="1.2" />
            {[46, 54, 62, 70, 78, 86, 94, 102].map((y) => (
              <line key={y} x1="48" y1={y} x2="110" y2={y} stroke="#172554" strokeWidth="2.5" />
            ))}
            {/* Terminal Box on top */}
            <rect x="62" y="20" width="34" height="20" rx="2" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1" />
            <text x="79" y="33" fill="#E2E8F0" fontSize="6" fontFamily="IBM Plex Mono" textAnchor="middle">3~ IE3</text>
            {/* Front Endbell + Machined Output Shaft */}
            <rect x="112" y="44" width="12" height="58" rx="2" fill="#1E40AF" />
            <rect x="124" y="64" width="22" height="16" rx="1.5" fill="#CBD5E1" stroke="#64748B" />
            <rect x="128" y="64" width="14" height="3.5" fill="#64748B" />
          </g>
        );

      case 'motor-monofasico':
        return (
          <g>
            <rect x="36" y="106" width="80" height="9" rx="2" fill="#1E293B" />
            <rect x="34" y="44" width="76" height="64" rx="4" fill="#475569" stroke="#64748B" strokeWidth="1.2" />
            {/* Start Capacitor Cylinder */}
            <rect x="52" y="22" width="40" height="22" rx="7" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
            <text x="72" y="36" fill="#0F172A" fontSize="7" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              40µF
            </text>
            <rect x="110" y="68" width="22" height="14" rx="1.5" fill="#E2E8F0" stroke="#64748B" />
          </g>
        );

      case 'transformador':
        return (
          <g>
            {/* Industrial Control Transformer */}
            <rect x="36" y="24" width="88" height="92" rx="3" fill="#475569" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Top Terminal Block */}
            <rect x="42" y="26" width="76" height="18" rx="1.5" fill="#0F172A" />
            {[52, 66, 94, 108].map((x, idx) => renderScrewTerminal(x, 35, `tr-${idx}`))}
            {/* Copper Windings Window */}
            <rect x="46" y="50" width="68" height="48" rx="3" fill="#B45309" stroke="#F59E0B" strokeWidth="1" />
            <line x1="46" y1="66" x2="114" y2="66" stroke="#F59E0B" strokeWidth="1.2" />
            <line x1="46" y1="82" x2="114" y2="82" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="80" y="109" fill="#E2E8F0" fontSize="6.5" fontFamily="IBM Plex Mono" textAnchor="middle">
              400V / 24VAC
            </text>
          </g>
        );

      case 'fuente-dc':
        return (
          <g>
            {/* DIN-Rail Switched-Mode Power Supply 24VDC */}
            <rect x="40" y="14" width="80" height="112" rx="3" fill="#334155" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Cooling perforation slots */}
            {[24, 32, 40, 48].map((y) => (
              <line key={y} x1="48" y1={y} x2="112" y2={y} stroke="#0F172A" strokeWidth="3.5" />
            ))}
            <rect x="46" y="58" width="68" height="36" rx="2" fill="#0F172A" stroke="#475569" />
            <text x="80" y="74" fill="#38BDF8" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
              24 VDC
            </text>
            <text x="80" y="86" fill="#94A3B8" fontSize="6" fontFamily="IBM Plex Mono" textAnchor="middle">
              5A · 120W
            </text>
            <circle cx="54" cy="70" r="3" fill="#22C55E" />
            {/* Green Output Terminal Block */}
            <rect x="48" y="102" width="64" height="18" rx="1.5" fill="#16A34A" />
            {[58, 72, 88, 102].map((x, idx) => renderScrewTerminal(x, 111, `dc-${idx}`))}
          </g>
        );

      case 'lineas-trifasicas':
        return (
          <g>
            {/* Industrial 3-Phase Distribution Busbars */}
            <rect x="26" y="24" width="108" height="92" rx="4" fill="#0F172A" stroke="#334155" />
            {[
              { y: 38, color: '#B45309', label: 'L1' },
              { y: 64, color: '#475569', label: 'L2' },
              { y: 90, color: '#64748B', label: 'L3' },
            ].map((bar) => (
              <g key={bar.label}>
                <rect x="34" y={bar.y} width="92" height="14" rx="2" fill={bar.color} stroke="#F59E0B" strokeWidth="0.8" />
                <rect x="44" y={bar.y + 2} width="10" height="10" rx="1" fill="#DC2626" />
                <rect x="106" y={bar.y + 2} width="10" height="10" rx="1" fill="#DC2626" />
                <text x="80" y={bar.y + 10} fill="#FFFFFF" fontSize="7.5" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
                  {bar.label}
                </text>
              </g>
            ))}
          </g>
        );

      case 'neutro-tierra':
        return (
          <g>
            {/* Blue Neutral DIN Block + Green/Yellow Brass PE Ground Terminal */}
            <rect x="28" y="26" width="104" height="34" rx="3" fill="#1D4ED8" stroke="#60A5FA" />
            {[44, 62, 80, 98, 116].map((x, idx) => renderScrewTerminal(x, 43, `n-${idx}`))}
            <rect x="28" y="76" width="104" height="34" rx="3" fill="#16A34A" stroke="#FACC15" strokeWidth="1.5" />
            <rect x="34" y="81" width="92" height="24" rx="2" fill="#FACC15" opacity="0.85" />
            {[44, 62, 80, 98, 116].map((x, idx) => renderScrewTerminal(x, 93, `pe-${idx}`))}
          </g>
        );

      default:
        return <rect x="40" y="30" width="80" height="80" rx="4" fill="#1E293B" stroke="#38BDF8" />;
    }
  };

  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden="true">
      {renderComponent()}
    </svg>
  );
};
