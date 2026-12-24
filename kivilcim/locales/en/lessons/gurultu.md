# Noise and a clean signal | 5
> Noise is electricity you do not want. It never disappears completely, but you can quiet it.
~ Trying to hear a whisper in a crowded restaurant. Either your friend shouts, or the restaurant goes quiet, or you sit closer. Electronics has the same three cures.
## Where does it come from?
- 50 Hz hum from the mains (60 Hz in the US)
- Sparks from motors, relays and switching supplies
- Nearby phones and radios
- The parts' own hiss, caused by heat
## Cures
1. A **100 nF** capacitor as close as possible to the supply of every chip.
2. A short, thick ground path. Do not let motor current and a sensor share the same ground wire.
3. Make the signal cable **twisted** or **shielded**.
4. Amplify the signal right at its source, then carry it.
5. Add a low-pass filter.
6. Use a **differential signal**: send the opposite of the signal on a second wire. Noise lands equally on both, and subtracting removes it. USB, Ethernet and CAN work this way.
ex: Noise adds 0.3 V to both wires. They carry +1 V and −1 V. What does the receiver see? | Wire A: 1 + 0.3 = 1.3 V | Wire B: −1 + 0.3 = −0.7 V | 1.3 − (−0.7) | Answer: 2 V. The noise is gone.
r: 100 nF next to every chip.; Keep power ground and signal ground apart, join them at one point.; A differential signal cancels noise.
? The standard capacitor placed next to a chip: | 1 pF | 1 F | *100 nF | :Small enough to be fast, large enough to help.
? Why is an Ethernet cable made of twisted pairs? | *So noise hits both wires equally and cancels | So the cable becomes shorter | So more current can flow | :The receiver only looks at the difference between the two.
? What is the frequency of mains hum in Türkiye? | 5 Hz | *50 Hz | 5000 Hz | :And its multiples: 100, 150 Hz and so on.
