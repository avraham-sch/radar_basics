// Radar trade-off tree: all the content lives here. tree.html only draws it.
//
// NODES  kind: knob = a choice you make, proc = a processing choice, world = the target,
//              mid = in between, out = what you get.
//        x, y = centre of the bubble on a 1600 x 960 canvas.
//        good (mid and out only): +1 bigger is better, -1 smaller is better. Colours the + and − signs.
//        Text can hold math between $...$ (LaTeX).
// LINKS  sign +1: more of `from` gives more of `to`;  -1: more of `from` gives less of `to`.
//        soft: true = true in the raw receiver but cancelled by processing (drawn dashed, not followed).
// clips  [videoId, start 'm:ss', end 'm:ss' (or null = to the end), label]
const T = String.raw;

const VIDEOS = {
  "1rueho621Pw": {
    "file": "videos/Marshall Bruner/What j Actually Does in a Circuit.mp4",
    "title": "What j Actually Does in a Circuit",
    "channel": "Marshall Bruner"
  },
  "JBsucv4GKy8": {
    "file": "videos/Marshall Bruner/How Hard Can You Push an RF Amplifier？ ｜ P1dB, Psat, and Compression.mp4",
    "title": "How Hard Can You Push an RF Amplifier? | P1dB, Psat, and Compression",
    "channel": "Marshall Bruner"
  },
  "UuE2NTwdLyU": {
    "file": "videos/Marshall Bruner/RF Amplifier Gain ｜ How to Read an RF Datasheet ｜ An Animated Explanation.mp4",
    "title": "RF Amplifier Gain | How to Read an RF Datasheet | An Animated Explanation",
    "channel": "Marshall Bruner"
  },
  "Ey-Z93BbQ0Y": {
    "file": "videos/Marshall Bruner/Pulse Compression： How Matched Filtering Boosts Weak Signals and Sharpens Resolution.mp4",
    "title": "Pulse Compression: How Matched Filtering Boosts Weak Signals and Sharpens Resolution",
    "channel": "Marshall Bruner"
  },
  "Ev3lZClnLhQ": {
    "file": "videos/Marshall Bruner/How to Get Phase From a Signal (Using I⧸Q Sampling).mp4",
    "title": "How to Get Phase From a Signal (Using I/Q Sampling)",
    "channel": "Marshall Bruner"
  },
  "eBHbCZo9QrM": {
    "file": "videos/Marshall Bruner/Aliasing... Or How Sampling Distorts Signals.mp4",
    "title": "Aliasing... Or How Sampling Distorts Signals",
    "channel": "Marshall Bruner"
  },
  "MmpPfQ8WoWk": {
    "file": "videos/Marshall Bruner/How Radars Tell Targets Apart (and When They Can’t) ｜ Radar Resolution.mp4",
    "title": "How Radars Tell Targets Apart (and When They Can’t) | Radar Resolution",
    "channel": "Marshall Bruner"
  },
  "Gc4y4B27PDM": {
    "file": "videos/Marshall Bruner/How to Control a Phased Array Antenna Pattern (Using Tapering⧸Window Functions).mp4",
    "title": "How to Control a Phased Array Antenna Pattern (Using Tapering/Window Functions)",
    "channel": "Marshall Bruner"
  },
  "jSDLfcNhThw": {
    "file": "videos/Marshall Bruner/Phased Arrays - Steering and the Antenna Pattern ｜ An Animated Intro to Phased Arrays.mp4",
    "title": "Phased Arrays - Steering and the Antenna Pattern | An Animated Intro to Phased Arrays",
    "channel": "Marshall Bruner"
  },
  "e0M7FiU0NeI": {
    "file": "videos/Marshall Bruner/What is Radar Signal-to-Noise Ratio？ ｜ The Animated Radar Cheatsheet.mp4",
    "title": "What is Radar Signal-to-Noise Ratio? | The Animated Radar Cheatsheet",
    "channel": "Marshall Bruner"
  },
  "UKbQcEZIKgc": {
    "file": "videos/Marshall Bruner/What is the RADAR Equation？ ｜ The Animated Radar Cheatsheet.mp4",
    "title": "What is the RADAR Equation? | The Animated Radar Cheatsheet",
    "channel": "Marshall Bruner"
  },
  "G_tmNtP0gw8": {
    "file": "videos/Marshall Bruner/How do automotive (FMCW) RADARs measure velocity？.mp4",
    "title": "How do automotive (FMCW) RADARs measure velocity?",
    "channel": "Marshall Bruner"
  },
  "BEg29UuZk6c": {
    "file": "videos/Marshall Bruner/How RADARs use CFAR to detect targets.mp4",
    "title": "How RADARs use CFAR to detect targets",
    "channel": "Marshall Bruner"
  },
  "MlcydOwmRIY": {
    "file": "videos/Marshall Bruner/How do you build an FMCW Radar？.mp4",
    "title": "How do you build an FMCW Radar?",
    "channel": "Marshall Bruner"
  },
  "xUGWHGjCtII": {
    "file": "videos/Marshall Bruner/What is FMCW Radar and why is it useful？.mp4",
    "title": "What is FMCW Radar and why is it useful?",
    "channel": "Marshall Bruner"
  },
  "NtyU6aKZ-cY": {
    "file": "videos/MATLAB/Pulse-Doppler Radar ｜ Understanding Radar Principles.mp4",
    "title": "Pulse-Doppler Radar | Understanding Radar Principles",
    "channel": "MATLAB"
  },
  "UCir6mOW2OU": {
    "file": "videos/MATLAB/Pulse waveform basics： Visualizing radar performance with the ambiguity function.mp4",
    "title": "Pulse waveform basics: Visualizing radar performance with the ambiguity function",
    "channel": "MATLAB"
  },
  "MBnnXbOM5S4": {
    "file": "videos/3Blue1Brown/The more general uncertainty principle, regarding Fourier transforms.mp4",
    "title": "The more general uncertainty principle, regarding Fourier transforms",
    "channel": "3Blue1Brown"
  }
};

const NODES = [
  // ---------- knobs you choose ----------
  { id: 'dia', kind: 'knob', x: 115, y: 265, name: 'Antenna size', sym: 'D',
    what: 'How big the antenna (or the whole array) is. A bigger antenna focuses the energy into a tighter beam and catches more of the echo.',
    formula: T`\theta_{3\text{dB}} \approx \frac{\lambda}{D} \qquad G = \frac{4\pi A_e}{\lambda^2}`,
    catch: 'Bigger antennas are heavier, cost more and are hard to fit on a car bumper, a drone or a mast.',
    clips: [['MmpPfQ8WoWk', '6:13', '7:16', 'Bigger antenna, narrower beam'],
            ['e0M7FiU0NeI', '1:38', '2:11', 'Antenna gain'],
            ['UKbQcEZIKgc', '4:10', '4:41', 'Effective aperture $A_e$']] },

  { id: 'spacing', kind: 'knob', x: 115, y: 40, name: 'Element spacing', sym: 'd_x',
    what: 'In a phased array: the distance between neighbouring antenna elements. The beam is steered by giving each element a small phase shift.',
    formula: T`\Delta\phi = \frac{2\pi\, d_x \sin\theta}{\lambda} \qquad d_x \le \frac{\lambda}{2}`,
    catch: 'Space the elements more than half a wavelength apart and copies of the main beam ("grating lobes") appear in other directions. It is the same thing as aliasing when you sample too slowly.',
    clips: [['jSDLfcNhThw', '2:39', '7:32', 'How a phased array steers its beam'],
            ['jSDLfcNhThw', '18:18', '19:21', 'Spacing and beamwidth'],
            ['eBHbCZo9QrM', '3:40', '4:11', 'Grating lobes are aliasing in space']] },

  { id: 'taper', kind: 'knob', x: 115, y: 130, name: 'Taper', sym: 'w[n]',
    what: 'Turning down the outer elements of the array (or the edges of a block of samples before an FFT) with a window shape such as Hann, Hamming or Taylor.',
    formula: T`AF(\theta) = \sum_n w[n]\, e^{\,j n k d_x \sin\theta}`,
    catch: 'Lower sidelobes, but the main beam gets wider and you lose a little gain. In hardware every element needs its own amplitude control.',
    clips: [['Gc4y4B27PDM', '3:46', '4:52', 'Why sidelobes are a problem'],
            ['Gc4y4B27PDM', '4:52', '5:54', 'The tapering trade-off'],
            ['Gc4y4B27PDM', '6:27', '8:07', 'Tapering in real hardware']] },

  { id: 'freq', kind: 'knob', x: 115, y: 640, name: 'Frequency', sym: 'f_c',
    what: 'The carrier frequency the radar transmits on. The wavelength is $\\lambda = c/f_c$, so higher frequency means shorter waves (a 77 GHz car radar has $\\lambda \\approx 3.9$ mm).',
    formula: T`\lambda = \frac{c}{f_c}`,
    catch: 'Higher frequency gives a sharper beam and more gain from the same antenna, and finer speed measurement. But air and rain soak up more of it, and the fastest speed you can measure without confusion goes down.',
    clips: [['e0M7FiU0NeI', '2:11', '2:42', 'Losses grow with frequency'],
            ['MmpPfQ8WoWk', '9:51', '10:54', 'Wavelength and velocity resolution'],
            ['NtyU6aKZ-cY', '15:01', '16:03', 'Maximum measurable speed']] },

  { id: 'nf', kind: 'knob', x: 115, y: 395, name: 'Receiver noise', sym: 'F',
    what: 'Every receiver adds some hiss of its own. The noise figure $F$ says how much worse it is than a perfect receiver. The first amplifier (the low-noise amplifier, LNA) matters most.',
    formula: T`N = k\,T_0\,F\,B`,
    catch: 'A quieter receiver (a better LNA, cooling) costs money, and nothing gets below the thermal noise floor $kT$.',
    clips: [['e0M7FiU0NeI', '3:12', '4:45', 'Where receiver noise comes from'],
            ['e0M7FiU0NeI', '5:47', '6:49', 'Noise figure and the LNA']] },

  { id: 'pt', kind: 'knob', x: 115, y: 475, name: 'Transmit power', sym: 'P_t',
    what: 'How much power the transmitter sends out. More power, stronger echo, so you can see weaker or farther targets.',
    formula: T`P_r = \frac{P_t\,G^2\,\lambda^2\,\sigma}{(4\pi)^3\,R^4}`,
    catch: 'Power is expensive: bigger amplifier, more heat, more battery. And because of the $R^4$, doubling the power only buys about 19% more range. Pushed past its 1 dB compression point an amplifier distorts; at saturation it cannot give more (pulsed radars often run there on purpose, it is the most efficient).',
    clips: [['UKbQcEZIKgc', '0:33', '2:38', 'The radar equation, step by step'],
            ['xUGWHGjCtII', '1:20', '2:40', 'Peak vs average power'],
            ['JBsucv4GKy8', '2:05', '5:42', 'How hard can you push an amplifier'],
            ['UuE2NTwdLyU', '1:33', '3:07', 'Amplifier gain in dB']] },

  { id: 'tau', kind: 'knob', x: 115, y: 875, name: 'Pulse width', sym: '\\tau',
    what: 'How long each transmitted pulse lasts.',
    formula: T`E = P_t\,\tau \qquad \Delta R = \frac{c\,\tau}{2} \qquad R_{\text{blind}} = \frac{c\,\tau}{2}`,
    catch: 'A longer pulse puts more energy on the target, so it is easier to detect. But a plain pulse then smears two close targets together, and the "blind zone" in front of the radar grows (it cannot listen while it is still transmitting). Pulse compression gets around the first problem.',
    clips: [['Ey-Z93BbQ0Y', '0:30', '1:32', 'Longer pulse, more energy'],
            ['Ey-Z93BbQ0Y', '1:40', '2:00', 'The trade-off table'],
            ['MmpPfQ8WoWk', '1:04', '3:08', 'Pulse width and range resolution'],
            ['UCir6mOW2OU', '8:30', '9:30', 'Narrow pulse: better resolution, lower SNR'],
            ['MBnnXbOM5S4', '8:59', '10:21', 'Long or short? One pulse cannot show distance and speed sharply']] },

  { id: 'bw', kind: 'knob', x: 115, y: 785, name: 'Bandwidth', sym: 'B',
    what: 'How wide a range of frequencies the signal covers. For an FMCW radar: how far the chirp sweeps (for example 1.6 GHz).',
    formula: T`\Delta R = \frac{c}{2B}`,
    catch: 'More bandwidth means finer range resolution, but it needs faster electronics and makes more data, and the spectrum is regulated: you cannot just take as much as you want. It also lets more noise in, but the matched filter wins that back.',
    clips: [['MmpPfQ8WoWk', '3:08', '4:09', 'Bandwidth sets range resolution'],
            ['Ey-Z93BbQ0Y', '10:22', '11:24', 'Resolution $= c/2B$'],
            ['Ey-Z93BbQ0Y', '11:24', '11:54', 'Bandwidth is not free'],
            ['UCir6mOW2OU', '11:02', '11:33', 'Bandwidth and resolution']] },

  { id: 'coding', kind: 'proc', x: 430, y: 920, name: 'Pulse compression', sym: 'B\\tau',
    what: 'Put a chirp (a frequency sweep) or a phase code inside a long pulse. The matched filter in the receiver then squeezes the echo into a narrow spike.',
    formula: T`\Delta R = \frac{c}{2B}\ \ \text{(not } \tfrac{c\tau}{2}\text{)} \qquad \text{compression} = B\,\tau`,
    catch: 'You get the energy of a long pulse and the sharpness of a short one. The price: the spike has "range sidelobes" (about −13 dB for a plain chirp, −22 dB for a 13-bit Barker code) that can hide small targets next to big ones, more processing, and a moving target shifts the spike a little (range–Doppler coupling).',
    clips: [['Ey-Z93BbQ0Y', '5:40', '8:17', 'The matched filter'],
            ['Ey-Z93BbQ0Y', '8:17', '9:19', 'Two targets, now told apart'],
            ['Ey-Z93BbQ0Y', '12:24', '13:56', 'Range sidelobes'],
            ['Ey-Z93BbQ0Y', '13:56', '14:58', 'Barker codes'],
            ['UCir6mOW2OU', '9:25', '11:02', 'A chirp compresses the pulse'],
            ['UCir6mOW2OU', '11:33', '13:39', 'Range–Doppler coupling']] },

  { id: 'fs', kind: 'proc', x: 1205, y: 380, name: 'ADC sample rate', sym: 'f_s',
    what: 'How many times per second the receiver\'s analog-to-digital converter (ADC) measures the signal.',
    formula: T`f_s \ge 2 f_{\max} \qquad R_{\max} = \frac{c\,T_c\,f_s}{4B}\ \ \text{(FMCW)}`,
    catch: 'In an FMCW radar a far target makes a high beat frequency. Sample too slowly and it folds back (aliases) and looks like a near target. Faster ADCs cost more, use more power and make more data.',
    clips: [['eBHbCZo9QrM', '2:06', '3:40', 'Sample too slowly and signals fold back'],
            ['xUGWHGjCtII', '5:00', '6:40', 'Beat frequency tells distance'],
            ['MlcydOwmRIY', '17:15', '18:00', 'From FFT bins to range']] },

  { id: 'prf', kind: 'proc', x: 1205, y: 590, name: 'Pulse rate', sym: '\\text{PRF}',
    what: 'How many pulses (or chirps) the radar sends per second. In an FMCW radar the chirp time $T_c$ plays this role (rate $\\approx 1/T_c$).',
    formula: T`R_{ua} = \frac{c}{2\,\text{PRF}} \qquad v_{\max} = \frac{\lambda\,\text{PRF}}{4}`,
    catch: 'The classic dilemma. A high pulse rate measures fast speeds without confusion, but echoes from far away come back after the next pulse has left and get mixed up with near ones. A low pulse rate is the opposite. You cannot have both.',
    clips: [['MmpPfQ8WoWk', '10:54', '12:26', 'The range–velocity trade-off'],
            ['G_tmNtP0gw8', '14:32', '15:03', '$v_{\\max} = \\lambda / 4T_c$'],
            ['NtyU6aKZ-cY', '1:32', '2:36', 'Pulse rate and maximum range'],
            ['NtyU6aKZ-cY', '15:01', '16:03', 'Pulse rate and maximum speed']] },

  { id: 'npulses', kind: 'proc', x: 960, y: 635, name: 'Pulses per look', sym: 'M',
    what: 'How many pulses (or chirps) the radar collects before it processes them together. That stretch of time is called the coherent processing interval (CPI).',
    formula: T`\Delta v = \frac{\lambda}{2\,M\,T_c} \qquad T_{\text{CPI}} = M\,T_c`,
    catch: 'More pulses: finer speed resolution and a stronger combined echo. But each look takes longer, so the radar updates more slowly.',
    clips: [['G_tmNtP0gw8', '13:30', '14:32', 'More chirps, finer speed resolution'],
            ['MmpPfQ8WoWk', '10:22', '10:54', 'Number of pulses and $\\Delta v$'],
            ['NtyU6aKZ-cY', '8:44', '11:21', 'Adding up pulses (integration)']] },

  { id: 'cfar', kind: 'proc', x: 1205, y: 230, name: 'Detection threshold', sym: '\\alpha',
    what: 'The line a peak must cross to count as a target. CFAR (constant false alarm rate) draws the line automatically: it averages the "reference cells" around the cell under test, skips a few "gap cells", and multiplies by a bias $\\alpha$.',
    formula: T`T = \alpha \cdot \frac{1}{N}\sum_{i=1}^{N} x_i`,
    catch: 'Raise the line and you get fewer false alarms but miss weak targets. Lower it and you catch weak targets but noise spikes start to look like targets too.',
    clips: [['BEg29UuZk6c', '1:01', '4:06', 'Why a fixed line fails, and the CFAR idea'],
            ['BEg29UuZk6c', '4:38', '6:10', 'Gap cells, reference cells and bias'],
            ['BEg29UuZk6c', '5:09', '5:40', 'Turning the knobs']] },

  // ---------- the target ----------
  { id: 'range', kind: 'world', x: 430, y: 535, name: 'Target distance', sym: 'R',
    what: 'How far away the target is. Not something you choose, but it matters hugely: the echo fades with the 4th power of distance. It also widens the angle cell: $\\Delta x \\approx R\\,\\theta_{3\\text{dB}}$.',
    formula: T`P_r \propto \frac{1}{R^4}`,
    clips: [['UKbQcEZIKgc', '1:03', '1:33', 'The wave spreads out'],
            ['UKbQcEZIKgc', '2:38', '3:08', '... and spreads again on the way back'],
            ['NtyU6aKZ-cY', '4:39', '5:09', 'A weak echo in the noise']] },

  { id: 'rcs', kind: 'world', x: 700, y: 285, name: 'Target size', sym: '\\sigma',
    what: 'Radar cross section (RCS): how big the target looks to the radar, in m². It depends on size, shape, material and angle; a stealth jet can look smaller than a bird.',
    formula: T`P_r \propto \sigma`,
    clips: [['UKbQcEZIKgc', '2:38', '3:39', 'Radar cross section']] },

  // ---------- in between ----------
  { id: 'beam', kind: 'mid', good: -1, x: 430, y: 250, name: 'Beamwidth', sym: '\\theta_{3\\text{dB}}',
    what: 'How wide the main beam is, measured where its power has dropped to half (−3 dB).',
    formula: T`\theta_{3\text{dB}} \approx \frac{\lambda}{D}`,
    clips: [['MmpPfQ8WoWk', '4:09', '6:13', 'Beamwidth and telling angles apart'],
            ['MmpPfQ8WoWk', '6:13', '7:16', 'What sets the beamwidth']] },

  { id: 'grating', kind: 'mid', good: -1, x: 700, y: 55, name: 'Grating lobes', sym: '',
    what: 'Full-strength copies of the main beam pointing in wrong directions. They appear when the elements are spaced more than $\\lambda/2$ apart.',
    clips: [['eBHbCZo9QrM', '3:40', '4:11', 'Grating lobes']] },

  { id: 'sll', kind: 'mid', good: -1, x: 960, y: 105, name: 'Angle sidelobes', sym: '',
    what: 'Smaller bumps of sensitivity outside the main beam. A strong object off to the side can sneak in through them. A plain (untapered) array has its first sidelobe about 13 dB below the main beam.',
    clips: [['Gc4y4B27PDM', '3:46', '4:52', 'Sidelobes'],
            ['jSDLfcNhThw', '12:22', '12:54', 'Sidelobes in the antenna pattern']] },

  { id: 'gain', kind: 'mid', good: 1, x: 430, y: 315, name: 'Antenna gain', sym: 'G',
    what: 'How strongly the antenna focuses energy in one direction, compared with spreading it everywhere. It counts twice: once on transmit, once on receive.',
    formula: T`G = \frac{4\pi A_e}{\lambda^2}`,
    clips: [['UKbQcEZIKgc', '1:33', '2:38', 'Gain in the radar equation'],
            ['UKbQcEZIKgc', '4:10', '4:41', 'Gain and effective aperture']] },

  { id: 'atm', kind: 'mid', good: -1, x: 430, y: 595, name: 'Air & rain loss', sym: 'L',
    what: 'Energy soaked up by air, water vapour and rain on the way out and back. It grows with frequency.',
    formula: T`P_r \propto \frac{1}{L}`,
    clips: [['e0M7FiU0NeI', '2:11', '2:42', 'Losses']] },

  { id: 'echo', kind: 'mid', good: 1, x: 960, y: 415, name: 'Echo strength', sym: 'P_r',
    what: 'How much energy comes back from the target. This bubble is the radar equation.',
    formula: T`P_r = \frac{P_t\,G^2\,\lambda^2\,\sigma}{(4\pi)^3\,R^4\,L}`,
    clips: [['UKbQcEZIKgc', '0:33', '2:38', 'The radar equation'],
            ['e0M7FiU0NeI', '1:07', '1:38', 'The signal part of SNR']] },

  { id: 'noise', kind: 'mid', good: -1, x: 960, y: 570, name: 'Noise power', sym: 'N',
    what: 'The random hiss the echo has to compete with. Set by temperature, the receiver\'s noise figure and the bandwidth it listens to.',
    formula: T`N = k\,T_0\,F\,B`,
    clips: [['e0M7FiU0NeI', '3:12', '4:45', 'Thermal noise'],
            ['e0M7FiU0NeI', '4:45', '5:16', 'Noise grows with bandwidth']] },

  { id: 'rsl', kind: 'mid', good: -1, x: 1205, y: 880, name: 'Range sidelobes', sym: '',
    what: 'Small fake "shoulders" on either side of a compressed echo. The shoulders of a big target can bury a small target close to it.',
    clips: [['Ey-Z93BbQ0Y', '12:24', '13:56', 'Range sidelobes'],
            ['Ey-Z93BbQ0Y', '13:56', '14:58', 'Lower sidelobes with Barker codes']] },

  { id: 'snr', kind: 'mid', good: 1, x: 1205, y: 300, name: 'Signal-to-noise', sym: '\\text{SNR}',
    what: 'Echo divided by noise (after processing). The single number that decides whether a target can be seen.',
    formula: T`\text{SNR} = \frac{P_t\,G^2\,\lambda^2\,\sigma\,\tau}{(4\pi)^3\,R^4\,k\,T_0\,F\,L}`,
    clips: [['NtyU6aKZ-cY', '4:39', '5:39', 'Above or below the detection line']] },

  // ---------- what you get ----------
  { id: 'dang', kind: 'out', good: -1, x: 1470, y: 175, name: 'Angle resolution', sym: '\\Delta x',
    what: 'The smallest sideways gap between two targets (at the same distance) that the radar can still tell apart. It grows with distance.',
    formula: T`\Delta x \approx R\,\theta_{3\text{dB}}`,
    clips: [['MmpPfQ8WoWk', '4:09', '6:13', 'Angular resolution']] },

  { id: 'fa', kind: 'out', good: -1, x: 1470, y: 80, name: 'False alarms', sym: 'P_{fa}',
    what: 'How often the radar "sees" a target that is not there: a noise spike, clutter, or something leaking in through a sidelobe.',
    clips: [['BEg29UuZk6c', '1:01', '4:06', 'Noise spikes vs real targets']] },

  { id: 'maxr', kind: 'out', good: 1, x: 1470, y: 355, name: 'Detection range', sym: 'R_{\\max}',
    what: 'The farthest distance at which a target\'s echo is still strong enough to be detected.',
    formula: T`R_{\max} = \left(\frac{P_t\,G^2\,\lambda^2\,\sigma\,\tau}{(4\pi)^3\,k\,T_0\,F\,L\;\text{SNR}_{\min}}\right)^{1/4}`,
    clips: [['UKbQcEZIKgc', '0:33', '2:38', 'The radar equation']] },

  { id: 'miss', kind: 'out', good: -1, x: 1470, y: 245, name: 'Missed targets', sym: 'P_{\\text{miss}}',
    what: 'How often a real target goes undetected.',
    clips: [['BEg29UuZk6c', '5:09', '5:40', 'Threshold too high: targets slip under'],
            ['NtyU6aKZ-cY', '4:39', '5:39', 'A weak echo below the line']] },

  { id: 'dr', kind: 'out', good: -1, x: 1470, y: 915, name: 'Range resolution', sym: '\\Delta R',
    what: 'The smallest gap in distance between two targets that the radar can still tell apart.',
    formula: T`\Delta R = \frac{c}{2B} \quad \left(\text{plain pulse: } \frac{c\,\tau}{2}\right)`,
    clips: [['MmpPfQ8WoWk', '1:04', '4:09', 'Range resolution'],
            ['MBnnXbOM5S4', '8:59', '9:38', 'Long echoes pile up, short ones stay apart']] },

  { id: 'blind', kind: 'out', good: -1, x: 1470, y: 760, name: 'Blind range', sym: 'R_{\\text{blind}}',
    what: 'The zone right in front of a pulsed radar where it cannot see, because it is still transmitting when the echo arrives. FMCW radars send and listen at the same time, so they have almost none.',
    formula: T`R_{\text{blind}} = \frac{c\,\tau}{2} \qquad (\tau = 1\,\mu s \Rightarrow 150\,\text{m})`,
    clips: [['MlcydOwmRIY', '17:56', '19:03', 'Blind range, and why FMCW avoids it']] },

  { id: 'runamb', kind: 'out', good: 1, x: 1470, y: 415, name: 'Unambiguous range', sym: 'R_{ua}',
    what: 'The farthest distance the radar can measure without mixing things up. Pulsed radar: the echo must come back before the next pulse leaves. FMCW radar: the beat frequency must stay below what the ADC can sample.',
    formula: T`R_{ua} = \frac{c}{2\,\text{PRF}} \qquad R_{\max} = \frac{c\,T_c\,f_s}{4B}\ \ \text{(FMCW)}`,
    clips: [['MlcydOwmRIY', '17:15', '18:00', 'The range axis of an FMCW radar'],
            ['NtyU6aKZ-cY', '1:32', '2:36', 'Max range of a pulsed radar']] },

  { id: 'vmax', kind: 'out', good: 1, x: 1470, y: 830, name: 'Unambiguous speed', sym: 'v_{\\max}',
    what: 'The fastest speed the radar can measure before speeds "wrap around" and a fast target looks slow (like wagon wheels in old films).',
    formula: T`v_{\max} = \frac{\lambda}{4\,T_c} = \frac{\lambda\,\text{PRF}}{4}`,
    clips: [['G_tmNtP0gw8', '14:32', '15:03', '$v_{\\max}$ of an FMCW radar'],
            ['NtyU6aKZ-cY', '15:01', '16:03', 'Maximum speed of a pulsed radar']] },

  { id: 'dv', kind: 'out', good: -1, x: 1470, y: 690, name: 'Speed resolution', sym: '\\Delta v',
    what: 'The smallest difference in speed between two targets that the radar can still tell apart.',
    formula: T`\Delta v = \frac{\lambda}{2\,M\,T_c}`,
    clips: [['MmpPfQ8WoWk', '9:51', '10:54', 'Velocity resolution'],
            ['G_tmNtP0gw8', '13:30', '15:03', 'A real chip: $M = 40$, $\\Delta v \\approx 1.2$ m/s'],
            ['MBnnXbOM5S4', '9:38', '10:21', 'A short pulse blurs the speeds, a long one sharpens them']] },

  { id: 'ttime', kind: 'out', good: -1, x: 1470, y: 630, name: 'Time per look', sym: 'T_{\\text{CPI}}',
    what: 'How long the radar needs to collect one full measurement. Shorter means faster updates.',
    formula: T`T_{\text{CPI}} = M\,T_c = \frac{M}{\text{PRF}}`,
    clips: [['G_tmNtP0gw8', '13:30', '14:32', 'The coherent processing interval'],
            ['MBnnXbOM5S4', '1:02', '1:48', 'Two turn signals: why you have to watch longer to be sure']] },
];

const LINKS = [
  { from: 'pt', to: 'echo', sign: 1, why: 'More power out, more echo back: the echo is directly proportional to $P_t$.',
    clips: [['UKbQcEZIKgc', '0:33', '2:38', 'The radar equation'], ['e0M7FiU0NeI', '1:07', '1:38', 'Signal power']] },
  { from: 'dia', to: 'gain', sign: 1, why: 'A bigger antenna catches and focuses more energy.',
    clips: [['e0M7FiU0NeI', '1:38', '2:11', 'Antenna gain'], ['UKbQcEZIKgc', '4:10', '4:41', 'Effective aperture']] },
  { from: 'dia', to: 'beam', sign: -1, why: 'Beamwidth $\\approx \\lambda/D$: double the antenna, halve the beam.',
    clips: [['MmpPfQ8WoWk', '6:13', '7:16', 'Bigger antenna, narrower beam']] },
  { from: 'freq', to: 'beam', sign: -1, why: 'Shorter wavelength gives a narrower beam from the same antenna ($\\theta \\approx \\lambda/D$).',
    clips: [['MmpPfQ8WoWk', '6:13', '7:16', 'What sets the beamwidth']] },
  { from: 'freq', to: 'gain', sign: 1, why: 'For the same antenna size, a shorter wavelength gives more gain ($G = 4\\pi A_e/\\lambda^2$).',
    clips: [['UKbQcEZIKgc', '4:10', '4:41', 'Gain and effective aperture']] },
  { from: 'freq', to: 'atm', sign: 1, why: 'Higher frequencies are absorbed more by air, water vapour and rain.',
    clips: [['e0M7FiU0NeI', '2:11', '2:42', 'Losses']] },
  { from: 'freq', to: 'dv', sign: -1, why: '$\\Delta v = \\lambda/(2MT_c)$: a shorter wavelength turns the same phase step into a smaller speed, so speeds are measured more finely.',
    clips: [['MmpPfQ8WoWk', '9:51', '10:54', 'Velocity resolution']] },
  { from: 'freq', to: 'vmax', sign: -1, why: '$v_{\\max} = \\lambda/(4T_c)$: with a shorter wavelength the phase spins faster and wraps around at a lower speed.',
    clips: [['G_tmNtP0gw8', '14:32', '15:03', 'Maximum speed'], ['NtyU6aKZ-cY', '15:01', '16:03', 'Maximum speed']] },
  { from: 'gain', to: 'echo', sign: 1, why: 'Gain counts twice, on transmit and on receive: $G^2$ in the radar equation.',
    clips: [['UKbQcEZIKgc', '1:33', '2:38', 'Gain in the radar equation']] },
  { from: 'beam', to: 'dang', sign: 1, why: 'Two targets inside the same beam blur into one.',
    clips: [['MmpPfQ8WoWk', '4:09', '6:13', 'Angular resolution']] },
  { from: 'taper', to: 'sll', sign: -1, why: 'Turning down the edge elements smooths the pattern and lowers the sidelobes.',
    clips: [['Gc4y4B27PDM', '4:52', '5:54', 'The tapering trade-off']] },
  { from: 'taper', to: 'beam', sign: 1, why: 'The main beam gets wider, because the edge elements now do less of the focusing.',
    clips: [['Gc4y4B27PDM', '4:52', '5:54', 'The tapering trade-off']] },
  { from: 'taper', to: 'gain', sign: -1, why: 'You give up a little gain, because the edge elements send out less power.',
    clips: [['Gc4y4B27PDM', '4:52', '5:54', 'The tapering trade-off'], ['Gc4y4B27PDM', '6:27', '8:07', 'Tapering in hardware']] },
  { from: 'sll', to: 'fa', sign: 1, why: 'A strong object off to the side leaks in through a sidelobe and looks like a target in the beam.',
    clips: [['Gc4y4B27PDM', '3:46', '4:52', 'Why sidelobes are a problem'], ['jSDLfcNhThw', '12:22', '12:54', 'Sidelobes']] },
  { from: 'spacing', to: 'grating', sign: 1, why: 'Elements more than $\\lambda/2$ apart sample the wave too sparsely, so copies of the beam appear (aliasing, in space).',
    clips: [['eBHbCZo9QrM', '3:40', '4:11', 'Grating lobes are aliasing']] },
  { from: 'spacing', to: 'beam', sign: -1, why: 'The same number of elements spread wider is a bigger array, so the beam gets narrower.',
    clips: [['jSDLfcNhThw', '18:18', '19:21', 'Spacing and beamwidth']] },
  { from: 'grating', to: 'fa', sign: 1, why: 'A grating lobe is as strong as the main beam: anything it hits shows up in the wrong direction.',
    clips: [['eBHbCZo9QrM', '3:40', '4:11', 'Grating lobes']] },
  { from: 'tau', to: 'echo', sign: 1, why: 'A longer pulse puts more energy on the target (energy = power × time).',
    clips: [['Ey-Z93BbQ0Y', '0:30', '1:32', 'Longer pulse, more energy']] },
  { from: 'tau', to: 'dr', sign: 1, why: 'For a plain pulse $\\Delta R = c\\tau/2$: echoes from two close targets overlap. Pulse compression breaks this link.',
    clips: [['MmpPfQ8WoWk', '1:04', '3:08', 'Pulse width and range resolution'], ['UCir6mOW2OU', '8:30', '9:30', 'Narrow pulse: better resolution, lower SNR']] },
  { from: 'tau', to: 'blind', sign: 1, why: 'The radar cannot listen while it is transmitting: the blind zone is $c\\tau/2$.',
    clips: [['MlcydOwmRIY', '17:56', '19:03', 'Blind range']] },
  { from: 'bw', to: 'dr', sign: -1, why: '$\\Delta R = c/2B$: bandwidth is what really sets range resolution.',
    clips: [['MmpPfQ8WoWk', '3:08', '4:09', 'Bandwidth sets range resolution'], ['Ey-Z93BbQ0Y', '10:22', '11:24', 'Resolution $= c/2B$'], ['UCir6mOW2OU', '11:02', '11:33', 'Bandwidth and resolution']] },
  { from: 'bw', to: 'noise', sign: 1, soft: true,
    why: 'A wider receiver lets in more noise ($N = kTB$). But the matched filter gains back exactly as much (processing gain $B\\tau$), so the SNR after processing does not change. That is why this line is dashed and not followed when you turn a knob.',
    clips: [['e0M7FiU0NeI', '4:45', '5:16', 'Noise grows with bandwidth'], ['Ey-Z93BbQ0Y', '7:14', '8:17', 'The matched filter boosts the signal']] },
  { from: 'bw', to: 'runamb', sign: -1, why: 'FMCW: with the same chirp time and ADC, a wider (steeper) chirp gives every target a higher beat frequency, so far targets pass the ADC limit sooner ($R_{\\max} = cT_cf_s/4B$).',
    clips: [['MlcydOwmRIY', '17:15', '18:00', 'The range axis of an FMCW radar']] },
  { from: 'coding', to: 'dr', sign: -1, why: 'The matched filter squeezes a long coded pulse into a spike only about $1/B$ wide.',
    clips: [['Ey-Z93BbQ0Y', '8:17', '9:19', 'Two targets, now told apart'], ['UCir6mOW2OU', '9:25', '11:02', 'A chirp compresses the pulse']] },
  { from: 'coding', to: 'rsl', sign: 1, why: 'The squeezed spike has sidelobes: about −13 dB for a plain chirp, −22 dB for a 13-bit Barker code (tapering lowers them further).',
    clips: [['Ey-Z93BbQ0Y', '12:24', '13:56', 'Range sidelobes'], ['Ey-Z93BbQ0Y', '13:56', '14:58', 'Barker codes']] },
  { from: 'rsl', to: 'miss', sign: 1, why: 'A big target\'s range sidelobes can bury a small target right next to it (the plane and the parachutist).',
    clips: [['Ey-Z93BbQ0Y', '12:54', '13:56', 'The plane and the parachutist']] },
  { from: 'nf', to: 'noise', sign: 1, why: 'A noisier receiver adds its own hiss on top of the thermal noise.',
    clips: [['e0M7FiU0NeI', '5:47', '6:49', 'Noise figure']] },
  { from: 'noise', to: 'snr', sign: -1, why: 'More noise, smaller ratio.',
    clips: [['e0M7FiU0NeI', '3:12', '4:45', 'Noise']] },
  { from: 'echo', to: 'snr', sign: 1, why: 'Stronger echo, bigger ratio.',
    clips: [['e0M7FiU0NeI', '1:07', '1:38', 'Signal power']] },
  { from: 'range', to: 'echo', sign: -1, why: 'The wave spreads out on the way there and again on the way back: $1/R^2 \\times 1/R^2 = 1/R^4$. Twice as far is 16 times weaker.',
    clips: [['UKbQcEZIKgc', '1:03', '1:33', 'Spreading out'], ['UKbQcEZIKgc', '2:38', '3:08', 'Coming back'], ['NtyU6aKZ-cY', '4:39', '5:09', 'A weak echo']] },
  { from: 'rcs', to: 'echo', sign: 1, why: 'A target that looks bigger reflects more.',
    clips: [['UKbQcEZIKgc', '2:38', '3:39', 'Radar cross section']] },
  { from: 'atm', to: 'echo', sign: -1, why: 'Whatever the air soaks up never comes back.',
    clips: [['e0M7FiU0NeI', '2:11', '2:42', 'Losses']] },
  { from: 'snr', to: 'maxr', sign: 1, why: 'More SNR means the echo stays above the noise farther out. Because of the $R^4$, 16 times more SNR only doubles the range.',
    clips: [] },
  { from: 'snr', to: 'miss', sign: -1, why: 'The more the echo sticks out of the noise, the less likely it is missed.',
    clips: [['NtyU6aKZ-cY', '4:39', '5:39', 'Detection threshold']] },
  { from: 'cfar', to: 'fa', sign: -1, why: 'A higher line ignores more noise spikes.',
    clips: [['BEg29UuZk6c', '5:09', '5:40', 'Turning the bias']] },
  { from: 'cfar', to: 'miss', sign: 1, why: 'A higher line also lets weak real targets fall under it.',
    clips: [['BEg29UuZk6c', '5:09', '5:40', 'Turning the bias']] },
  { from: 'prf', to: 'runamb', sign: -1, why: 'The echo must come back before the next pulse leaves: $R_{ua} = c/(2\\,\\text{PRF})$. 1 kHz gives 150 km.',
    clips: [['NtyU6aKZ-cY', '1:32', '2:36', 'Pulse rate and maximum range']] },
  { from: 'prf', to: 'vmax', sign: 1, why: 'The pulses sample the Doppler shift. Sample faster and higher speeds fit before they wrap around (aliasing).',
    clips: [['G_tmNtP0gw8', '14:32', '15:03', 'Maximum speed'], ['NtyU6aKZ-cY', '15:01', '16:03', 'Maximum speed']] },
  { from: 'prf', to: 'dv', sign: 1, why: 'With the same number of pulses, a faster pulse rate means a shorter look, so speeds are measured more coarsely.',
    clips: [['MmpPfQ8WoWk', '9:51', '10:22', 'Pulse rate and $\\Delta v$']] },
  { from: 'prf', to: 'ttime', sign: -1, why: 'Pulses come faster, so $M$ of them take less time.',
    clips: [] },
  { from: 'npulses', to: 'dv', sign: -1, why: 'A longer look gives finer frequency (speed) resolution, just like a longer FFT.',
    clips: [['MmpPfQ8WoWk', '10:22', '10:54', 'Number of pulses and $\\Delta v$'], ['G_tmNtP0gw8', '13:30', '14:32', 'More chirps']] },
  { from: 'npulses', to: 'ttime', sign: 1, why: 'More pulses take more time ($T_{\\text{CPI}} = M\\,T_c$).',
    clips: [['G_tmNtP0gw8', '13:30', '14:32', 'The coherent processing interval']] },
  { from: 'npulses', to: 'snr', sign: 1, why: 'Adding up $M$ pulses (integration) raises the SNR, up to $M$ times when done coherently.',
    clips: [['NtyU6aKZ-cY', '8:44', '11:21', 'Pulse integration']] },
  { from: 'fs', to: 'runamb', sign: 1, why: 'FMCW: a farther target gives a higher beat frequency, and the ADC must sample at least twice that fast (Nyquist).',
    clips: [['eBHbCZo9QrM', '2:06', '3:40', 'Nyquist'], ['xUGWHGjCtII', '5:00', '6:40', 'Beat frequency tells distance']] },
];

// The building blocks every bubble leans on.
const BASICS = [
  { name: 'Decibels', sym: '\\text{dB}', clips: [['UuE2NTwdLyU', '1:33', '3:07', 'Gain, and why we use dB'], ['UuE2NTwdLyU', '3:30', '4:15', '$20\\log$ for voltage, $10\\log$ for power']] },
  { name: 'Complex numbers', sym: 'j', clips: [['1rueho621Pw', '0:00', null, 'What $j$ actually does (whole video)']] },
  { name: 'I/Q sampling', sym: 'I + jQ', clips: [['Ev3lZClnLhQ', '1:03', '3:10', 'One sine wave is not enough to know the phase'], ['Ev3lZClnLhQ', '9:54', '10:58', 'I and Q give the phase']] },
  { name: 'Sampling & aliasing', sym: 'f_s \\ge 2f_{\\max}', clips: [['eBHbCZo9QrM', '0:15', '0:45', 'The golden rule'], ['eBHbCZo9QrM', '2:06', '3:40', 'Sample too slowly and signals fold back']] },
  { name: 'FFT', sym: 'X[k]', clips: [['MlcydOwmRIY', '14:37', '17:26', 'The FFT, with code'], ['MBnnXbOM5S4', '2:50', '5:39', 'What the Fourier transform does: winding a signal around a circle'], ['MBnnXbOM5S4', '5:42', '7:03', 'Long signal, sharp peak; short signal, wide peak']] },
  { name: 'Matched filter', sym: 'h(t)', clips: [['Ey-Z93BbQ0Y', '5:40', '8:17', 'The matched filter'], ['NtyU6aKZ-cY', '5:39', '8:44', 'The matched filter']] },
  { name: 'FMCW radar', sym: 'f_{\\text{beat}}', clips: [['MlcydOwmRIY', '0:35', '1:20', 'Block diagram of an FMCW radar'], ['xUGWHGjCtII', '5:00', '6:40', 'Beat frequency tells distance'], ['G_tmNtP0gw8', '10:40', '13:20', 'Phase from chirp to chirp tells speed']] },
  { name: 'Pulse-Doppler', sym: 'f_D', clips: [['NtyU6aKZ-cY', '13:00', '16:40', 'Speed from the phase across pulses']] },
];
