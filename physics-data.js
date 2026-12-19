// The second tree page, tree.html?physics: nature on the left, electronics on the right,
// and in the middle the bubbles of the trade-off tree that they decide. tree.html draws it.
//
// Same format as tree-data.js, except:
// nodes  kind: nature = physics you cannot change, part = a piece of electronics inside the radar.
// links  have no sign: an arrow only means "this decides that". They play the clips of the bubble they start from.
const row = i => 110 + 90 * i;

const PHYSICS = {
  // from tree-data.js, top to bottom; a click goes to the trade-off tree
  middle: ['beam', 'gain', 'pt', 'echo', 'noise', 'vmax', 'dv', 'dr', 'runamb', 'blind'],

  nodes: [
    // ---------- nature ----------
    { id: 'wave', kind: 'nature', x: 240, y: row(0), name: 'Wavelength', sym: '\\lambda',
      what: 'How long one wave is, from crest to crest. Radio waves travel at the speed of light, so the faster they wiggle, the shorter each wave is: 10 cm at 3 GHz, about 4 mm at the 77 GHz of a car radar. Nature counts sizes in waves. An antenna one metre wide is only 10 waves wide at 3 GHz, but more than 250 waves wide at 77 GHz, so there it points much more sharply.',
      formula: T`\lambda = \frac{c}{f}`,
      clips: [['jSDLfcNhThw', '1:44', '2:33', 'What a radio wave looks like: circles that flatten out'],
              ['MmpPfQ8WoWk', '6:20', '7:02', 'Shorter waves, narrower beam']] },

    { id: 'interf', kind: 'nature', x: 240, y: row(1), name: 'Waves adding up', sym: '',
      what: 'When two waves meet, they add up (interference). Crest on crest, they are "in step" and make a wave twice as tall. Crest on trough, they are "out of step" and cancel. An antenna works this way: in one direction all its parts are in step and make a strong beam, in most others they cancel. Nothing is free: the extra power in the beam is missing everywhere else.',
      formula: T`\underbrace{1 + 1 = 2}_{\text{in step}} \qquad \underbrace{1 - 1 = 0}_{\text{out of step}}`,
      clips: [['jSDLfcNhThw', '2:45', '3:52', 'In step they add up, out of step they cancel']] },

    { id: 'spread', kind: 'nature', x: 240, y: row(2), name: 'Spreading with distance', sym: '1/R^2',
      what: 'A wave spreads out like the skin of a balloon you blow up: the same energy has to cover a bigger and bigger ball. Twice as far away, the skin is 4 times larger, so every square metre gets 4 times less. The echo spreads out again on its way back, which makes it 4 × 4 = 16 times weaker.',
      formula: T`\text{power per m}^2 = \frac{P_t}{4\pi R^2} \qquad \text{there and back: } \frac{1}{R^4}`,
      clips: [['UKbQcEZIKgc', '0:50', '1:33', 'The wave spreads out like a ball'],
              ['UKbQcEZIKgc', '2:43', '3:04', '... and spreads again on the way back']] },

    { id: 'bounce', kind: 'nature', x: 240, y: row(3), name: 'Bouncing off a target', sym: '\\sigma',
      what: 'When the wave hits something, part of it bounces back. How much depends on size, shape and material: a metal plate facing the radar works like a mirror, a slanted one sends the wave somewhere else, and plastic lets most of it through. One number sums it all up, the radar cross section $\\sigma$: how big a metal ball, seen from the front, would give the same echo.',
      formula: T`\text{metal ball: } \sigma = \pi r^2`,
      clips: [['UKbQcEZIKgc', '3:04', '3:42', 'How big a target looks to the radar']] },

    { id: 'air', kind: 'nature', x: 240, y: row(4), name: 'Air and rain loss', sym: 'L',
      what: 'Air is not perfectly clear to radio waves. Oxygen, water vapour and raindrops turn some of the wave into heat or scatter it away, and they take more at higher frequencies. One kilometre of heavy rain lets almost all of a 3 GHz wave through, but less than a tenth of a 77 GHz wave. The echo has to make that trip twice.',
      formula: T`L = 2\,R\,\gamma \qquad (\gamma = \text{dB lost per km})`,
      clips: [['e0M7FiU0NeI', '2:15', '2:42', 'A lower frequency loses less on the way']] },

    { id: 'heat', kind: 'nature', x: 240, y: row(5), name: 'Heat noise', sym: 'kT',
      what: 'In everything that is warm, the electrons jiggle about. In a receiver that gives a faint random hiss (thermal noise), even when nothing is coming in. The warmer it is, and the wider the band of frequencies you listen to, the more hiss. At room temperature, listening to 1 MHz, it is 0.000000000000004 watt. That sounds like nothing, but the echo of a small plane 100 km away can be just as weak.',
      formula: T`N = k\,T\,B \qquad k = 1.38 \times 10^{-23}\ \text{J/K}`,
      clips: [['e0M7FiU0NeI', '4:00', '5:24', 'Warm electrons make noise']] },

    { id: 'doppler', kind: 'nature', x: 240, y: row(6), name: 'Doppler shift', sym: 'f_D',
      what: 'A target that comes closer squeezes the waves together, so the echo comes back at a slightly higher frequency. One that flies away stretches them, so it comes back lower, like the horn of a passing train. For a radar the shift counts twice: on the way there and on the way back. It is tiny: at 3 GHz, a target at 10 m/s shifts the echo by 200 Hz out of 3 billion.',
      formula: T`f_D = \frac{2v}{\lambda}`,
      clips: [['G_tmNtP0gw8', '0:24', '1:02', 'Like the horn of a passing train'],
              ['Ev3lZClnLhQ', '0:29', '0:56', 'A moving target turns the phase'],
              ['Ev3lZClnLhQ', '7:57', '8:26', 'With numbers: 10 m/s gives 200 Hz'],
              ['MBnnXbOM5S4', '7:20', '8:16', 'A plane coming closer (this video counts the shift only once)']] },

    { id: 'uncert', kind: 'nature', x: 240, y: row(7), name: 'Short or sharp, not both', sym: '\\Delta t\\,\\Delta f',
      what: 'A quick click has no clear tone, a long note does. The same goes for every wave: the shorter it lasts, the more its frequency is smeared out. A radar reads the distance from when the echo arrives, and the speed from its frequency. So one short pulse shows where a target is, one long pulse shows how fast it flies, and no single plain pulse shows both. Better electronics cannot fix this. Radars get around it by sending many short pulses and watching for a long time.',
      formula: T`\Delta f \approx \frac{1}{\Delta t}`,
      clips: [['MBnnXbOM5S4', '1:02', '1:48', 'Two turn signals: a short look cannot tell if they match'],
              ['MBnnXbOM5S4', '5:42', '7:03', 'Long signal, sharp peak; short signal, wide peak'],
              ['MBnnXbOM5S4', '8:59', '10:21', 'What that means for a radar']] },

    // ---------- electronics ----------
    { id: 'shifter', kind: 'part', x: 1170, y: row(1), name: 'Phase shifters', sym: '\\Delta\\phi',
      what: 'In a phased array every element has one. It holds the signal back by a small part of a wave. With the right delay on each element, all the waves are in step in the direction you choose, so the beam points there without anything moving. That takes microseconds; turning a dish takes far longer.',
      formula: T`\Delta\phi = \frac{2\pi\, d_x \sin\theta}{\lambda}`,
      catch: 'Every element needs its own, which is a lot of hardware. And when you steer far to the side, the array looks narrower from there: the beam gets wider and the gain drops, to about half at 60°.',
      clips: [['jSDLfcNhThw', '3:52', '5:03', 'Steering without moving anything'],
              ['jSDLfcNhThw', '5:03', '7:10', 'How big must the phase shift be?']] },

    { id: 'pa', kind: 'part', x: 1170, y: row(2), name: 'Power amplifier', sym: 'P_{\\text{sat}}',
      what: 'The last amplifier before the antenna. It turns the small, clean signal into the strong one the radar sends. Push it too hard and it cannot keep up: the tops of the wave get squashed (compression). At saturation, $P_{\\text{sat}}$, putting more in gives nothing more out.',
      formula: T`P_{\text{out}} = G \cdot P_{\text{in}} \quad \text{(until it saturates)}`,
      catch: 'Clean or efficient, not both. Flat out it can turn 60 to 70% of its electricity into radio waves, but squashed ones. Held back to stay clean it is more like 30%, and the rest is heat. A pulsed radar can run flat out, because it does not hide a message in the height of the wave.',
      clips: [['UuE2NTwdLyU', '1:00', '1:33', 'What an amplifier does'],
              ['JBsucv4GKy8', '0:30', '2:13', 'Push it harder and it starts to lag behind'],
              ['JBsucv4GKy8', '3:47', '5:51', 'Flat out: saturation, and clean versus efficient']] },

    { id: 'lna', kind: 'part', x: 1170, y: row(3), name: 'Low-noise amplifier', sym: '\\text{LNA}',
      what: 'The first amplifier behind the antenna. It makes the very weak echo stronger before the rest of the receiver can bury it in noise. The formula shows why the first one matters most: its own noise $F_1$ counts in full, but the noise of everything behind it is divided by its gain $G_1$.',
      formula: T`F = F_1 + \frac{F_2 - 1}{G_1} + \dots`,
      catch: 'It cannot tell echo from noise, so it amplifies both, and it adds a little hiss of its own. It is also delicate: a strong signal can overload it, so there is often a limiter in front to protect it, and that costs a little of the echo.',
      clips: [['e0M7FiU0NeI', '6:07', '6:50', 'Why the first amplifier has to be quiet']] },

    { id: 'filter', kind: 'part', x: 1170, y: row(4), name: 'Filter', sym: 'B',
      what: 'Lets the frequencies you want through and stops the rest. Heat noise is spread evenly over all frequencies, so every bit of the band you shut out is noise you never hear.',
      formula: T`N = k\,T_0\,F\,B`,
      catch: 'Too wide and it lets in extra noise. Too narrow and it cuts into the echo itself, because a sharp echo needs a wide band. And no filter has perfectly steep edges: a bit of what is next door always slips through.',
      clips: [['MlcydOwmRIY', '9:06', '10:52', 'Noise from the wrong side, and the filter that stops it'],
              ['MlcydOwmRIY', '8:51', '9:06', 'A low-pass filter keeps only the slow part']] },

    { id: 'lc', kind: 'part', x: 1450, y: row(4), name: 'Coils and capacitors', sym: 'LC',
      what: 'The small parts filters are made of. A capacitor blocks a steady voltage but lets fast changes through. A coil does the opposite: it lets a steady current through and holds back fast changes. Put together, they let one band of frequencies pass. In the formulas, $Z$ is how hard the part makes it for the current, and $\\omega = 2\\pi f$.',
      formula: T`Z_C = \frac{1}{j\omega C} \qquad Z_L = j\omega L`,
      catch: 'Real coils and capacitors also have some resistance, so every filter eats a little of the signal. And at very high frequencies even a straight bit of wire acts like a coil, so there the filters are drawn as metal strips on the circuit board.',
      clips: [['1rueho621Pw', '1:47', '3:18', 'A capacitor: steady is blocked, fast gets through'],
              ['1rueho621Pw', '11:05', '12:03', 'The formulas for a capacitor and a coil, inside a filter']] },

    { id: 'mixer', kind: 'part', x: 1170, y: row(5), name: 'Mixer and I/Q', sym: '\\otimes',
      what: 'A mixer multiplies two signals. Multiply the echo by a copy of what you sent, and out comes the difference between their frequencies, which is slow enough to measure. That difference holds the Doppler shift (and in an FMCW radar also the distance). Do it twice, the second time with a copy that is a quarter wave late, and you get two numbers, I and Q. Together they show which way the phase turns: is the target coming or going?',
      formula: T`\cos a \cos b = \tfrac{1}{2}\cos(a - b) + \tfrac{1}{2}\cos(a + b)`,
      catch: 'You also get the sum of the two frequencies, so a filter has to take that out. And a frequency just as far on the other side gives the same difference, so its noise lands on top of your echo unless a filter stops it first.',
      clips: [['MlcydOwmRIY', '6:03', '8:51', 'Multiply to subtract'],
              ['Ev3lZClnLhQ', '1:03', '3:23', 'Why one number is not enough: I and Q'],
              ['Ev3lZClnLhQ', '4:58', '5:35', 'The mixer is the part that multiplies']] },

    { id: 'source', kind: 'part', x: 1170, y: row(7), name: 'Signal source', sym: 'f(t)',
      what: 'Makes the wave the radar sends, and sweeps its frequency to make a chirp. Often it is a loop (a PLL): an oscillator you can tune with a voltage is compared with a steady crystal, over and over, and corrected until it runs exactly $N$ times as fast. Change $N$ in small steps and the frequency climbs: a chirp.',
      formula: T`f_{\text{out}} = N \cdot f_{\text{crystal}}`,
      catch: 'A sweep that is wide, fast and perfectly straight is hard to make. If it bends, the echo of one target smears out over several distances.',
      clips: [['MlcydOwmRIY', '1:12', '5:15', 'The loop that makes a chirp, part by part']] },

    { id: 'adc', kind: 'part', x: 1170, y: row(8), name: 'Sampler (ADC)', sym: 'f_s',
      what: 'Measures the voltage many times per second and writes each measurement down as a number (ADC stands for analog-to-digital converter). From here on, the rest of the radar is a computer program. To catch a frequency, it has to measure at least twice in every wave.',
      formula: T`f_s \ge 2 f_{\max}`,
      catch: 'Measure too slowly and fast signals fold back and look like slow ones (aliasing). Faster samplers cost more, use more power and pile up more data.',
      clips: [['MlcydOwmRIY', '11:51', '13:01', 'From a smooth wave to a row of numbers'],
              ['eBHbCZo9QrM', '2:09', '3:40', 'Sample too slowly and signals fold back']] },

    { id: 'switch', kind: 'part', x: 1170, y: row(9), name: 'Talk/listen switch', sym: '\\text{T/R}',
      what: 'A pulsed radar talks and listens with the same antenna. This switch first connects the antenna to the transmitter and, once the pulse is out, to the receiver. It also protects the receiver: the pulse going out is enormously stronger than any echo and would destroy it.',
      formula: T`R_{\text{blind}} = \frac{c\,\tau}{2}`,
      catch: 'While it stands on "talk" the radar is deaf, so echoes from close by are lost. It also eats a little of every signal that passes through. An FMCW radar talks and listens at the same time, so it does not need one.',
      clips: [['MlcydOwmRIY', '17:56', '19:03', 'Deaf while sending: the blind range'],
              ['e0M7FiU0NeI', '5:43', '6:08', 'The switch and the limiter, first in line']] },
  ],

  links: [
    { from: 'wave', to: 'beam', why: 'Beamwidth $\\approx \\lambda/D$: what counts is how many waves wide the antenna is. Half the wavelength, half the beamwidth, with the same antenna.' },
    { from: 'interf', to: 'gain', why: 'Gain is waves in step: they add up in the direction of the beam and mostly cancel everywhere else.' },
    { from: 'spread', to: 'echo', why: 'The wave thins out on the way there and again on the way back: $1/R^2 \\times 1/R^2 = 1/R^4$. Twice as far is 16 times weaker.' },
    { from: 'bounce', to: 'echo', why: 'Only what bounces back towards the radar becomes echo. Twice the $\\sigma$, twice the echo.' },
    { from: 'air', to: 'echo', why: 'Whatever the air and the rain take, there and back, is missing from the echo.' },
    { from: 'heat', to: 'noise', why: '$N = kTB$ is the floor. Any real receiver adds its own noise on top of it.' },
    { from: 'doppler', to: 'vmax', why: 'The radar checks the Doppler shift once per pulse. A shift of more than half the pulse rate looks like a different, slower one: $v_{\\max} = \\lambda\\,\\text{PRF}/4$.' },
    { from: 'uncert', to: 'dv', why: 'Speed is read from a frequency, and a sharp frequency takes time: watch the target for a time $T$ and you get $\\Delta v = \\lambda/(2T)$.' },
    { from: 'uncert', to: 'dr', why: 'Distance needs something short, and something short needs a wide band of frequencies: $\\Delta R = c/2B$.' },
    { from: 'shifter', to: 'gain', why: 'You only get the full gain when all the elements are in step. The phase shifters put them in step for the direction you want.' },
    { from: 'pa', to: 'pt', why: 'It is the last amplifier before the antenna, so the most it can give is the most the radar can send.' },
    { from: 'lna', to: 'noise', why: 'It stands first in line, so its own hiss is amplified by everything behind it. A quiet LNA makes a quiet receiver.' },
    { from: 'filter', to: 'noise', why: 'It sets the $B$ in $N = kT_0FB$: a filter half as wide lets in half the noise.' },
    { from: 'lc', to: 'filter', why: 'A filter is coils and capacitors put together so that only one band of frequencies gets through.' },
    { from: 'mixer', to: 'vmax', why: 'With I and Q the radar can tell coming from going, so the clear speeds run from $-v_{\\max}$ to $+v_{\\max}$. With only one of the two, both directions look the same.' },
    { from: 'source', to: 'dr', why: 'The source makes the chirp. The wider it sweeps ($B$), the finer the distance: $\\Delta R = c/2B$.' },
    { from: 'adc', to: 'runamb', why: 'In an FMCW radar a farther target makes a higher beat frequency. The sampler can only follow frequencies up to half its own rate, and that sets the farthest clear distance.' },
    { from: 'switch', to: 'blind', why: 'An echo that comes back before the switch has turned to "listen" is lost. With a pulse of 1 µs that is everything closer than 150 m.' },
  ],
};

if (location.search === '?physics') {
  const middle = PHYSICS.middle.map((id, i) => ({ ...NODES.find(n => n.id === id), kind: 'home', x: 720, y: row(i) }));
  NODES.splice(0, Infinity, ...PHYSICS.nodes, ...middle);
  LINKS.splice(0, Infinity, ...PHYSICS.links.map(l => ({ ...l, clips: PHYSICS.nodes.find(n => n.id === l.from).clips })));

  const at = s => document.querySelector(s);
  document.title = at('h1').textContent = 'Radar physics and electronics';
  at('#other').href = 'tree.html';
  at('#other').textContent = '← trade-off tree';
  at('.legend').remove();
  at('.hint').textContent = 'An arrow means "this decides that". Click a bubble on the left or right to learn what it is and watch the clips. Click one in the middle to go to it in your trade-off tree.';
  at('#stage').insertAdjacentHTML('beforeend', `<h2 class="col nature" style="left:240px">Nature</h2>
    <h2 class="col" style="left:720px">In your trade-off tree</h2><h2 class="col part" style="left:1170px">Electronics</h2>`);
}
