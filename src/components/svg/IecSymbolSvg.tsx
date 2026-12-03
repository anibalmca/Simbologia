import React from 'react';

interface IecSymbolSvgProps {
  componentId: string;
  className?: string;
}

export const IecSymbolSvg: React.FC<IecSymbolSvgProps> = ({ componentId, className = 'w-full h-full' }) => {
  const strokeMain = '#E2E8F0';
  const strokeAccent = '#38BDF8';
  const strokeAmber = '#F59E0B';

  const renderSymbol = () => {
    switch (componentId) {
      case 'itm-1p':
        return (
          <g>
            {/* Vertical conductor */}
            <line x1="80" y1="16" x2="80" y2="48" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="92" x2="80" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            {/* Breaker cross x */}
            <line x1="74" y1="42" x2="86" y2="54" stroke={strokeAccent} strokeWidth="2" />
            <line x1="86" y1="42" x2="74" y2="54" stroke={strokeAccent} strokeWidth="2" />
            {/* Switch blade */}
            <line x1="80" y1="92" x2="62" y2="52" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
            {/* Thermal & Magnetic trip mechanism dashed link */}
            <line x1="42" y1="72" x2="70" y2="72" stroke={strokeAmber} strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Thermal arch + Magnetic box */}
            <rect x="30" y="54" width="14" height="16" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
            <text x="37" y="65" fill={strokeAccent} fontSize="8" fontFamily="IBM Plex Mono" textAnchor="middle">I&gt;</text>
            <path d="M 30 78 H 44 A 6 6 0 0 1 30 78 Z" fill="none" stroke={strokeAmber} strokeWidth="1.8" />
            {/* Terminals */}
            <circle cx="80" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="80" cy="124" r="2.8" fill={strokeAccent} />
            <text x="90" y="24" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">1</text>
            <text x="90" y="122" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">2</text>
            <text x="108" y="75" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">Q1</text>
          </g>
        );

      case 'itm-3p':
        return (
          <g>
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="48" stroke={strokeMain} strokeWidth="2.2" />
                <line x1={x} y1="90" x2={x} y2="122" stroke={strokeMain} strokeWidth="2.2" />
                {/* Cross */}
                <line x1={x - 4} y1="44" x2={x + 4} y2="52" stroke={strokeAccent} strokeWidth="1.8" />
                <line x1={x + 4} y1="44" x2={x - 4} y2="52" stroke={strokeAccent} strokeWidth="1.8" />
                {/* Blade */}
                <line x1={x} y1="90" x2={x - 11} y2="54" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx={x} cy="18" r="2.4" fill={strokeAccent} />
                <circle cx={x} cy="122" r="2.4" fill={strokeAccent} />
                <text x={x + 5} y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
                <text x={x + 5} y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
              </g>
            ))}
            {/* Mechanical gang bar */}
            <line x1="36" y1="72" x2="104" y2="72" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="4 3" />
            <rect x="20" y="64" width="16" height="16" fill="none" stroke={strokeAccent} strokeWidth="1.6" />
            <text x="28" y="75" fill={strokeAccent} fontSize="8" fontFamily="IBM Plex Mono" textAnchor="middle">3P</text>
            <text x="128" y="75" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">Q1</text>
          </g>
        );

      case 'id-rcd':
        return (
          <g>
            {/* L and N poles */}
            {[62, 98].map((x, i) => (
              <g key={x}>
                <line x1={x} y1="16" x2={x} y2="46" stroke={strokeMain} strokeWidth="2.2" />
                <line x1={x} y1="84" x2={x} y2="124" stroke={strokeMain} strokeWidth="2.2" />
                <line x1={x} y1="84" x2={x - 12} y2="50" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx={x} cy="16" r="2.5" fill={strokeAccent} />
                <circle cx={x} cy="124" r="2.5" fill={strokeAccent} />
                <text x={x + 6} y="23" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{i === 0 ? '1' : 'N'}</text>
                <text x={x + 6} y="122" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{i === 0 ? '2' : 'N'}</text>
              </g>
            ))}
            {/* Toroid around lines */}
            <ellipse cx="80" cy="102" rx="28" ry="8" fill="none" stroke={strokeAmber} strokeWidth="2" />
            <line x1="52" y1="102" x2="34" y2="102" stroke={strokeAmber} strokeWidth="1.6" />
            <line x1="34" y1="102" x2="34" y2="66" stroke={strokeAmber} strokeWidth="1.6" />
            <line x1="34" y1="66" x2="90" y2="66" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="3 3" />
            <text x="27" y="57" fill={strokeAccent} fontSize="9" fontFamily="IBM Plex Mono">IΔn</text>
          </g>
        );

      case 'guardamotor':
        return (
          <g>
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="16" x2={x} y2="42" stroke={strokeMain} strokeWidth="2.1" />
                <line x1={x} y1="74" x2={x} y2="90" stroke={strokeMain} strokeWidth="2.1" />
                {/* Thermal step */}
                <polyline points={`${x},90 ${x - 6},90 ${x - 6},100 ${x},100`} fill="none" stroke={strokeAmber} strokeWidth="1.8" />
                <line x1={x} y1="100" x2={x} y2="124" stroke={strokeMain} strokeWidth="2.1" />
                {/* Breaker cross & blade */}
                <line x1={x - 4} y1="38" x2={x + 4} y2="46" stroke={strokeAccent} strokeWidth="1.7" />
                <line x1={x + 4} y1="38" x2={x - 4} y2="46" stroke={strokeAccent} strokeWidth="1.7" />
                <line x1={x} y1="74" x2={x - 10} y2="46" stroke={strokeMain} strokeWidth="2.1" />
                <circle cx={x} cy="16" r="2.3" fill={strokeAccent} />
                <circle cx={x} cy="124" r="2.3" fill={strokeAccent} />
                <text x={x + 4} y="24" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
              </g>
            ))}
            <line x1="28" y1="60" x2="105" y2="60" stroke={strokeAmber} strokeWidth="1.3" strokeDasharray="3 3" />
            <rect x="14" y="52" width="14" height="16" fill="none" stroke={strokeAccent} strokeWidth="1.5" />
            <text x="21" y="63" fill={strokeAccent} fontSize="8" fontFamily="IBM Plex Mono" textAnchor="middle">M</text>
            <text x="128" y="64" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">QM</text>
          </g>
        );

      case 'rele-termico':
        return (
          <g>
            {[42, 66, 90].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="48" stroke={strokeMain} strokeWidth="2" />
                <polyline points={`${x},48 ${x - 7},48 ${x - 7},64 ${x},64`} fill="none" stroke={strokeAmber} strokeWidth="2" />
                <line x1={x} y1="64" x2={x} y2="118" stroke={strokeMain} strokeWidth="2" />
                <circle cx={x} cy="18" r="2.2" fill={strokeAccent} />
                <circle cx={x} cy="118" r="2.2" fill={strokeAccent} />
                <text x={x + 4} y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
              </g>
            ))}
            {/* Dashed mechanical coupling to aux contact 95-96 */}
            <line x1="90" y1="56" x2="124" y2="56" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="126" y1="26" x2="126" y2="46" stroke={strokeMain} strokeWidth="2" />
            <line x1="126" y1="46" x2="119" y2="46" stroke={strokeMain} strokeWidth="2" />
            <line x1="126" y1="78" x2="126" y2="108" stroke={strokeMain} strokeWidth="2" />
            <line x1="126" y1="78" x2="118" y2="44" stroke={strokeAccent} strokeWidth="2" />
            <text x="132" y="36" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">95</text>
            <text x="132" y="96" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">96</text>
            <text x="18" y="60" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">F2</text>
          </g>
        );

      case 'fusible':
        return (
          <g>
            <line x1="80" y1="16" x2="80" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <rect x="66" y="42" width="28" height="56" fill="#071122" stroke={strokeMain} strokeWidth="2.2" />
            {/* Continuous center wire inside fuse */}
            <line x1="80" y1="42" x2="80" y2="98" stroke={strokeAmber} strokeWidth="2.2" />
            <circle cx="80" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="80" cy="124" r="2.8" fill={strokeAccent} />
            <text x="102" y="74" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">F1</text>
            <text x="89" y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">1</text>
            <text x="89" y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">2</text>
          </g>
        );

      case 'seccionador':
        return (
          <g>
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="48" stroke={strokeMain} strokeWidth="2.2" />
                <line x1={x} y1="90" x2={x} y2="122" stroke={strokeMain} strokeWidth="2.2" />
                {/* Disconnector horizontal bar */}
                <line x1={x - 5} y1="48" x2={x + 5} y2="48" stroke={strokeAmber} strokeWidth="2.2" />
                <line x1={x} y1="90" x2={x - 11} y2="54" stroke={strokeMain} strokeWidth="2.2" />
                <circle cx={x} cy="18" r="2.3" fill={strokeAccent} />
                <circle cx={x} cy="122" r="2.3" fill={strokeAccent} />
                <text x={x + 5} y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
              </g>
            ))}
            <line x1="30" y1="72" x2="104" y2="72" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx="24" cy="72" r="6" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
            <text x="128" y="76" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">QS</text>
          </g>
        );

      case 'contactor-3p':
        return (
          <g>
            {/* Coil on left */}
            <line x1="36" y1="22" x2="36" y2="52" stroke={strokeMain} strokeWidth="2" />
            <rect x="22" y="52" width="28" height="36" fill="none" stroke={strokeAccent} strokeWidth="2.2" />
            <line x1="36" y1="88" x2="36" y2="118" stroke={strokeMain} strokeWidth="2" />
            <text x="42" y="34" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A1</text>
            <text x="42" y="114" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A2</text>
            <text x="36" y="74" fill={strokeAccent} fontSize="9" fontFamily="IBM Plex Mono" textAnchor="middle">KM1</text>
            {/* Mechanical dashed link */}
            <line x1="50" y1="70" x2="122" y2="70" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="3 3" />
            {/* 3 power poles */}
            {[74, 100, 126].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="22" x2={x} y2="52" stroke={strokeMain} strokeWidth="2" />
                <line x1={x} y1="88" x2={x} y2="118" stroke={strokeMain} strokeWidth="2" />
                <line x1={x} y1="88" x2={x - 10} y2="55" stroke={strokeMain} strokeWidth="2" />
                <circle cx={x} cy="22" r="2" fill={strokeAccent} />
                <circle cx={x} cy="118" r="2" fill={strokeAccent} />
                <text x={x + 4} y="30" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
              </g>
            ))}
          </g>
        );

      case 'contacto-fuerza-na':
        return (
          <g>
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="50" stroke={strokeMain} strokeWidth="2.4" />
                <line x1={x} y1="90" x2={x} y2="122" stroke={strokeMain} strokeWidth="2.4" />
                <line x1={x} y1="90" x2={x - 12} y2="53" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
                {/* Contactor circle arc */}
                <path d={`M ${x - 3} 50 A 3 3 0 0 1 ${x + 3} 50`} fill="none" stroke={strokeAccent} strokeWidth="1.5" />
                <circle cx={x} cy="18" r="2.4" fill={strokeAccent} />
                <circle cx={x} cy="122" r="2.4" fill={strokeAccent} />
                <text x={x + 5} y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
                <text x={x + 5} y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
              </g>
            ))}
            <line x1="32" y1="70" x2="104" y2="70" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="128" y="74" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">KM</text>
          </g>
        );

      case 'contacto-fuerza-nc':
        return (
          <g>
            {[50, 80, 110].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="50" stroke={strokeMain} strokeWidth="2.4" />
                <line x1={x - 9} y1="50" x2={x} y2="50" stroke={strokeMain} strokeWidth="2.4" />
                <line x1={x} y1="90" x2={x} y2="122" stroke={strokeMain} strokeWidth="2.4" />
                <line x1={x} y1="90" x2={x - 10} y2="46" stroke={strokeAmber} strokeWidth="2.4" strokeLinecap="round" />
                <circle cx={x} cy="18" r="2.4" fill={strokeAccent} />
                <circle cx={x} cy="122" r="2.4" fill={strokeAccent} />
                <text x={x + 5} y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 1}</text>
                <text x={x + 5} y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">{idx * 2 + 2}</text>
              </g>
            ))}
            <line x1="30" y1="70" x2="104" y2="70" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="128" y="74" fill={strokeAmber} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="600">NC</text>
          </g>
        );

      case 'contacto-aux-na':
        return (
          <g>
            <line x1="80" y1="16" x2="80" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="90" x2="80" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="90" x2="62" y2="52" stroke={strokeAccent} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="80" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="80" cy="124" r="2.8" fill={strokeAccent} />
            <text x="90" y="25" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">13</text>
            <text x="90" y="122" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">14</text>
            <text x="36" y="74" fill={strokeAccent} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">NA</text>
          </g>
        );

      case 'contacto-aux-nc':
        return (
          <g>
            <line x1="80" y1="16" x2="80" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="68" y1="50" x2="80" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="90" x2="80" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="90" x2="66" y2="45" stroke={strokeAmber} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="80" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="80" cy="124" r="2.8" fill={strokeAccent} />
            <text x="90" y="25" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">21</text>
            <text x="90" y="122" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono">22</text>
            <text x="36" y="74" fill={strokeAmber} fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">NC</text>
          </g>
        );

      case 'temporizador-ton':
        return (
          <g>
            {/* TON Coil with X box */}
            <line x1="48" y1="20" x2="48" y2="48" stroke={strokeMain} strokeWidth="2" />
            <line x1="48" y1="88" x2="48" y2="120" stroke={strokeMain} strokeWidth="2" />
            <rect x="28" y="48" width="12" height="40" fill="none" stroke={strokeAccent} strokeWidth="2" />
            <line x1="28" y1="48" x2="40" y2="88" stroke={strokeAccent} strokeWidth="1.6" />
            <line x1="40" y1="48" x2="28" y2="88" stroke={strokeAccent} strokeWidth="1.6" />
            <rect x="40" y="48" width="24" height="40" fill="none" stroke={strokeMain} strokeWidth="2" />
            <text x="52" y="72" fill={strokeAccent} fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">KT</text>
            <text x="54" y="30" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A1</text>
            <text x="54" y="114" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A2</text>
            {/* Delayed NA contact with parachute arc */}
            <line x1="112" y1="20" x2="112" y2="50" stroke={strokeMain} strokeWidth="2" />
            <line x1="112" y1="90" x2="112" y2="120" stroke={strokeMain} strokeWidth="2" />
            <line x1="112" y1="90" x2="96" y2="54" stroke={strokeMain} strokeWidth="2" />
            <line x1="64" y1="70" x2="104" y2="70" stroke={strokeAmber} strokeWidth="1.3" strokeDasharray="3 3" />
            <path d="M 88 64 Q 82 70 88 76" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
            <text x="119" y="30" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">67</text>
            <text x="119" y="114" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">68</text>
          </g>
        );

      case 'temporizador-tof':
        return (
          <g>
            {/* TOF Coil with filled black left box */}
            <line x1="48" y1="20" x2="48" y2="48" stroke={strokeMain} strokeWidth="2" />
            <line x1="48" y1="88" x2="48" y2="120" stroke={strokeMain} strokeWidth="2" />
            <rect x="28" y="48" width="12" height="40" fill={strokeAmber} stroke={strokeAmber} strokeWidth="2" />
            <rect x="40" y="48" width="24" height="40" fill="none" stroke={strokeMain} strokeWidth="2" />
            <text x="52" y="72" fill={strokeAmber} fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">KT</text>
            <text x="54" y="30" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A1</text>
            <text x="54" y="114" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">A2</text>
            {/* Delayed TOF contact */}
            <line x1="112" y1="20" x2="112" y2="50" stroke={strokeMain} strokeWidth="2" />
            <line x1="112" y1="90" x2="112" y2="120" stroke={strokeMain} strokeWidth="2" />
            <line x1="112" y1="90" x2="96" y2="54" stroke={strokeMain} strokeWidth="2" />
            <line x1="64" y1="70" x2="104" y2="70" stroke={strokeAmber} strokeWidth="1.3" strokeDasharray="3 3" />
            <path d="M 85 64 Q 91 70 85 76" fill="none" stroke={strokeAmber} strokeWidth="1.8" />
            <text x="119" y="30" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">57</text>
            <text x="119" y="114" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">58</text>
          </g>
        );

      case 'pulsador-na':
        return (
          <g>
            <line x1="90" y1="16" x2="90" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="90" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="72" y2="52" stroke="#22C55E" strokeWidth="2.6" strokeLinecap="round" />
            {/* Pushbutton actuator */}
            <line x1="42" y1="70" x2="80" y2="70" stroke={strokeAmber} strokeWidth="1.6" strokeDasharray="3 3" />
            <polyline points="34,62 42,62 42,78 34,78" fill="none" stroke="#22C55E" strokeWidth="2.2" />
            <circle cx="90" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="90" cy="124" r="2.8" fill={strokeAccent} />
            <text x="99" y="25" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">3</text>
            <text x="99" y="122" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">4</text>
            <text x="116" y="74" fill="#22C55E" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">S1</text>
          </g>
        );

      case 'pulsador-nc':
        return (
          <g>
            <line x1="90" y1="16" x2="90" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="78" y1="50" x2="90" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="90" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="76" y2="45" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="42" y1="70" x2="82" y2="70" stroke={strokeAmber} strokeWidth="1.6" strokeDasharray="3 3" />
            <polyline points="34,62 42,62 42,78 34,78" fill="none" stroke="#EF4444" strokeWidth="2.2" />
            <circle cx="90" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="90" cy="124" r="2.8" fill={strokeAccent} />
            <text x="99" y="25" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">1</text>
            <text x="99" y="122" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">2</text>
            <text x="116" y="74" fill="#EF4444" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">S0</text>
          </g>
        );

      case 'pulsador-doble':
        return (
          <g>
            {/* NC chamber */}
            <line x1="66" y1="18" x2="66" y2="50" stroke={strokeMain} strokeWidth="2.1" />
            <line x1="56" y1="50" x2="66" y2="50" stroke={strokeMain} strokeWidth="2.1" />
            <line x1="66" y1="88" x2="66" y2="122" stroke={strokeMain} strokeWidth="2.1" />
            <line x1="66" y1="88" x2="54" y2="45" stroke="#EF4444" strokeWidth="2.2" />
            {/* NA chamber */}
            <line x1="112" y1="18" x2="112" y2="50" stroke={strokeMain} strokeWidth="2.1" />
            <line x1="112" y1="88" x2="112" y2="122" stroke={strokeMain} strokeWidth="2.1" />
            <line x1="112" y1="88" x2="96" y2="52" stroke="#22C55E" strokeWidth="2.2" />
            {/* Shared pushbutton */}
            <line x1="34" y1="70" x2="104" y2="70" stroke={strokeAmber} strokeWidth="1.4" strokeDasharray="3 3" />
            <polyline points="26,62 34,62 34,78 26,78" fill="none" stroke={strokeAccent} strokeWidth="2" />
            <text x="72" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">11</text>
            <text x="72" y="118" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">12</text>
            <text x="118" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">23</text>
            <text x="118" y="118" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">24</text>
          </g>
        );

      case 'parada-emergencia':
        return (
          <g>
            <line x1="94" y1="16" x2="94" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="82" y1="50" x2="94" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="94" y1="90" x2="94" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="94" y1="90" x2="80" y2="45" stroke="#EF4444" strokeWidth="2.6" />
            {/* Latching notch + mushroom head */}
            <line x1="42" y1="70" x2="86" y2="70" stroke={strokeAmber} strokeWidth="1.6" strokeDasharray="3 3" />
            <polyline points="58,64 64,70 58,76" fill="none" stroke={strokeAmber} strokeWidth="1.8" />
            <path d="M 42 56 A 14 14 0 0 0 42 84 Z" fill="none" stroke="#EF4444" strokeWidth="2.4" />
            <circle cx="94" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="94" cy="124" r="2.8" fill={strokeAccent} />
            <text x="103" y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">11</text>
            <text x="103" y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">12</text>
          </g>
        );

      case 'selector-rotativo':
        return (
          <g>
            <line x1="90" y1="16" x2="90" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="90" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="90" y1="90" x2="72" y2="52" stroke={strokeAccent} strokeWidth="2.6" />
            {/* Rotary selector symbol */}
            <line x1="46" y1="70" x2="81" y2="70" stroke={strokeAmber} strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="46" y1="62" x2="46" y2="78" stroke={strokeMain} strokeWidth="2" />
            <line x1="30" y1="64" x2="46" y2="70" stroke={strokeAccent} strokeWidth="2.2" />
            <line x1="30" y1="76" x2="46" y2="70" stroke={strokeMain} strokeWidth="1.6" />
            <circle cx="90" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="90" cy="124" r="2.8" fill={strokeAccent} />
            <text x="100" y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">13</text>
            <text x="100" y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">14</text>
            <text x="115" y="74" fill={strokeAccent} fontSize="10" fontFamily="IBM Plex Mono">SA</text>
          </g>
        );

      case 'piloto-luminoso':
        return (
          <g>
            <line x1="80" y1="16" x2="80" y2="48" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="80" y1="92" x2="80" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <circle cx="80" cy="70" r="22" fill="#071122" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="64.5" y1="54.5" x2="95.5" y2="85.5" stroke="#22C55E" strokeWidth="2.2" />
            <line x1="95.5" y1="54.5" x2="64.5" y2="85.5" stroke="#22C55E" strokeWidth="2.2" />
            <circle cx="80" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="80" cy="124" r="2.8" fill={strokeAccent} />
            <text x="90" y="26" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">X1</text>
            <text x="90" y="120" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">X2</text>
            <text x="114" y="74" fill="#22C55E" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">H1</text>
          </g>
        );

      case 'final-carrera':
        return (
          <g>
            <line x1="92" y1="16" x2="92" y2="50" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="92" y1="90" x2="92" y2="124" stroke={strokeMain} strokeWidth="2.4" />
            <line x1="92" y1="90" x2="74" y2="52" stroke={strokeAccent} strokeWidth="2.6" />
            {/* Roller actuator */}
            <line x1="48" y1="70" x2="82" y2="70" stroke={strokeAmber} strokeWidth="1.6" strokeDasharray="3 3" />
            <circle cx="42" cy="70" r="7" fill="none" stroke={strokeAmber} strokeWidth="2.2" />
            <circle cx="42" cy="70" r="2" fill={strokeAmber} />
            <circle cx="92" cy="16" r="2.8" fill={strokeAccent} />
            <circle cx="92" cy="124" r="2.8" fill={strokeAccent} />
            <text x="102" y="25" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">13</text>
            <text x="102" y="121" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">14</text>
            <text x="118" y="74" fill={strokeAccent} fontSize="10" fontFamily="IBM Plex Mono">SQ</text>
          </g>
        );

      case 'motor-trifasico':
        return (
          <g>
            <line x1="56" y1="16" x2="56" y2="44" stroke={strokeMain} strokeWidth="2.2" />
            <line x1="80" y1="16" x2="80" y2="38" stroke={strokeMain} strokeWidth="2.2" />
            <line x1="104" y1="16" x2="104" y2="44" stroke={strokeMain} strokeWidth="2.2" />
            <text x="45" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">U1</text>
            <text x="69" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">V1</text>
            <text x="108" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">W1</text>
            <circle cx="80" cy="74" r="34" fill="#071122" stroke={strokeMain} strokeWidth="2.4" />
            <circle cx="80" cy="74" r="28" fill="none" stroke={strokeAccent} strokeWidth="1" strokeDasharray="3 2" />
            <text x="80" y="72" fill={strokeMain} fontSize="19" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">M</text>
            <text x="80" y="90" fill={strokeAccent} fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600" textAnchor="middle">3~</text>
            {/* PE terminal */}
            <line x1="114" y1="86" x2="134" y2="86" stroke="#22C55E" strokeWidth="2" />
            <line x1="134" y1="86" x2="134" y2="106" stroke="#22C55E" strokeWidth="2" />
            <line x1="124" y1="106" x2="144" y2="106" stroke="#22C55E" strokeWidth="2" />
            <line x1="128" y1="111" x2="140" y2="111" stroke="#22C55E" strokeWidth="2" />
            <line x1="131" y1="116" x2="137" y2="116" stroke="#22C55E" strokeWidth="2" />
          </g>
        );

      case 'motor-monofasico':
        return (
          <g>
            <line x1="66" y1="16" x2="66" y2="42" stroke={strokeMain} strokeWidth="2.2" />
            <line x1="94" y1="16" x2="94" y2="42" stroke={strokeMain} strokeWidth="2.2" />
            <text x="53" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">U1</text>
            <text x="99" y="26" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono">U2</text>
            <circle cx="80" cy="74" r="34" fill="#071122" stroke={strokeMain} strokeWidth="2.4" />
            <text x="80" y="72" fill={strokeMain} fontSize="19" fontFamily="IBM Plex Mono" fontWeight="700" textAnchor="middle">M</text>
            <text x="80" y="90" fill={strokeAmber} fontSize="12" fontFamily="IBM Plex Mono" fontWeight="600" textAnchor="middle">1~</text>
            {/* PE */}
            <line x1="114" y1="86" x2="134" y2="86" stroke="#22C55E" strokeWidth="2" />
            <line x1="134" y1="86" x2="134" y2="106" stroke="#22C55E" strokeWidth="2" />
            <line x1="124" y1="106" x2="144" y2="106" stroke="#22C55E" strokeWidth="2" />
            <line x1="129" y1="111" x2="139" y2="111" stroke="#22C55E" strokeWidth="2" />
          </g>
        );

      case 'transformador':
        return (
          <g>
            <line x1="68" y1="16" x2="68" y2="34" stroke={strokeMain} strokeWidth="2.2" />
            <line x1="92" y1="16" x2="92" y2="34" stroke={strokeMain} strokeWidth="2.2" />
            <circle cx="80" cy="54" r="22" fill="none" stroke={strokeMain} strokeWidth="2.2" />
            <circle cx="80" cy="84" r="22" fill="none" stroke={strokeAccent} strokeWidth="2.2" />
            <line x1="68" y1="106" x2="68" y2="124" stroke={strokeAccent} strokeWidth="2.2" />
            <line x1="92" y1="106" x2="92" y2="124" stroke={strokeAccent} strokeWidth="2.2" />
            <text x="28" y="57" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">400V</text>
            <text x="28" y="87" fill={strokeAccent} fontSize="9" fontFamily="IBM Plex Mono">24V</text>
          </g>
        );

      case 'fuente-dc':
        return (
          <g>
            <line x1="62" y1="16" x2="62" y2="36" stroke={strokeMain} strokeWidth="2" />
            <line x1="98" y1="16" x2="98" y2="36" stroke={strokeMain} strokeWidth="2" />
            <rect x="44" y="36" width="72" height="68" fill="#071122" stroke={strokeMain} strokeWidth="2.2" />
            <line x1="44" y1="104" x2="116" y2="36" stroke={strokeAccent} strokeWidth="1.6" />
            {/* AC wave top-left */}
            <path d="M 54 54 Q 58 47 62 54 T 70 54" fill="none" stroke={strokeAmber} strokeWidth="2" />
            {/* DC straight + dashed bottom-right */}
            <line x1="88" y1="84" x2="108" y2="84" stroke={strokeAccent} strokeWidth="2.2" />
            <line x1="88" y1="90" x2="108" y2="90" stroke={strokeAccent} strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1="62" y1="104" x2="62" y2="124" stroke={strokeAccent} strokeWidth="2" />
            <line x1="98" y1="104" x2="98" y2="124" stroke={strokeMain} strokeWidth="2" />
            <text x="50" y="121" fill={strokeAccent} fontSize="10" fontFamily="IBM Plex Mono">+24V</text>
            <text x="103" y="121" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono">0V</text>
          </g>
        );

      case 'lineas-trifasicas':
        return (
          <g>
            <line x1="22" y1="40" x2="138" y2="40" stroke="#B45309" strokeWidth="3" />
            <line x1="22" y1="70" x2="138" y2="70" stroke="#E2E8F0" strokeWidth="3" />
            <line x1="22" y1="100" x2="138" y2="100" stroke="#94A3B8" strokeWidth="3" />
            <text x="24" y="33" fill="#F59E0B" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">L1 (R)</text>
            <text x="24" y="63" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">L2 (S)</text>
            <text x="24" y="93" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">L3 (T)</text>
            <text x="98" y="33" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono">400V</text>
          </g>
        );

      case 'neutro-tierra':
        return (
          <g>
            {/* Neutral bus */}
            <line x1="22" y1="42" x2="138" y2="42" stroke="#3B82F6" strokeWidth="2.8" strokeDasharray="8 4" />
            <text x="26" y="33" fill="#60A5FA" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">N (Neutro)</text>
            {/* PE line + Protective earth symbol */}
            <line x1="22" y1="78" x2="104" y2="78" stroke="#22C55E" strokeWidth="2.8" />
            <text x="26" y="69" fill="#4ADE80" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">PE (Tierra)</text>
            <line x1="122" y1="78" x2="122" y2="96" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="104" y1="78" x2="122" y2="78" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="106" y1="96" x2="138" y2="96" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="112" y1="104" x2="132" y2="104" stroke="#22C55E" strokeWidth="2.4" />
            <line x1="118" y1="112" x2="126" y2="112" stroke="#22C55E" strokeWidth="2.4" />
          </g>
        );

      default:
        return (
          <circle cx="80" cy="70" r="24" fill="none" stroke={strokeAccent} strokeWidth="2" />
        );
    }
  };

  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden="true">
      {renderSymbol()}
    </svg>
  );
};
