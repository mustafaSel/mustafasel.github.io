# Zener and regulator | 5
> The guards that keep the output steady even when the input changes.
A **Zener diode** starts to conduct in reverse at a certain voltage and holds that voltage steady.
~ The overflow of a dam. When the water rises above a certain level the extra runs off, and the level stays the same.
@sim zener
Select the battery and move its voltage between 7 and 20 V. The output stays around 5 V.
## Linear regulator: 7805
Three legs: input, ground, output. Give it about 7 V or more and you get 5 V. It turns the extra voltage **into heat**.
f: Heat = (Vin − Vout) × I | Power turned into heat in the regulator
ex: 12 V in, 5 V out, 0.5 A | (12 − 5) × 0.5 | Answer: 3.5 W. It needs a heatsink!
The last two digits of the name are the voltage: 7805 → 5 V, 7812 → 12 V. The AMS1117-3.3 gives 3.3 V and is happy with only about 1.1 V extra at its input (low dropout, **LDO**).
If there is too much heat, a **buck** (switching) converter is used. Its efficiency is around 90%.
ex: What is the efficiency of the 7805 above? | Useful: 5 × 0.5 = 2.5 W | Drawn: 12 × 0.5 = 6 W | 2.5 ÷ 6 | Answer: about 42%
r: A Zener holds a voltage by spilling the extra.; 7805 = 5 V, the extra becomes heat.; For a large difference choose a buck converter.
? How many volts does a 7812 give? | 78 V | 5 V | *12 V | :The last two digits tell you.
? 9 V in, 5 V out, 1 A. The heat? | *4 W | 9 W | 5 W | :Heat = (9 − 5) × 1. The extra voltage turns into heat.
? How is a Zener connected? | In series with the load, in either direction | Forward, with no resistor | *In reverse, with a series resistor | :In reverse it holds its voltage. The resistor limits the current.
