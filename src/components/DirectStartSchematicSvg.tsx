import React from 'react';

export const DirectStartSchematicSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => {
  return (
    <svg
      viewBox="0 0 1120 740"
      className={className}
      role="img"
      aria-label="Esquema Eléctrico Arranque Directo de Motor Trifásico Fuerza y Mando bajo norma IEC 60617"
    >
      {/* Blueprint CAD Sheet Background */}
      <defs>
        <pattern id="cadFineGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(56, 189, 248, 0.08)" strokeWidth="0.7" />
        </pattern>
        <pattern id="cadMajorGrid" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" fill="url(#cadFineGrid)" />
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(56, 189, 248, 0.16)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="1120" height="740" fill="#071122" />
      <rect x="24" y="24" width="1072" height="692" fill="url(#cadMajorGrid)" stroke="#38BDF8" strokeWidth="1.8" />

      {/* CAD Coordinate Frame Markers */}
      {[1, 2, 3, 4, 5, 6].map((col, idx) => (
        <g key={col}>
          <line x1={24 + idx * 178.6} y1="24" x2={24 + idx * 178.6} y2="38" stroke="#38BDF8" strokeWidth="1" />
          <text x={113 + idx * 178.6} y="35" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
            {col}
          </text>
        </g>
      ))}
      {['A', 'B', 'C', 'D'].map((row, idx) => (
        <g key={row}>
          <line x1="24" y1={24 + idx * 173} x2="38" y2={24 + idx * 173} stroke="#38BDF8" strokeWidth="1" />
          <text x="31" y={110 + idx * 173} fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
            {row}
          </text>
        </g>
      ))}

      {/* Zone Titles */}
      <text x="80" y="62" fill="#38BDF8" fontSize="14" fontFamily="Chakra Petch" fontWeight="700">
        CIRCUITO DE FUERZA / POTENCIA (3~ 400 VAC · 60 Hz)
      </text>
      <line x1="560" y1="48" x2="560" y2="590" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="8 6" />
      <text x="600" y="62" fill="#F59E0B" fontSize="14" fontFamily="Chakra Petch" fontWeight="700">
        CIRCUITO DE MANDO Y SEÑALIZACIÓN (220 VAC)
      </text>

      {/* ================================================================= */}
      {/* LEFT SIDE: CIRCUITO DE FUERZA (POWER)                             */}
      {/* ================================================================= */}

      {/* 3-Phase Busbars L1, L2, L3, PE */}
      <line x1="70" y1="95" x2="520" y2="95" stroke="#B45309" strokeWidth="3.2" />
      <text x="74" y="88" fill="#F59E0B" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">L1</text>

      <line x1="70" y1="120" x2="520" y2="120" stroke="#E2E8F0" strokeWidth="3.2" />
      <text x="74" y="113" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">L2</text>

      <line x1="70" y1="145" x2="520" y2="145" stroke="#94A3B8" strokeWidth="3.2" />
      <text x="74" y="138" fill="#94A3B8" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">L3</text>

      <line x1="70" y1="170" x2="430" y2="170" stroke="#22C55E" strokeWidth="2.4" strokeDasharray="10 4" />
      <text x="74" y="164" fill="#4ADE80" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">PE</text>

      {/* Vertical Feed Drops L1 (210), L2 (270), L3 (330) */}
      <circle cx="210" cy="95" r="4" fill="#F59E0B" />
      <circle cx="270" cy="120" r="4" fill="#E2E8F0" />
      <circle cx="330" cy="145" r="4" fill="#94A3B8" />
      <circle cx="395" cy="170" r="4" fill="#22C55E" />

      <line x1="210" y1="95" x2="210" y2="215" stroke="#F59E0B" strokeWidth="2.8" />
      <line x1="270" y1="120" x2="270" y2="215" stroke="#E2E8F0" strokeWidth="2.8" />
      <line x1="330" y1="145" x2="330" y2="215" stroke="#94A3B8" strokeWidth="2.8" />

      {/* Q1: Disyuntor Termomagnético 3P */}
      <text x="148" y="242" fill="#38BDF8" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700">Q1</text>
      <text x="122" y="258" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">ITM 3P</text>
      {[210, 270, 330].map((x, idx) => (
        <g key={`q1-${x}`}>
          <line x1={x - 5} y1="210" x2={x + 5} y2="220" stroke="#38BDF8" strokeWidth="2" />
          <line x1={x + 5} y1="210" x2={x - 5} y2="220" stroke="#38BDF8" strokeWidth="2" />
          <line x1={x} y1="262" x2={x - 13} y2="220" stroke="#E2E8F0" strokeWidth="2.8" strokeLinecap="round" />
          <text x={x + 6} y="210" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
          <text x={x + 6} y="274" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
          <line x1={x} y1="262" x2={x} y2="328" stroke="#E2E8F0" strokeWidth="2.8" />
        </g>
      ))}
      <line x1="176" y1="242" x2="323" y2="242" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* KM1: Contactor Trifásico de Potencia */}
      <text x="144" y="356" fill="#38BDF8" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700">KM1</text>
      <text x="115" y="372" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">Contactor</text>
      {[210, 270, 330].map((x, idx) => (
        <g key={`km1-${x}`}>
          <path d={`M ${x - 4} 328 A 4 4 0 0 1 ${x + 4} 328`} fill="none" stroke="#38BDF8" strokeWidth="1.8" />
          <line x1={x} y1="376" x2={x - 13} y2="332" stroke="#E2E8F0" strokeWidth="2.8" strokeLinecap="round" />
          <text x={x + 6} y="324" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
          <text x={x + 6} y="388" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
          <line x1={x} y1="376" x2={x} y2="438" stroke="#E2E8F0" strokeWidth="2.8" />
        </g>
      ))}
      <line x1="184" y1="354" x2="323" y2="354" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* F2: Relé Térmico */}
      <text x="148" y="460" fill="#F59E0B" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700">F2</text>
      <text x="116" y="476" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">Relé Térm.</text>
      {[210, 270, 330].map((x, idx) => (
        <g key={`f2-${x}`}>
          <polyline
            points={`${x},438 ${x - 10},438 ${x - 10},458 ${x},458`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.6"
          />
          <line x1={x} y1="458" x2={x} y2="545" stroke="#E2E8F0" strokeWidth="2.8" />
          <text x={x + 6} y="434" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
          <text x={x + 6} y="472" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
        </g>
      ))}
      <line x1="180" y1="448" x2="320" y2="448" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Motor M1 Trifásico */}
      <line x1="395" y1="170" x2="395" y2="585" stroke="#22C55E" strokeWidth="2.2" strokeDasharray="8 4" />
      <line x1="395" y1="585" x2="316" y2="585" stroke="#22C55E" strokeWidth="2.2" />
      <text x="192" y="534" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">U1</text>
      <text x="252" y="534" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">V1</text>
      <text x="312" y="534" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">W1</text>
      <text x="342" y="578" fill="#4ADE80" fontSize="10" fontFamily="IBM Plex Mono">PE</text>

      <circle cx="270" cy="590" r="46" fill="#071122" stroke="#E2E8F0" strokeWidth="2.8" />
      <circle cx="270" cy="590" r="38" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 3" />
      <text x="270" y="588" fill="#FFFFFF" fontSize="22" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">M</text>
      <text x="270" y="610" fill="#38BDF8" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="600" textAnchor="middle">3~</text>
      <text x="190" y="600" fill="#38BDF8" fontSize="15" fontFamily="IBM Plex Mono" fontWeight="700">M1</text>

      {/* ================================================================= */}
      {/* RIGHT SIDE: CIRCUITO DE MANDO (CONTROL)                           */}
      {/* ================================================================= */}

      {/* Control Bus L (Top) and N (Bottom) */}
      <line x1="590" y1="95" x2="1040" y2="95" stroke="#38BDF8" strokeWidth="2.2" />
      <text x="595" y="88" fill="#38BDF8" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">L (Fase Mando)</text>

      <line x1="590" y1="590" x2="1040" y2="590" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="8 4" />
      <text x="595" y="608" fill="#60A5FA" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600">N (Neutro 220V)</text>

      {/* Q2: ITM Control 1P */}
      <line x1="720" y1="95" x2="720" y2="122" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="720" cy="95" r="3.5" fill="#38BDF8" />
      <line x1="715" y1="118" x2="725" y2="128" stroke="#38BDF8" strokeWidth="1.8" />
      <line x1="725" y1="118" x2="715" y2="128" stroke="#38BDF8" strokeWidth="1.8" />
      <line x1="720" y1="158" x2="710" y2="125" stroke="#E2E8F0" strokeWidth="2.2" />
      <text x="730" y="120" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">1</text>
      <text x="730" y="160" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">2</text>
      <text x="682" y="142" fill="#38BDF8" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">Q2</text>
      <line x1="720" y1="158" x2="720" y2="188" stroke="#38BDF8" strokeWidth="2" />

      {/* F2 Thermal Relay Aux Contacts (95-96 NC & 97-98 NA) */}
      {/* Split line after Q2 */}
      <line x1="720" y1="188" x2="960" y2="188" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="720" cy="188" r="3" fill="#38BDF8" />

      {/* Branch 1: F2 (95-96 NC) */}
      <line x1="720" y1="188" x2="720" y2="210" stroke="#38BDF8" strokeWidth="2" />
      <line x1="708" y1="210" x2="720" y2="210" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="720" y1="246" x2="707" y2="206" stroke="#F59E0B" strokeWidth="2.2" />
      <text x="730" y="210" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">95</text>
      <text x="730" y="246" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">96</text>
      <text x="680" y="232" fill="#F59E0B" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">F2</text>
      <line x1="720" y1="246" x2="720" y2="278" stroke="#38BDF8" strokeWidth="2" />

      {/* S0: Pulsador de Paro (NC) */}
      <line x1="708" y1="278" x2="720" y2="278" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="720" y1="316" x2="707" y2="274" stroke="#EF4444" strokeWidth="2.4" />
      {/* Pushbutton actuator */}
      <line x1="678" y1="296" x2="712" y2="296" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="3 3" />
      <polyline points="670,288 678,288 678,304 670,304" fill="none" stroke="#EF4444" strokeWidth="2" />
      <text x="730" y="280" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">1</text>
      <text x="730" y="318" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">2</text>
      <text x="642" y="300" fill="#EF4444" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">S0</text>

      {/* Wire down to parallel junction (S1 // KM1 13-14) */}
      <line x1="720" y1="316" x2="720" y2="348" stroke="#38BDF8" strokeWidth="2" />
      <line x1="720" y1="348" x2="825" y2="348" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="720" cy="348" r="3" fill="#38BDF8" />

      {/* S1: Pulsador de Marcha (NA 3-4) */}
      <line x1="720" y1="348" x2="720" y2="370" stroke="#38BDF8" strokeWidth="2" />
      <line x1="720" y1="408" x2="704" y2="372" stroke="#22C55E" strokeWidth="2.4" />
      <line x1="678" y1="390" x2="711" y2="390" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="3 3" />
      <polyline points="670,382 678,382 678,398 670,398" fill="none" stroke="#22C55E" strokeWidth="2" />
      <text x="730" y="372" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">3</text>
      <text x="730" y="410" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">4</text>
      <text x="642" y="394" fill="#22C55E" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">S1</text>
      <line x1="720" y1="408" x2="720" y2="436" stroke="#38BDF8" strokeWidth="2" />

      {/* KM1 (13-14) Enclavamiento / Auto-retención */}
      <line x1="825" y1="348" x2="825" y2="370" stroke="#38BDF8" strokeWidth="2" />
      <line x1="825" y1="408" x2="809" y2="372" stroke="#38BDF8" strokeWidth="2.4" />
      <text x="834" y="372" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">13</text>
      <text x="834" y="410" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">14</text>
      <text x="850" y="394" fill="#38BDF8" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">KM1</text>
      <line x1="825" y1="408" x2="825" y2="436" stroke="#38BDF8" strokeWidth="2" />

      {/* Rejoin S1 & KM1(13-14) -> Coil KM1 + Pilot H1 */}
      <line x1="720" y1="436" x2="885" y2="436" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="720" cy="436" r="3" fill="#38BDF8" />
      <circle cx="825" cy="436" r="3" fill="#38BDF8" />

      {/* Bobina KM1 (A1 - A2) */}
      <line x1="720" y1="436" x2="720" y2="482" stroke="#38BDF8" strokeWidth="2" />
      <rect x="698" y="482" width="44" height="44" fill="#071122" stroke="#38BDF8" strokeWidth="2.4" />
      <text x="720" y="509" fill="#FFFFFF" fontSize="13" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">
        KM1
      </text>
      <text x="730" y="476" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">A1</text>
      <text x="730" y="540" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">A2</text>
      <line x1="720" y1="526" x2="720" y2="590" stroke="#60A5FA" strokeWidth="2" />
      <circle cx="720" cy="590" r="3.5" fill="#60A5FA" />

      {/* Piloto H1 Verde (Marcha) en paralelo con KM1 */}
      <line x1="885" y1="436" x2="885" y2="484" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="885" cy="504" r="20" fill="#071122" stroke="#22C55E" strokeWidth="2.2" />
      <line x1="871" y1="490" x2="899" y2="518" stroke="#22C55E" strokeWidth="2" />
      <line x1="899" y1="490" x2="871" y2="518" stroke="#22C55E" strokeWidth="2" />
      <text x="894" y="478" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">X1</text>
      <text x="894" y="538" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">X2</text>
      <text x="912" y="508" fill="#22C55E" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700">H1</text>
      <text x="912" y="522" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">Marcha</text>
      <line x1="885" y1="524" x2="885" y2="590" stroke="#60A5FA" strokeWidth="2" />
      <circle cx="885" cy="590" r="3.5" fill="#60A5FA" />

      {/* Branch 2: F2 (97-98 NA) -> Piloto H2 Falla Térmica */}
      <line x1="960" y1="188" x2="960" y2="210" stroke="#38BDF8" strokeWidth="2" />
      <line x1="960" y1="246" x2="944" y2="212" stroke="#F59E0B" strokeWidth="2.2" />
      <text x="969" y="210" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">97</text>
      <text x="969" y="246" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">98</text>
      <text x="986" y="232" fill="#F59E0B" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700">F2</text>
      <line x1="960" y1="246" x2="960" y2="484" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="960" cy="504" r="20" fill="#071122" stroke="#F59E0B" strokeWidth="2.2" />
      <line x1="946" y1="490" x2="974" y2="518" stroke="#F59E0B" strokeWidth="2" />
      <line x1="974" y1="490" x2="946" y2="518" stroke="#F59E0B" strokeWidth="2" />
      <text x="986" y="508" fill="#F59E0B" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="700">H2</text>
      <text x="986" y="522" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">Falla</text>
      <line x1="960" y1="524" x2="960" y2="590" stroke="#60A5FA" strokeWidth="2" />
      <circle cx="960" cy="590" r="3.5" fill="#60A5FA" />

      {/* ================================================================= */}
      {/* CAD TITLE BLOCK (CAJETÍN TÉCNICO)                                 */}
      {/* ================================================================= */}
      <g transform="translate(560, 626)">
        <rect x="0" y="0" width="536" height="90" fill="#091326" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="0" y1="34" x2="536" y2="34" stroke="#38BDF8" strokeWidth="1" />
        <line x1="340" y1="34" x2="340" y2="90" stroke="#38BDF8" strokeWidth="1" />
        <line x1="440" y1="34" x2="440" y2="90" stroke="#38BDF8" strokeWidth="1" />

        <text x="14" y="22" fill="#FFFFFF" fontSize="13" fontFamily="Chakra Petch" fontWeight="700">
          ARRANQUE DIRECTO DE MOTOR TRIFÁSICO (FUERZA Y MANDO)
        </text>
        <text x="14" y="54" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">
          PROYECTO: SUITE DE AUTOMATIZACIÓN INDUSTRIAL · MCOASAC ELECTRIC
        </text>
        <text x="14" y="75" fill="#38BDF8" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">
          AUTOR: ÓSCAR ANÍBAL MEJÍA CASTILLO
        </text>

        <text x="352" y="53" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">NORMA</text>
        <text x="352" y="74" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">IEC 60617</text>

        <text x="452" y="53" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">PLANO N°</text>
        <text x="452" y="74" fill="#F59E0B" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">EL-001</text>
      </g>
    </svg>
  );
};
