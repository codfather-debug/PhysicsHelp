// ============================================================
// AP PHYSICS 1 EQUATION SHEET
// Mirrors the official "AP Physics 1 Table of Information: Equations"
// (Course and Exam Description, 2026 edition, Appendix p. 212),
// plus the "derived equations" the course framework expects students
// to know even though they are NOT printed on the exam sheet.
//
// Fields:
//   onSheet   true  = printed on the exam sheet
//             false = derived equation (student must derive/remember)
//   unit      AP Physics 1 unit number (1–8)
//   lo        learning objective code from the CED (where it appears)
//   vector    true if the sheet writes it with vector arrows
//   assumes   conditions under which the equation applies
//   from      (derived only) sheet equation(s) to start the derivation from
// ============================================================

export const AP_UNITS = [
  { id: 1, name: 'Kinematics' },
  { id: 2, name: 'Force & Translational Dynamics' },
  { id: 3, name: 'Work, Energy & Power' },
  { id: 4, name: 'Linear Momentum' },
  { id: 5, name: 'Torque & Rotational Dynamics' },
  { id: 6, name: 'Energy & Momentum of Rotating Systems' },
  { id: 7, name: 'Oscillations' },
  { id: 8, name: 'Fluids' },
];

export const apEquations = [
  // ---------------- Unit 1: Kinematics ----------------
  { id: 'k1', unit: 1, onSheet: true, name: 'Velocity (constant acceleration)', latex: 'v_x = v_{x0} + a_x t', assumes: 'Constant acceleration, one dimension' },
  { id: 'k2', unit: 1, onSheet: true, name: 'Position (constant acceleration)', latex: 'x = x_0 + v_{x0}t + \\tfrac{1}{2}a_x t^2', assumes: 'Constant acceleration, one dimension' },
  { id: 'k3', unit: 1, onSheet: true, name: 'Velocity–position (no time)', latex: 'v_x^2 = v_{x0}^2 + 2a_x(x - x_0)', assumes: 'Constant acceleration, one dimension' },

  // ---------------- Unit 2: Forces ----------------
  { id: 'f1', unit: 2, onSheet: true, vector: true, name: 'Center of mass position', latex: '\\vec{x}_{cm} = \\dfrac{\\sum m_i \\vec{x}_i}{\\sum m_i}' },
  { id: 'f2', unit: 2, onSheet: true, vector: true, name: "Newton's second law (system)", latex: '\\vec{a}_{sys} = \\dfrac{\\sum \\vec{F}}{m_{sys}} = \\dfrac{\\vec{F}_{net}}{m_{sys}}' },
  { id: 'f3', unit: 2, onSheet: true, vector: true, name: 'Universal gravitation', latex: '|\\vec{F}_g| = G\\dfrac{m_1 m_2}{r^2}', assumes: 'r is center-to-center distance' },
  { id: 'f4', unit: 2, onSheet: true, vector: true, name: 'Friction', latex: '|\\vec{F}_f| \\le |\\mu \\vec{F}_N|', assumes: 'Equality holds for kinetic friction, or static friction at its maximum' },
  { id: 'f5', unit: 2, onSheet: true, vector: true, name: "Spring force (Hooke's law)", latex: '\\vec{F}_s = -k\\Delta\\vec{x}', assumes: 'Ideal spring' },
  { id: 'f6', unit: 2, onSheet: true, name: 'Centripetal acceleration', latex: 'a_c = \\dfrac{v^2}{r}' },
  { id: 'f7', unit: 2, onSheet: true, name: 'Period and frequency', latex: 'T = \\dfrac{1}{f}' },

  { id: 'd-eq', unit: 2, lo: '2.4.A', onSheet: false, name: 'Translational equilibrium', latex: '\\sum \\vec{F} = 0 \\;\\Rightarrow\\; \\vec{v} = \\text{constant}', from: ['f2'], tip: 'Set a = 0 in Newton\'s second law.' },
  { id: 'd-g', unit: 2, lo: '2.6.A', onSheet: false, name: 'Gravitational field strength', latex: 'g = \\dfrac{F_g}{m} = G\\dfrac{M}{r^2}', from: ['f3'], tip: 'Divide the gravitation equation by the small mass m.' },
  { id: 'd-w', unit: 2, lo: '2.6.A', onSheet: false, name: 'Weight', latex: 'F_g = mg', from: ['f3'], tip: 'Near a planet\'s surface, GM/r² is constant and equals g.' },
  { id: 'd-fs', unit: 2, lo: '2.7.B', onSheet: false, name: 'Maximum static friction', latex: 'F_{f,s,max} = \\mu_s F_N', from: ['f4'], tip: 'Static friction reaches the equality only right before slipping.' },
  { id: 'd-loop', unit: 2, lo: '2.9.A', onSheet: false, name: 'Minimum speed at top of a vertical loop', latex: 'v = \\sqrt{gr}', from: ['f2', 'f6'], tip: 'At minimum speed only gravity supplies the centripetal force: mg = mv²/r.' },
  { id: 'd-ucmT', unit: 2, lo: '2.9.A', onSheet: false, name: 'Period of uniform circular motion', latex: 'T = \\dfrac{2\\pi r}{v}', from: ['f7'], tip: 'One period = one circumference traveled at speed v.' },
  { id: 'd-kep', unit: 2, lo: '2.9.B', onSheet: false, name: "Kepler's third law (circular orbit)", latex: 'T^2 = \\dfrac{4\\pi^2}{GM} r^3', from: ['f3', 'f6'], tip: 'Set GMm/r² = mv²/r, then substitute v = 2πr/T.' },

  // ---------------- Unit 3: Energy ----------------
  { id: 'e1', unit: 3, onSheet: true, name: 'Kinetic energy', latex: 'K = \\tfrac{1}{2}mv^2' },
  { id: 'e2', unit: 3, onSheet: true, name: 'Work', latex: 'W = F_{\\parallel}d = Fd\\cos\\theta', assumes: 'Constant force' },
  { id: 'e3', unit: 3, onSheet: true, name: 'Work–energy theorem', latex: '\\Delta K = \\sum W_i = \\sum F_{\\parallel,i}\\, d_i' },
  { id: 'e4', unit: 3, onSheet: true, name: 'Spring potential energy', latex: 'U_s = \\tfrac{1}{2}k(\\Delta x)^2', assumes: 'Ideal spring; Δx from natural length' },
  { id: 'e5', unit: 3, onSheet: true, name: 'Gravitational potential energy (general)', latex: 'U_G = -\\dfrac{G m_1 m_2}{r}', assumes: 'U = 0 at infinite separation' },
  { id: 'e6', unit: 3, onSheet: true, name: 'Gravitational PE near Earth', latex: '\\Delta U_g = mg\\Delta y', assumes: 'Near a planet\'s surface (g constant)' },
  { id: 'e7', unit: 3, onSheet: true, name: 'Average power', latex: 'P_{avg} = \\dfrac{W}{\\Delta t} = \\dfrac{\\Delta E}{\\Delta t}' },
  { id: 'e8', unit: 3, onSheet: true, name: 'Instantaneous power', latex: 'P_{inst} = F_{\\parallel}v = Fv\\cos\\theta' },

  // ---------------- Unit 4: Momentum ----------------
  { id: 'p1', unit: 4, onSheet: true, vector: true, name: 'Momentum', latex: '\\vec{p} = m\\vec{v}' },
  { id: 'p2', unit: 4, onSheet: true, vector: true, name: "Newton's second law (momentum form)", latex: '\\vec{F}_{net} = \\dfrac{\\Delta\\vec{p}}{\\Delta t} = m\\dfrac{\\Delta\\vec{v}}{\\Delta t} = m\\vec{a}' },
  { id: 'p3', unit: 4, onSheet: true, vector: true, name: 'Impulse–momentum theorem', latex: '\\vec{J} = \\vec{F}_{avg}\\Delta t = \\Delta\\vec{p}', assumes: 'Also equals the area under an F vs. t graph' },
  { id: 'p4', unit: 4, onSheet: true, vector: true, name: 'Velocity of center of mass', latex: '\\vec{v}_{cm} = \\dfrac{\\sum \\vec{p}_i}{\\sum m_i} = \\dfrac{\\sum m_i\\vec{v}_i}{\\sum m_i}' },

  // ---------------- Unit 5: Torque & rotation ----------------
  { id: 'r1', unit: 5, onSheet: true, name: 'Angular velocity (constant α)', latex: '\\omega = \\omega_0 + \\alpha t', assumes: 'Constant angular acceleration' },
  { id: 'r2', unit: 5, onSheet: true, name: 'Angular position (constant α)', latex: '\\theta = \\theta_0 + \\omega_0 t + \\tfrac{1}{2}\\alpha t^2', assumes: 'Constant angular acceleration' },
  { id: 'r3', unit: 5, onSheet: true, name: 'Angular velocity–position (no time)', latex: '\\omega^2 = \\omega_0^2 + 2\\alpha(\\theta - \\theta_0)', assumes: 'Constant angular acceleration' },
  { id: 'r4', unit: 5, onSheet: true, name: 'Linear ↔ angular speed', latex: 'v = r\\omega' },
  { id: 'r5', unit: 5, onSheet: true, name: 'Tangential acceleration', latex: 'a_T = r\\alpha' },
  { id: 'r6', unit: 5, onSheet: true, name: 'Torque', latex: '\\tau = r_{\\perp}F = rF\\sin\\theta' },
  { id: 'r7', unit: 5, onSheet: true, name: 'Rotational inertia', latex: 'I = \\sum m_i r_i^2' },
  { id: 'r8', unit: 5, onSheet: true, name: 'Parallel-axis theorem', latex: "I' = I_{cm} + Md^2" },
  { id: 'r9', unit: 5, onSheet: true, name: "Newton's second law (rotation)", latex: '\\alpha_{sys} = \\dfrac{\\sum\\tau}{I_{sys}} = \\dfrac{\\tau_{net}}{I_{sys}}' },

  // ---------------- Unit 6: Rotational energy & momentum ----------------
  { id: 'q1', unit: 6, onSheet: true, name: 'Rotational kinetic energy', latex: 'K = \\tfrac{1}{2}I\\omega^2' },
  { id: 'q2', unit: 6, onSheet: true, name: 'Rotational work', latex: 'W = \\tau\\Delta\\theta', assumes: 'Constant torque' },
  { id: 'q3', unit: 6, onSheet: true, name: 'Angular momentum (rigid system)', latex: 'L = I\\omega' },
  { id: 'q4', unit: 6, onSheet: true, name: 'Angular momentum (point object)', latex: 'L = rmv\\sin\\theta' },
  { id: 'q5', unit: 6, onSheet: true, name: 'Angular impulse', latex: '\\Delta L = \\tau\\Delta t' },
  { id: 'q6', unit: 6, onSheet: true, name: 'Rolling without slipping', latex: '\\Delta x_{cm} = r\\Delta\\theta', assumes: 'Rolling without slipping' },

  { id: 'd-esc', unit: 6, lo: '6.6.A', onSheet: false, name: 'Escape velocity', latex: 'v_{esc} = \\sqrt{\\dfrac{2GM}{r}}', from: ['e1', 'e5'], tip: 'Set total mechanical energy to zero: ½mv² − GMm/r = 0.' },

  // ---------------- Unit 7: Oscillations ----------------
  { id: 'o1', unit: 7, onSheet: true, name: 'Period of a mass–spring system', latex: 'T_s = 2\\pi\\sqrt{\\dfrac{m}{k}}', assumes: 'Ideal spring' },
  { id: 'o2', unit: 7, onSheet: true, name: 'Period of a simple pendulum', latex: 'T_p = 2\\pi\\sqrt{\\dfrac{\\ell}{g}}', assumes: 'Small angular displacement' },
  { id: 'o3', unit: 7, onSheet: true, name: 'SHM position (starts at max)', latex: 'x = A\\cos(2\\pi f t)' },
  { id: 'o4', unit: 7, onSheet: true, name: 'SHM position (starts at equilibrium)', latex: 'x = A\\sin(2\\pi f t)' },

  // ---------------- Unit 8: Fluids ----------------
  { id: 'fl1', unit: 8, onSheet: true, name: 'Density', latex: '\\rho = \\dfrac{m}{V}' },
  { id: 'fl2', unit: 8, onSheet: true, name: 'Pressure', latex: 'P = \\dfrac{F_{\\perp}}{A}' },
  { id: 'fl3', unit: 8, onSheet: true, name: 'Absolute pressure at depth', latex: 'P = P_0 + \\rho g h', assumes: 'Static, incompressible fluid' },
  { id: 'fl4', unit: 8, onSheet: true, name: 'Gauge pressure', latex: 'P_{gauge} = \\rho g h', assumes: 'Static, incompressible fluid' },
  { id: 'fl5', unit: 8, onSheet: true, name: 'Buoyant force', latex: 'F_b = \\rho V g', assumes: 'ρ = fluid density, V = displaced volume' },
  { id: 'fl6', unit: 8, onSheet: true, name: 'Continuity', latex: 'A_1 v_1 = A_2 v_2', assumes: 'Ideal fluid; pipe completely filled' },
  { id: 'fl7', unit: 8, onSheet: true, name: "Bernoulli's equation", latex: 'P_1 + \\rho g y_1 + \\tfrac{1}{2}\\rho v_1^2 = P_2 + \\rho g y_2 + \\tfrac{1}{2}\\rho v_2^2', assumes: 'Ideal fluid; pipe completely filled' },

  { id: 'd-flow', unit: 8, lo: '8.4.A', onSheet: false, name: 'Volume flow rate', latex: '\\dfrac{V}{t} = Av', from: ['fl6'], tip: 'Each side of the continuity equation is a volume per second.' },
  { id: 'd-torr', unit: 8, lo: '8.4.B', onSheet: false, name: "Torricelli's theorem", latex: 'v = \\sqrt{2gh}', from: ['fl7'], tip: 'Both surfaces are at P₀, and the top surface of a large tank is nearly at rest.' },
];

export const SHEET_CONSTANTS = [
  { label: 'Universal gravitational constant', latex: 'G = 6.67 \\times 10^{-11}\\ \\text{N·m}^2/\\text{kg}^2' },
  { label: 'Acceleration due to gravity at Earth’s surface', latex: 'g = 9.8\\ \\text{m/s}^2' },
  { label: 'Gravitational field strength at Earth’s surface', latex: 'g = 9.8\\ \\text{N/kg}' },
  { label: '1 atmosphere of pressure', latex: '1\\ \\text{atm} = 1.0 \\times 10^{5}\\ \\text{N/m}^2 = 1.0 \\times 10^{5}\\ \\text{Pa}' },
];

export const SHEET_CONVENTIONS = [
  'The frame of reference of any problem is assumed to be inertial unless otherwise stated.',
  'Air resistance is assumed to be negligible unless otherwise stated.',
  'Springs and strings are assumed to be ideal unless otherwise stated.',
  'Fluids are assumed to be ideal, and pipes are assumed to be completely filled by fluid, unless otherwise stated.',
];
