// ============================================================
// SANDBOX FORMULAS — Free-play formula explorer
// Each entry defines a formula, its variables, and how to compute it.
// ============================================================

export const sandboxFormulas = [
  {
    id: 'sb-kinematics-vf',
    topic: 'Kinematics',
    title: 'Final Velocity (v² = v₀² + 2aΔx)',
    latex: 'v = \\sqrt{v_0^2 + 2a\\Delta x}',
    description: 'Find final speed given initial speed, acceleration, and displacement.',
    variables: [
      { key: 'v0', label: 'Initial speed v₀', unit: 'm/s', min: 0, max: 30, step: 1, default: 0 },
      { key: 'a', label: 'Acceleration a', unit: 'm/s²', min: 0.5, max: 20, step: 0.5, default: 9.8 },
      { key: 'dx', label: 'Displacement Δx', unit: 'm', min: 1, max: 100, step: 1, default: 20 },
    ],
    compute: ({ v0, a, dx }) => {
      const val = v0 * v0 + 2 * a * dx;
      return val >= 0 ? Math.sqrt(val) : null;
    },
    resultLabel: 'Final speed v',
    resultUnit: 'm/s',
    proportionalityNote: 'v ∝ √(aΔx) when v₀=0. Doubling distance increases speed by √2 ≈ 1.41×.',
  },
  {
    id: 'sb-forces-incline',
    topic: 'Forces',
    title: 'Acceleration on an Incline (a = g·sinθ − μg·cosθ)',
    latex: 'a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
    description: 'Acceleration of a block sliding down an incline with friction.',
    variables: [
      { key: 'theta', label: 'Angle θ', unit: '°', min: 5, max: 85, step: 5, default: 30 },
      { key: 'mu', label: 'Friction coeff μk', unit: '', min: 0, max: 0.8, step: 0.05, default: 0 },
    ],
    compute: ({ theta, mu }) => {
      const rad = (theta * Math.PI) / 180;
      return 9.8 * (Math.sin(rad) - mu * Math.cos(rad));
    },
    resultLabel: 'Acceleration a',
    resultUnit: 'm/s²',
    proportionalityNote: 'Mass cancels — acceleration is independent of mass on any incline.',
  },
  {
    id: 'sb-momentum-collision',
    topic: 'Momentum',
    title: 'Perfectly Inelastic Collision',
    latex: 'v_f = \\frac{m_1 v_1}{m_1 + m_2}',
    description: 'Final velocity when two objects collide and stick (target initially at rest).',
    variables: [
      { key: 'm1', label: 'Mass 1 m₁', unit: 'kg', min: 1, max: 20, step: 1, default: 2 },
      { key: 'm2', label: 'Mass 2 m₂', unit: 'kg', min: 1, max: 20, step: 1, default: 3 },
      { key: 'v1', label: 'Initial speed v₁', unit: 'm/s', min: 1, max: 20, step: 1, default: 4 },
    ],
    compute: ({ m1, m2, v1 }) => (m1 * v1) / (m1 + m2),
    resultLabel: 'Final velocity vf',
    resultUnit: 'm/s',
    proportionalityNote: 'As m₂ → ∞, vf → 0. A massive wall barely moves when hit.',
  },
  {
    id: 'sb-rotational-rolling',
    topic: 'Rotational',
    title: 'Rolling Acceleration (a = g·sinθ / (1 + I/mr²))',
    latex: 'a = \\frac{g\\sin\\theta}{1 + I/mr^2}',
    description: 'Acceleration of a rolling object. I/mr² depends on shape.',
    variables: [
      { key: 'theta', label: 'Angle θ', unit: '°', min: 5, max: 60, step: 5, default: 20 },
      {
        key: 'Imr2',
        label: 'I/mr² ratio',
        unit: '',
        min: 0,
        max: 1,
        step: 0.1,
        default: 0.5,
        note: '0 = point mass, 0.4 = sphere, 0.5 = disk, 1.0 = hoop',
      },
    ],
    compute: ({ theta, Imr2 }) =>
      (9.8 * Math.sin((theta * Math.PI) / 180)) / (1 + Imr2),
    resultLabel: 'Rolling acceleration a',
    resultUnit: 'm/s²',
    proportionalityNote:
      'Higher I/mr² = more rotational inertia = slower rolling acceleration. Shape matters more than mass or radius!',
  },
  {
    id: 'sb-torque',
    topic: 'Rotational',
    title: 'Torque (τ = Fr·sinθ)',
    latex: '\\tau = F \\cdot r \\cdot \\sin\\theta',
    description: 'Torque produced by a force applied at an angle to a lever arm.',
    variables: [
      { key: 'F', label: 'Force F', unit: 'N', min: 1, max: 100, step: 1, default: 30 },
      { key: 'r', label: 'Lever arm r', unit: 'm', min: 0.1, max: 2.0, step: 0.1, default: 0.25 },
      { key: 'theta', label: 'Angle θ', unit: '°', min: 5, max: 90, step: 5, default: 90 },
    ],
    compute: ({ F, r, theta }) => F * r * Math.sin((theta * Math.PI) / 180),
    resultLabel: 'Torque τ',
    resultUnit: 'N·m',
    proportionalityNote: 'Maximum torque at θ = 90°. Pulling perpendicular to the lever arm is always most efficient.',
  },
];
