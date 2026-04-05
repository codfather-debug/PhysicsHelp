// ============================================================
// SCAFFOLDING SET — Logic Block sequences for Derivation Mode
// Each problem has three stages: System, Law, Algebra
// Students snap blocks in correct order to build a derivation.
// ============================================================

export const scaffoldingSet = {
  Kinematics: [
    {
      id: 'scaf-kin-1',
      title: 'Projectile: Find Range',
      scenario:
        'A ball launched at angle θ with speed v₀. Build the logic chain to find the horizontal range R.',
      stages: [
        {
          id: 'system',
          label: 'A — Define the System',
          prompt: 'Choose the correct system description:',
          options: [
            { id: 'a1', text: 'A projectile with ax = 0, ay = −g', correct: true },
            { id: 'a2', text: 'A projectile with constant speed in all directions', correct: false },
            { id: 'a3', text: 'A falling object with no horizontal motion', correct: false },
          ],
          hint: 'In projectile motion, horizontal acceleration is zero and vertical acceleration is −g.',
        },
        {
          id: 'law',
          label: 'B — State the Governing Equation',
          prompt: 'Choose the equation that governs horizontal displacement:',
          options: [
            { id: 'b1', latex: 'R = v_{0x} \\cdot t', correct: true },
            { id: 'b2', latex: 'R = v_0 t + \\tfrac{1}{2}at^2', correct: false },
            { id: 'b3', latex: 'R = v_{0y} \\cdot t', correct: false },
          ],
          hint: 'Horizontal motion uses Δx = v₀ₓ·t since horizontal acceleration = 0.',
        },
        {
          id: 'algebra',
          label: 'C — Select the Correct Substitution',
          prompt: 'Substitute the time of flight t = 2v₀sinθ/g:',
          options: [
            {
              id: 'c1',
              latex: 'R = v_0\\cos\\theta \\cdot \\frac{2v_0\\sin\\theta}{g} = \\frac{v_0^2 \\sin 2\\theta}{g}',
              correct: true,
            },
            {
              id: 'c2',
              latex: 'R = v_0\\sin\\theta \\cdot \\frac{2v_0\\cos\\theta}{g}',
              correct: false,
            },
            {
              id: 'c3',
              latex: 'R = v_0 \\cdot \\frac{2g}{v_0\\sin\\theta}',
              correct: false,
            },
          ],
          hint: 'The horizontal component is v₀cosθ, not v₀sinθ. Substitute carefully.',
        },
      ],
      completionNote:
        'The double-angle identity: sin(2θ) = 2sinθcosθ. Maximum range occurs at θ = 45° where sin(90°) = 1.',
    },
  ],

  Forces: [
    {
      id: 'scaf-frc-1',
      title: 'Atwood Machine',
      scenario:
        'Two masses m₁ > m₂ hang over a frictionless pulley. Build the derivation for system acceleration.',
      stages: [
        {
          id: 'system',
          label: 'A — Define the System',
          prompt: 'Choose the correct system description:',
          options: [
            {
              id: 'a1',
              text: 'Both masses treated as one system; net force = (m₁ − m₂)g',
              correct: true,
            },
            { id: 'a2', text: 'Each mass treated separately with no connection', correct: false },
            { id: 'a3', text: 'Only the heavier mass matters', correct: false },
          ],
          hint: 'In an Atwood machine, both masses accelerate at the same rate but in opposite directions.',
        },
        {
          id: 'law',
          label: 'B — State the Governing Equation',
          prompt: 'Choose Newton\'s 2nd Law for the system:',
          options: [
            { id: 'b1', latex: 'F_{net} = (m_1 - m_2)g = (m_1 + m_2)a', correct: true },
            { id: 'b2', latex: 'F_{net} = m_1 g = m_1 a', correct: false },
            { id: 'b3', latex: 'F_{net} = (m_1 + m_2)g = m_1 a', correct: false },
          ],
          hint: 'Net force driving the system is the weight difference; total inertia is the sum of masses.',
        },
        {
          id: 'algebra',
          label: 'C — Select the Correct Derivation',
          prompt: 'Solve for acceleration:',
          options: [
            {
              id: 'c1',
              latex: 'a = \\frac{(m_1 - m_2)g}{m_1 + m_2}',
              correct: true,
            },
            { id: 'c2', latex: 'a = \\frac{m_1 g}{m_1 + m_2}', correct: false },
            { id: 'c3', latex: 'a = \\frac{(m_1 - m_2)}{g}', correct: false },
          ],
          hint: 'Divide both sides by the total mass (m₁ + m₂).',
        },
      ],
      completionNote:
        'Notice that if m₁ = m₂, acceleration = 0. If m₂ → 0, a → g. The ratio (m₁−m₂)/(m₁+m₂) is always between 0 and 1.',
    },
  ],

  Momentum: [
    {
      id: 'scaf-mom-1',
      title: 'Conservation of Momentum',
      scenario:
        'Two objects interact. Build the logic chain showing why momentum is conserved.',
      stages: [
        {
          id: 'system',
          label: 'A — Define the System',
          prompt: 'When is momentum conserved?',
          options: [
            {
              id: 'a1',
              text: 'When the net external force on the system is zero',
              correct: true,
            },
            { id: 'a2', text: 'Only when objects are at rest before the collision', correct: false },
            { id: 'a3', text: 'Only when kinetic energy is conserved', correct: false },
          ],
          hint: 'The impulse-momentum theorem: Δp = FₙₑₜΔt. If Fₙₑₜ = 0, then Δp = 0.',
        },
        {
          id: 'law',
          label: 'B — State the Conservation Law',
          prompt: 'Choose the correct conservation statement:',
          options: [
            { id: 'b1', latex: 'p_{1i} + p_{2i} = p_{1f} + p_{2f}', correct: true },
            { id: 'b2', latex: 'KE_i = KE_f', correct: false },
            { id: 'b3', latex: 'p_{1i} = p_{2f}', correct: false },
          ],
          hint: 'Momentum is conserved for the total system, not transferred one-to-one.',
        },
        {
          id: 'algebra',
          label: 'C — Select the Correct Expansion',
          prompt: 'For a perfectly inelastic collision (objects stick):',
          options: [
            {
              id: 'c1',
              latex: 'm_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2)v_f',
              correct: true,
            },
            { id: 'c2', latex: 'm_1 v_{1i} = m_1 v_{1f} + m_2 v_{2f}', correct: false },
            { id: 'c3', latex: 'm_1 v_{1i} = (m_1 + m_2)v_{1f}', correct: false },
          ],
          hint: 'After sticking, both objects share the same final velocity.',
        },
      ],
      completionNote:
        'Inelastic ≠ no momentum conservation. Momentum is ALWAYS conserved when Fₙₑₜ = 0. Kinetic energy is only conserved in elastic collisions.',
    },
  ],

  Rotational: [
    {
      id: 'scaf-rot-1',
      title: 'Rolling Without Slipping',
      scenario:
        'A solid sphere rolls down a ramp. Build the derivation for its acceleration using energy methods.',
      stages: [
        {
          id: 'system',
          label: 'A — Define the System',
          prompt: 'Choose the correct energy description:',
          options: [
            {
              id: 'a1',
              text: 'Initial PE converts to both translational KE and rotational KE',
              correct: true,
            },
            {
              id: 'a2',
              text: 'Initial PE converts only to translational KE',
              correct: false,
            },
            { id: 'a3', text: 'Rotational KE is lost to friction', correct: false },
          ],
          hint: 'Rolling without slipping means no energy is lost, but energy splits into two forms of KE.',
        },
        {
          id: 'law',
          label: 'B — State the Energy Conservation Equation',
          prompt: 'Choose the correct energy equation:',
          options: [
            {
              id: 'b1',
              latex: 'mgh = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}I\\omega^2',
              correct: true,
            },
            { id: 'b2', latex: 'mgh = \\tfrac{1}{2}mv^2', correct: false },
            { id: 'b3', latex: 'mgh = \\tfrac{1}{2}I\\omega^2', correct: false },
          ],
          hint: 'Include BOTH translational (½mv²) and rotational (½Iω²) kinetic energy.',
        },
        {
          id: 'algebra',
          label: 'C — Apply the Rolling Constraint',
          prompt: 'Use ω = v/r and I = ⅖mr² for a solid sphere:',
          options: [
            {
              id: 'c1',
              latex: 'mgh = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}(\\tfrac{2}{5}mr^2)(v/r)^2 = \\tfrac{7}{10}mv^2',
              correct: true,
            },
            {
              id: 'c2',
              latex: 'mgh = \\tfrac{1}{2}mv^2 + \\tfrac{1}{2}(mr^2)(v/r)^2 = mv^2',
              correct: false,
            },
            {
              id: 'c3',
              latex: 'mgh = \\tfrac{7}{10}mv^2 + \\tfrac{1}{2}mv^2',
              correct: false,
            },
          ],
          hint: 'Substitute ω = v/r first, then substitute I = ⅖mr². The r² will cancel.',
        },
      ],
      completionNote:
        'A solid sphere reaches the bottom faster than a hollow sphere or hoop because more of its mass is near the center, giving it a smaller I/(mr²) ratio.',
    },
  ],
};
