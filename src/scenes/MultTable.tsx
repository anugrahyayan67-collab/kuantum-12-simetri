import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// STUB — Tabel perkalian C dua v (dibangun ulang)
export const MultTable: React.FC = () => {
  const {t, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  return (
    <AbsoluteFill style={{opacity: out * ramp(t, 0, 0.6)}}>
      <Stage>
        <Label x={960} y={480} size={56} color={C.gold} anchor="middle">Tabel perkalian C dua v</Label>
      </Stage>
    </AbsoluteFill>
  );
};
