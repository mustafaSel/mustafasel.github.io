# Amplifying with a transistor | 6
> A circuit that turns a whisper into a shout.
A microphone gives a few millivolts. A loudspeaker wants volts. Hold a transistor **in the middle**, between fully on and fully off, and tiny wiggles become large waves at the collector.
@sim yukselt
~ Leave a shower faucet half open. Move the lever a millimeter and the water changes a lot. This middle point is called the **operating point**.
## What does each part do?
- R1 and R2: A voltage divider that holds the base at the middle point.
- RC: Turns a change in current into a change in voltage.
- RE: The stabilizer. It stops the transistor running away as it heats up.
- Capacitor: Blocks DC and lets only the wave through.
f: Gain ≈ − RC ÷ RE | The minus sign: the output is upside down
ex: RC = 2200 Ω, RE = 470 Ω | 2200 ÷ 470 | Answer: about 4.7 times, inverted
ex: The input wiggles by 0.2 V. What does this amplifier give? | 0.2 × 4.7 | Answer: about 0.94 V, upside down
Make the input too large and the top of the wave goes flat. This is called **clipping**. It is the crackle of a speaker turned up too loud. Select the source, raise its voltage and see for yourself.
r: A transistor amplifies when it waits at the middle point.; Gain ≈ RC/RE.; Too much input causes clipping.
? In which region does a transistor amplify? | Cut-off | *Active | Saturation | :In the other two it is only a switch, off or on.
? RC = 4.7 kΩ, RE = 470 Ω. The gain is about: | 100 | 1 | *10 | :4700 ÷ 470, and the output is inverted.
? What is it called when the tops of a wave go flat? | *Clipping | Resonance | Rectification | :The output has hit the supply voltage and cannot go higher.
