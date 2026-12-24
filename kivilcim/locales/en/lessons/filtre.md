# Filters | 5
> A filter lets some frequencies through and holds others back. A sieve for signals.
~ A sieve lets small stones through and keeps the big ones. An electronic filter looks at how fast something vibrates.
- **Low-pass:** Lets the slow ones through. Bass speaker, noise removal.
- **High-pass:** Lets the fast ones through. Treble speaker.
- **Band-pass:** Lets a certain range through. Picking a radio station.
The simplest one is a resistor and a capacitor. Take the output across the capacitor for low-pass, across the resistor for high-pass.
f: fc = 1 ÷ (2π × R × C) | Cutoff frequency. Here the output drops to 70.7%
@w filtre
@sim filtre
ex: 1 kΩ and 1 µF | 1 ÷ (6.28 × 1000 × 0.000001) | Answer: about 159 Hz
## Decibels (dB)
A way to write large ratios with small numbers. For voltage: dB = 20 × log(output ÷ input). Dropping to half is −6 dB, dropping to a tenth is −20 dB, and the cutoff point is −3 dB.
ex: 2 V goes in, 0.02 V comes out. How many dB? | 0.02 ÷ 2 = 0.01 | 20 × log(0.01) = 20 × (−2) | Answer: −40 dB
@tool filtre
@tool db
r: fc = 1 ÷ (2πRC).; At cutoff the output is −3 dB, that is 71%.; Where you take the output decides the type of filter.
? What does a low-pass filter hold back? | *High frequencies | Low frequencies | DC | :Its name says what passes, not what it stops.
? The voltage drops to a tenth. How many dB? | −10 | *−20 | −3 | :20 × log(0.1) = −20.
? If R or C gets larger, the cutoff frequency: | Stays the same | Goes up | *Goes down | :Both are in the bottom of the formula.
