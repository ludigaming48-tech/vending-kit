import React from 'react';
import { STAGE_SOLIDS } from './solids';
import { StageState } from './stage';
import { VisualLook } from './look';

interface SetProps {
  stage: StageState;
  look: VisualLook;
}

export const SetScene: React.FC<SetProps> = ({ stage, look }) => {
  const vending = STAGE_SOLIDS.find((s) => s.kind === 'vending_machine')!;
  const counter = STAGE_SOLIDS.find((s) => s.kind === 'counter')!;
  const chute = STAGE_SOLIDS.find((s) => s.kind === 'secret_chute')!;
  const locker = STAGE_SOLIDS.find((s) => s.kind === 'locker')!;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={look.backgroundTop} />
          <stop offset="100%" stopColor={look.backgroundBottom} />
        </linearGradient>
      </defs>

      {/* Latar bersih */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#bgGrad)" />

      {/* Diagram cutaway saat segmen reveal — digambar DI BAWAH mesin & konter
          agar tidak menutupi display STOK/KOIN (perbaikan stills r1) */}
      {stage.segmentId === 'reveal' && (
        <g id="ilustrasi-cutaway">
          <rect
            x={140}
            y={310}
            width={800}
            height={620}
            rx={24}
            fill="#FFFFFF"
            stroke={look.accentColor}
            strokeWidth={5}
            strokeDasharray="14 8"
          />
          <text
            x={540}
            y={348}
            textAnchor="middle"
            fontSize={30}
            fontWeight="800"
            fill={look.accentColor}
          >
            ILUSTRASI JALUR LOKER TERSEMBUNYI
          </text>
          <path
            d={`M ${vending.x + vending.width - 10} 560 L ${chute.x + chute.width} 560 L ${locker.x + locker.width / 2} ${locker.y}`}
            fill="none"
            stroke={look.accentColor}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x={locker.x}
            y={locker.y}
            width={locker.width}
            height={locker.height}
            rx={14}
            fill="#FEF2F2"
            stroke={look.strokeColor}
            strokeWidth={look.strokeWidth}
          />
          <text
            x={locker.x + locker.width / 2}
            y={locker.y + 195}
            textAnchor="middle"
            fontSize={22}
            fontWeight="700"
            fill={look.strokeColor}
          >
            LOKER
          </text>
        </g>
      )}

      {/* Meja / konter kantin */}
      <rect
        x={counter.x}
        y={counter.y}
        width={counter.width}
        height={counter.height}
        rx={16}
        fill="#CBD5E1"
        stroke={look.strokeColor}
        strokeWidth={look.strokeWidth}
      />

      {/* Mesin minuman otomatis */}
      <rect
        x={vending.x}
        y={vending.y}
        width={vending.width}
        height={vending.height}
        rx={20}
        fill="#FFFFFF"
        stroke={look.strokeColor}
        strokeWidth={look.strokeWidth}
      />
      <rect
        x={vending.x + 24}
        y={vending.y + 32}
        width={vending.width - 48}
        height={210}
        rx={12}
        fill="#EFF6FF"
        stroke={look.strokeColor}
        strokeWidth={3}
      />
      <text
        x={vending.x + vending.width / 2}
        y={vending.y + 125}
        textAnchor="middle"
        fontSize={20}
        fontWeight="700"
        fill={look.strokeColor}
      >
        STOK KALENG: {stage.cansRemaining}
      </text>
      <text
        x={vending.x + vending.width / 2}
        y={vending.y + 168}
        textAnchor="middle"
        fontSize={19}
        fontWeight="600"
        fill={look.accentColor}
      >
        KOIN: {stage.coinsCount} | PAS
      </text>


      {/* Karakter stickman berkepala bulat besar */}
      {stage.characters.map((char) => (
        <g
          key={char.id}
          transform={`translate(${char.x}, ${char.y}) scale(${char.scale})`}
        >
          {/* Badan & kaki */}
          <line
            x1={0}
            y1={-70}
            x2={0}
            y2={20}
            stroke={look.strokeColor}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={20}
            x2={-28}
            y2={95}
            stroke={look.strokeColor}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={20}
            x2={28}
            y2={95}
            stroke={look.strokeColor}
            strokeWidth={8}
            strokeLinecap="round"
          />
          {/* Tangan */}
          <line
            x1={0}
            y1={-45}
            x2={-42}
            y2={-10}
            stroke={look.strokeColor}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={-45}
            x2={42}
            y2={-15}
            stroke={look.strokeColor}
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Kepala bulat besar */}
          <circle
            cx={0}
            cy={-125}
            r={54}
            fill="#FFFFFF"
            stroke={look.strokeColor}
            strokeWidth={7}
          />
          {/* Mata & ekspresi */}
          <circle cx={-18} cy={-132} r={6} fill={look.strokeColor} />
          <circle cx={18} cy={-132} r={6} fill={look.strokeColor} />
          {char.expression === 'calm_smug' ? (
            <path
              d="M -16 -108 Q 2 -100 20 -112"
              fill="none"
              stroke={look.strokeColor}
              strokeWidth={5}
              strokeLinecap="round"
            />
          ) : char.expression === 'shocked' || char.expression === 'nervous_sweat' ? (
            <ellipse
              cx={0}
              cy={-104}
              rx={12}
              ry={16}
              fill="none"
              stroke={look.strokeColor}
              strokeWidth={5}
            />
          ) : (
            <line
              x1={-14}
              y1={-106}
              x2={14}
              y2={-106}
              stroke={look.strokeColor}
              strokeWidth={5}
              strokeLinecap="round"
            />
          )}
          {char.expression === 'nervous_sweat' && (
            <path
              d="M 42 -150 C 48 -140, 48 -132, 42 -128 C 36 -132, 36 -140, 42 -150 Z"
              fill="#38BDF8"
              stroke={look.strokeColor}
              strokeWidth={3}
            />
          )}
        </g>
      ))}
    </svg>
  );
};
