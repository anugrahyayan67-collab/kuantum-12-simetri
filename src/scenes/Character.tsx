import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// STUB — Karakter sebagai sidik jari (dibangun ulang)
export const Character: React.FC = () => {
  const {t, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  return (
    <AbsoluteFill style={{opacity: out * ramp(t, 0, 0.6)}}>
      <Stage>
        <Label x={960} y={480} size={56} color={C.gold} anchor="middle">Karakter sebagai sidik jari</Label>
      </Stage>
    </AbsoluteFill>
  );
};
