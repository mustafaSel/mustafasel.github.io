# Shrinking a circuit: Thevenin | 6
> However complicated it is, seen from two terminals every linear circuit is one battery and one resistor.
~ Two wires come out of a closed box. Even with a hundred resistors inside, from outside you see only two things: "how many volts with nothing connected" and "how much does it sag under load".
## How do you find them?
1. Remove the load.
2. Find the voltage at the open terminals: **Vth**.
3. Silence the sources (voltage source → wire, current source → gap).
4. Find the resistance seen from the terminals: **Rth**.
ex: The output of a divider with 9 V, R1 = 1k, R2 = 2k | Vth = 9 × 2 ÷ 3 = 6 V | Rth = 1k parallel 2k = 667 Ω | With a 667 Ω load the output drops to half | Answer: a 6 V battery + 667 Ω
That is why a divider sags under load! Unless Rth is very small compared with the load, the voltage drops.
**Norton** is the same thing with a current source: IN = Vth ÷ Rth, in parallel with Rth.
ex: What is the Norton version of the example above? | 6 ÷ 667 | Answer: 9 mA in parallel with 667 Ω
## When is the most power transferred?
f: Rload = Rth | Maximum power transfer. The efficiency is only 50%
It is wanted in antenna and radio work. It is not wanted on the grid, because we cannot afford to turn half into heat.
## Superposition
If there are several sources, let each one work alone and add up the results. It is valid only in linear circuits.
r: Vth is the open voltage, Rth the resistance you see.; Small Rth means a strong source.; With superposition solve the sources one by one.
? When finding Rth, what replaces a voltage source? | A 1 Ω resistor | An open gap | *A wire (short circuit) | :A silent voltage source gives 0 V, and that is a wire.
? 10 V and a divider of two 2 kΩ resistors. Rth? | 4 kΩ | 2 kΩ | *1 kΩ | :In parallel: half.
? With which load is the most power transferred? | *Rload = Rth | Rload = 0 | Rload infinite | :With 0 there is no voltage on the load, with infinite there is no current.
