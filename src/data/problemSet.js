// ============================================================
// PROBLEM SET — Teacher-editable physics problem bank
// To add a new problem: copy any problem block, change the id,
// edit the scenario/steps, and add it to the topic array.
// ============================================================

export const TOPICS = ['Kinematics', 'Forces', 'Momentum', 'Rotational'];

export const problemSet = {
  Kinematics: [
    {
      id: 'kin-1',
      title: 'Dropped Ball — Velocity at Impact',
      scenario:
        'A ball is dropped from rest at h = 20 m. A student is finding its speed just before impact using kinematics. Find the error in their work.',
      errorStepIndex: 2,
      steps: [
        {
          id: 'kin-1-s0',
          label: 'Given',
          latex: 'v_0 = 0,\\quad a = g = 9.8\\,\\text{m/s}^2,\\quad \\Delta x = 20\\,\\text{m}',
          isError: false,
        },
        {
          id: 'kin-1-s1',
          label: 'Choose kinematic equation',
          latex: 'v^2 = v_0^2 + 2a\\Delta x',
          isError: false,
        },
        {
          id: 'kin-1-s2',
          label: 'Substitute values',
          latex: 'v^2 = (0)^2 + 2(9.8)(20) = 392\\,\\text{m}^2/\\text{s}^2',
          isError: false,
        },
        {
          id: 'kin-1-s3',
          label: 'Solve for v',
          latex: 'v = \\sqrt{392} \\approx 19.8\\,\\text{m/s}',
          isError: false,
        },
        {
          id: 'kin-1-s4',
          label: 'Check: plug back in',
          latex: 'v^2 = 0 + 2(9.8)(20) = 392 \\quad \\checkmark \\quad \\text{(Wait — but student wrote } v = 14.0 \\text{ m/s below)}',
          isError: false,
        },
        {
          id: 'kin-1-s5',
          label: 'Final answer (student)',
          latex: 'v = \\sqrt{196} \\approx 14.0\\,\\text{m/s}',
          isError: true,
          hint: 'The equation v² = v₀² + 2aΔx was used correctly — look at the arithmetic on the previous line vs. what appears under the square root here.',
          algebraTrap:
            'The student correctly computed v² = 392 m²/s², then inexplicably took √196 instead of √392. They likely divided 392 by 2 before taking the square root — a "half-before-root" trap. You cannot move the ½ inside the square root: √(ax) ≠ ½√x.',
          correctedLatex:
            'v = \\sqrt{392} = \\sqrt{4 \\cdot 98} = 2\\sqrt{98} \\approx 19.8\\,\\text{m/s}',
        },
      ],
      variableView: {
        description: 'How does final speed change as drop height changes?',
        baseValues: { h: 20 },
        sliderConfig: [
          { key: 'h', label: 'Height h (m)', min: 5, max: 80, step: 5 },
        ],
        relations: [
          {
            label: 'Final speed v',
            compute: ({ h }) => Math.sqrt(2 * 9.8 * h),
            unit: 'm/s',
            insight: 'v ∝ √h — doubling h multiplies v by √2 ≈ 1.41×, not 2×.',
          },
        ],
      },
      unitCheck: {
        formula: 'v = \\sqrt{2gh}',
        variables: { g: 'm/s²', h: 'm' },
        resultUnit: 'm/s',
        derivation: '\\sqrt{(m/s^2)(m)} = \\sqrt{m^2/s^2} = m/s',
        valid: true,
      },
    },
    {
      id: 'kin-2',
      title: 'Projectile — Time of Flight',
      scenario:
        'A ball is launched horizontally at 15 m/s from a 45 m cliff. A student finds the time of flight. Spot the error.',
      errorStepIndex: 1,
      steps: [
        {
          id: 'kin-2-s0',
          label: 'Vertical kinematics setup',
          latex:
            '\\Delta y = v_{0y}t + \\tfrac{1}{2}at^2,\\quad v_{0y} = 0,\\quad a = -9.8\\,\\text{m/s}^2,\\quad \\Delta y = -45\\,\\text{m}',
          isError: false,
        },
        {
          id: 'kin-2-s1',
          label: 'Substitute and simplify',
          latex: '-45 = \\tfrac{1}{2}(+9.8)t^2',
          isError: true,
          hint: 'Check the sign on acceleration. The ball is falling downward — which direction did you define as negative?',
          algebraTrap:
            'Using +9.8 m/s² when Δy = −45 m makes the equation −45 = +4.9t², which gives t² < 0 — impossible. The trap: forgetting to carry the negative sign on g when downward is defined as negative. Always verify that the signs of a and Δy are consistent.',
          correctedLatex:
            '-45 = \\tfrac{1}{2}(-9.8)t^2 \\quad\\Rightarrow\\quad t^2 = \\frac{45}{4.9} \\approx 9.18 \\quad\\Rightarrow\\quad t \\approx 3.03\\,\\text{s}',
        },
        {
          id: 'kin-2-s2',
          label: 'Solve for t',
          latex: 't = \\sqrt{\\frac{2(45)}{9.8}} \\approx 3.03\\,\\text{s}',
          isError: false,
        },
      ],
      variableView: {
        description: 'How does time of flight change with cliff height?',
        baseValues: { h: 45 },
        sliderConfig: [
          { key: 'h', label: 'Cliff height h (m)', min: 5, max: 120, step: 5 },
        ],
        relations: [
          {
            label: 'Time of flight t',
            compute: ({ h }) => Math.sqrt((2 * h) / 9.8),
            unit: 's',
            insight: 't ∝ √h — doubling the cliff height multiplies fall time by √2 ≈ 1.41×.',
          },
        ],
      },
      unitCheck: {
        formula: 't = \\sqrt{\\frac{2h}{g}}',
        variables: { h: 'm', g: 'm/s²' },
        resultUnit: 's',
        derivation: '\\sqrt{\\frac{m}{m/s^2}} = \\sqrt{s^2} = s',
        valid: true,
      },
    },
  ],

  Forces: [
    {
      id: 'frc-1',
      title: 'Block on Frictionless Incline',
      scenario:
        'A 5 kg block sits on a frictionless 30° incline. A student finds the acceleration. Spot the error.',
      errorStepIndex: 2,
      steps: [
        {
          id: 'frc-1-s0',
          label: 'Identify weight',
          latex: 'F_g = mg = (5)(9.8) = 49\\,\\text{N}',
          isError: false,
        },
        {
          id: 'frc-1-s1',
          label: 'Decompose along incline',
          latex: 'F_{\\parallel} = mg\\sin\\theta \\quad F_{\\perp} = mg\\cos\\theta',
          isError: false,
        },
        {
          id: 'frc-1-s2',
          label: 'Apply Newton\'s 2nd Law',
          latex: 'F_{net} = mg\\cos\\theta = (49)\\cos 30° = 42.4\\,\\text{N}',
          isError: true,
          hint: 'Which component of gravity acts along the slope (causing acceleration) — the one parallel to the surface or perpendicular?',
          algebraTrap:
            'Using cos θ gives the component perpendicular to the slope — that\'s the normal-force direction. The component that drives motion down the slope is mg·sin θ. The classic Algebra Trap: swapping sin and cos when decomposing on an incline.',
          correctedLatex:
            'F_{net} = mg\\sin 30° = (49)(0.5) = 24.5\\,\\text{N} \\quad\\Rightarrow\\quad a = \\frac{24.5}{5} = 4.9\\,\\text{m/s}^2',
        },
        {
          id: 'frc-1-s3',
          label: 'Solve for a',
          latex: 'a = \\frac{F_{net}}{m} = \\frac{42.4}{5} = 8.48\\,\\text{m/s}^2 \\quad\\text{(student\'s incorrect answer)}',
          isError: false,
        },
      ],
      variableView: {
        description: 'How does acceleration change with incline angle?',
        baseValues: { theta: 30 },
        sliderConfig: [
          { key: 'theta', label: 'Angle θ (°)', min: 5, max: 85, step: 5 },
        ],
        relations: [
          {
            label: 'Acceleration a',
            compute: ({ theta }) => 9.8 * Math.sin((theta * Math.PI) / 180),
            unit: 'm/s²',
            insight: 'a = g·sinθ — mass cancels completely! Doubling mass has zero effect on acceleration.',
          },
        ],
      },
      unitCheck: {
        formula: 'a = g\\sin\\theta',
        variables: { g: 'm/s²', theta: 'dimensionless' },
        resultUnit: 'm/s²',
        derivation: '(m/s^2)(\\text{dimensionless}) = m/s^2',
        valid: true,
      },
    },
    {
      id: 'frc-2',
      title: 'Box Sliding with Kinetic Friction',
      scenario:
        'A 10 kg box is pushed with F = 50 N across a floor (μk = 0.35). A student finds acceleration. Find the error.',
      errorStepIndex: 3,
      steps: [
        {
          id: 'frc-2-s0',
          label: 'Normal force (flat surface)',
          latex: 'F_N = mg = (10)(9.8) = 98\\,\\text{N}',
          isError: false,
        },
        {
          id: 'frc-2-s1',
          label: 'Kinetic friction',
          latex: 'f_k = \\mu_k F_N = (0.35)(98) = 34.3\\,\\text{N}',
          isError: false,
        },
        {
          id: 'frc-2-s2',
          label: 'Net force',
          latex: 'F_{net} = F - f_k = 50 - 34.3 = 15.7\\,\\text{N}',
          isError: false,
        },
        {
          id: 'frc-2-s3',
          label: 'Solve for acceleration',
          latex: 'a = \\frac{F_{net}}{g} = \\frac{15.7}{9.8} \\approx 1.60\\,\\text{m/s}^2',
          isError: true,
          hint: 'Newton\'s 2nd Law is F = ma. Check what you\'re dividing by — does g have the right units to give acceleration?',
          algebraTrap:
            'Dividing by g (9.8 m/s²) instead of m (10 kg) is a subtle unit-analysis failure. Both values are numerically close (9.8 vs 10), making the error easy to overlook when just checking "does the number seem reasonable?" Dimensional analysis catches it: N ÷ (m/s²) gives kg, not m/s².',
          correctedLatex:
            'a = \\frac{F_{net}}{m} = \\frac{15.7}{10} = 1.57\\,\\text{m/s}^2',
        },
      ],
      variableView: {
        description: 'How does acceleration change as mass increases?',
        baseValues: { m: 10, F: 50, mu: 0.35 },
        sliderConfig: [
          { key: 'm', label: 'Mass m (kg)', min: 2, max: 30, step: 2 },
          { key: 'F', label: 'Applied force F (N)', min: 10, max: 100, step: 5 },
        ],
        relations: [
          {
            label: 'Acceleration a',
            compute: ({ m, F, mu }) => (F - mu * m * 9.8) / m,
            unit: 'm/s²',
            insight: 'Increasing mass raises friction AND inertia simultaneously — acceleration decreases non-linearly.',
          },
        ],
      },
      unitCheck: {
        formula: 'a = F_{net}/m',
        variables: { F_net: 'N = kg·m/s²', m: 'kg' },
        resultUnit: 'm/s²',
        derivation: '\\frac{kg \\cdot m/s^2}{kg} = m/s^2',
        valid: true,
      },
    },
  ],

  Momentum: [
    {
      id: 'mom-1',
      title: 'Perfectly Inelastic Collision',
      scenario:
        'Cart A (2 kg, 4 m/s) collides with stationary Cart B (3 kg). They stick together. A student finds final velocity. Find the error.',
      errorStepIndex: 2,
      steps: [
        {
          id: 'mom-1-s0',
          label: 'Conservation of momentum',
          latex:
            'p_i = p_f \\quad\\Rightarrow\\quad m_A v_A + m_B v_B = (m_A + m_B)v_f',
          isError: false,
        },
        {
          id: 'mom-1-s1',
          label: 'Substitute known values',
          latex: '(2)(4) + (3)(0) = (2+3)v_f \\quad\\Rightarrow\\quad 8 = 5v_f',
          isError: false,
        },
        {
          id: 'mom-1-s2',
          label: 'Solve for vf',
          latex: 'v_f = \\frac{8}{2} = 4\\,\\text{m/s}',
          isError: true,
          hint: 'After the carts stick together, how many kilograms are moving? Check the denominator.',
          algebraTrap:
            'Dividing by mA (2 kg) alone ignores Cart B\'s inertia. The combined system has mass mA + mB = 5 kg. The Algebra Trap: writing the denominator from memory as "the mass that was moving" rather than the total post-collision mass.',
          correctedLatex:
            'v_f = \\frac{8}{m_A + m_B} = \\frac{8}{2+3} = \\frac{8}{5} = 1.6\\,\\text{m/s}',
        },
      ],
      variableView: {
        description: 'How does final velocity change as mB increases?',
        baseValues: { mA: 2, vA: 4, mB: 3 },
        sliderConfig: [
          { key: 'mB', label: 'Mass of Cart B (kg)', min: 1, max: 15, step: 1 },
          { key: 'vA', label: 'Initial speed of A (m/s)', min: 1, max: 10, step: 1 },
        ],
        relations: [
          {
            label: 'Final velocity vf',
            compute: ({ mA, vA, mB }) => (mA * vA) / (mA + mB),
            unit: 'm/s',
            insight: 'As mB → ∞, vf → 0. A massive target absorbs momentum and barely moves.',
          },
        ],
      },
      unitCheck: {
        formula: 'v_f = \\frac{m_A v_A}{m_A + m_B}',
        variables: { m_A: 'kg', v_A: 'm/s', m_B: 'kg' },
        resultUnit: 'm/s',
        derivation: '\\frac{kg \\cdot m/s}{kg} = m/s',
        valid: true,
      },
    },
    {
      id: 'mom-2',
      title: 'Impulse — Sign of Velocity Change',
      scenario:
        'A 0.5 kg ball bounces off a wall, changing from −10 m/s to +6 m/s over 0.02 s. A student finds average force. Find the error.',
      errorStepIndex: 1,
      steps: [
        {
          id: 'mom-2-s0',
          label: 'Impulse-momentum theorem',
          latex: 'J = \\Delta p = m\\Delta v = F_{avg}\\Delta t',
          isError: false,
        },
        {
          id: 'mom-2-s1',
          label: 'Calculate Δv',
          latex: '\\Delta v = v_f - v_i = 6 - 10 = -4\\,\\text{m/s}',
          isError: true,
          hint: 'Δv = vf − vi. Look carefully at the initial velocity — is it positive or negative in the problem statement?',
          algebraTrap:
            'The initial velocity was −10 m/s (moving toward the wall). Subtracting v_i means subtracting (−10): Δv = 6 − (−10) = +16 m/s. Dropping the negative on v_i is the most common sign-convention error in impulse problems.',
          correctedLatex:
            '\\Delta v = v_f - v_i = 6 - (-10) = +16\\,\\text{m/s} \\quad\\Rightarrow\\quad F = \\frac{m\\Delta v}{\\Delta t} = \\frac{(0.5)(16)}{0.02} = 400\\,\\text{N}',
        },
        {
          id: 'mom-2-s2',
          label: 'Solve for force',
          latex: 'F = \\frac{m\\Delta v}{\\Delta t} = \\frac{(0.5)(16)}{0.02} = 400\\,\\text{N}',
          isError: false,
        },
      ],
      variableView: {
        description: 'How does force change if contact time Δt is halved?',
        baseValues: { m: 0.5, dv: 16, dt: 0.02 },
        sliderConfig: [
          { key: 'dt', label: 'Contact time Δt (s)', min: 0.005, max: 0.1, step: 0.005 },
          { key: 'dv', label: 'Speed change Δv (m/s)', min: 4, max: 30, step: 2 },
        ],
        relations: [
          {
            label: 'Average force F',
            compute: ({ m, dv, dt }) => (m * dv) / dt,
            unit: 'N',
            insight: 'F ∝ 1/Δt — halving contact time doubles force. This is why airbags extend Δt to reduce injury.',
          },
        ],
      },
      unitCheck: {
        formula: 'F = \\frac{m\\Delta v}{\\Delta t}',
        variables: { m: 'kg', 'Delta v': 'm/s', 'Delta t': 's' },
        resultUnit: 'N = kg·m/s²',
        derivation: '\\frac{kg \\cdot m/s}{s} = kg \\cdot m/s^2 = N',
        valid: true,
      },
    },
  ],

  Rotational: [
    {
      id: 'rot-1',
      title: 'Cylinder Rolling Down Incline',
      scenario:
        'A solid cylinder (I = ½mr²) rolls without slipping down a 20° incline. A student finds acceleration. Find the error.',
      errorStepIndex: 2,
      steps: [
        {
          id: 'rot-1-s0',
          label: 'Rolling acceleration formula',
          latex: 'a = \\frac{g\\sin\\theta}{1 + I/(mr^2)}',
          isError: false,
        },
        {
          id: 'rot-1-s1',
          label: 'Moment of inertia ratio',
          latex: 'I = \\tfrac{1}{2}mr^2 \\quad\\Rightarrow\\quad \\frac{I}{mr^2} = \\frac{1}{2} = 0.5',
          isError: false,
        },
        {
          id: 'rot-1-s2',
          label: 'Substitute into formula',
          latex:
            'a = \\frac{g\\sin 20°}{1 + 1} = \\frac{(9.8)(0.342)}{2} \\approx 1.68\\,\\text{m/s}^2',
          isError: true,
          hint: 'Check the value used for I/(mr²). The step above just computed it — did that value make it into the denominator?',
          algebraTrap:
            'The student used I/(mr²) = 1, which is correct for a thin hoop (ring), not a solid cylinder. The previous step correctly stated I/(mr²) = 0.5, but the student then used 1 in the denominator. Confusing object geometries (hoop vs. disk vs. sphere) is the defining Rotational Inertia trap.',
          correctedLatex:
            'a = \\frac{g\\sin 20°}{1 + 0.5} = \\frac{(9.8)(0.342)}{1.5} \\approx 2.23\\,\\text{m/s}^2',
        },
        {
          id: 'rot-1-s3',
          label: 'Final answer (student)',
          latex: 'a \\approx 1.68\\,\\text{m/s}^2 \\quad\\text{(incorrect — used hoop formula)}',
          isError: false,
        },
      ],
      variableView: {
        description: 'Compare accelerations for different rolling objects at θ = 20°',
        baseValues: { theta: 20 },
        sliderConfig: [
          { key: 'theta', label: 'Incline angle θ (°)', min: 5, max: 60, step: 5 },
        ],
        relations: [
          {
            label: 'Thin hoop (I/mr²=1)',
            compute: ({ theta }) =>
              (9.8 * Math.sin((theta * Math.PI) / 180)) / (1 + 1),
            unit: 'm/s²',
            insight: 'All mass at rim → largest rotational inertia → slowest.',
          },
          {
            label: 'Solid cylinder (I/mr²=½)',
            compute: ({ theta }) =>
              (9.8 * Math.sin((theta * Math.PI) / 180)) / (1 + 0.5),
            unit: 'm/s²',
            insight: 'Middle case.',
          },
          {
            label: 'Solid sphere (I/mr²=2/5)',
            compute: ({ theta }) =>
              (9.8 * Math.sin((theta * Math.PI) / 180)) / (1 + 0.4),
            unit: 'm/s²',
            insight: 'Mass concentrated near center → fastest.',
          },
        ],
      },
      unitCheck: {
        formula: 'a = \\frac{g\\sin\\theta}{1 + I/mr^2}',
        variables: { g: 'm/s²', theta: 'dimensionless', 'I/mr²': 'dimensionless' },
        resultUnit: 'm/s²',
        derivation: '\\frac{m/s^2}{\\text{dimensionless}} = m/s^2',
        valid: true,
      },
    },
    {
      id: 'rot-2',
      title: 'Torque on a Wrench',
      scenario:
        'A 30 N force is applied at 40° to a 0.25 m wrench. A student calculates torque. Find the error.',
      errorStepIndex: 1,
      steps: [
        {
          id: 'rot-2-s0',
          label: 'Torque definition',
          latex: '\\tau = F \\cdot r \\cdot \\sin\\theta',
          isError: false,
        },
        {
          id: 'rot-2-s1',
          label: 'Substitute values',
          latex:
            '\\tau = (30)(0.25)\\cos 40° = 7.5 \\times 0.766 \\approx 5.74\\,\\text{N}\\cdot\\text{m}',
          isError: true,
          hint: 'The formula in the step above uses sin θ. Which trig function did the student actually use?',
          algebraTrap:
            'τ = Fr·sinθ, not cosθ. The effective force component perpendicular to the lever arm is F·sinθ (creates rotation). F·cosθ is the parallel component, which passes through the pivot and does zero rotational work. The sin/cos swap is the defining Algebra Trap for torque.',
          correctedLatex:
            '\\tau = (30)(0.25)\\sin 40° = 7.5 \\times 0.643 \\approx 4.82\\,\\text{N}\\cdot\\text{m}',
        },
        {
          id: 'rot-2-s2',
          label: 'Final answer (student)',
          latex:
            '\\tau \\approx 5.74\\,\\text{N}\\cdot\\text{m} \\quad\\text{(incorrect — used cos instead of sin)}',
          isError: false,
        },
      ],
      variableView: {
        description: 'How does torque change with angle?',
        baseValues: { F: 30, r: 0.25, theta: 40 },
        sliderConfig: [
          { key: 'theta', label: 'Force angle θ (°)', min: 5, max: 90, step: 5 },
          { key: 'r', label: 'Lever arm r (m)', min: 0.1, max: 1.0, step: 0.05 },
        ],
        relations: [
          {
            label: 'Torque τ',
            compute: ({ F, r, theta }) =>
              F * r * Math.sin((theta * Math.PI) / 180),
            unit: 'N·m',
            insight: 'τ is maximum at θ = 90°. Pull perpendicular to the wrench for maximum torque.',
          },
        ],
      },
      unitCheck: {
        formula: '\\tau = Fr\\sin\\theta',
        variables: { F: 'N = kg·m/s²', r: 'm', theta: 'dimensionless' },
        resultUnit: 'N·m = kg·m²/s²',
        derivation: '(kg \\cdot m/s^2)(m) = kg \\cdot m^2/s^2 = N \\cdot m',
        valid: true,
      },
    },
  ],
};
