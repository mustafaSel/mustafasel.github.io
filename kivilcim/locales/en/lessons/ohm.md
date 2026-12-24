# Ohm's law | 6
> Current is voltage divided by resistance. This is the most important sentence in electronics.
f: V = I × R | Voltage (V) = Current (A) × Resistance (Ω)
If you think about it, you already know this: more pressure means more water, a narrower pipe means less water. Ohm's law is the same idea in numbers.
@w ohm
Play with the sliders. Double the voltage and the current doubles. Double the resistance and the current halves.
## The triangle trick
Put V on top, I and R below. Cover the one you want with your finger and read what is left:
- Cover V: I × R
- Cover I: V ÷ R
- Cover R: V ÷ I
ex: You connect a 450 Ω resistor to a 9 V battery. How many amps flow? | I = V ÷ R | I = 9 ÷ 450 = 0.02 A | Answer: 20 mA
ex: What is the resistance of a heater that draws 3 A at 12 V? | R = V ÷ I | R = 12 ÷ 3 | Answer: 4 Ω
## The LED resistor: a real job
A red LED keeps about 2 V for itself. The battery is 9 V. That leaves 7 V for the resistor. We want 15 mA through the LED: R = 7 ÷ 0.015 ≈ 467 Ω. The shop sells 470 Ω, so you buy that.
@sim led
@task tenMilliamp
x: Putting milliamps straight into the formula. Write **0.02 A**, not 20 mA. Otherwise your answer is a thousand times off.
r: V = I × R.; More voltage means more current, more resistance means less current.; Fix the units first, then calculate.
? 12 V and 6 Ω. What is the current? | 0.5 A | 72 A | *2 A | :I = V ÷ R = 12 ÷ 6.
? 0.1 A flows through 100 Ω. What is the voltage across it? | 1000 V | *10 V | 1 V | :V = I × R = 0.1 × 100.
? What resistor gives 10 mA at 5 V? | 50 Ω | *500 Ω | 5 kΩ | :R = V ÷ I = 5 ÷ 0.010. 10 mA is 0.010 A.
