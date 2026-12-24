# What is an op-amp? | 6
> An op-amp is a chip that takes the tiny difference between its two inputs and makes it hundreds of thousands of times larger.
It has two inputs (+ and −) and one output. On its own, even a tiny difference slams the output to the ceiling or the floor. To make it useful, part of the output is fed back to the minus input: **negative feedback**.
~ When you drive, you correct the steering all the time. Drift a little and you turn the other way. An op-amp also keeps correcting its output and tries to keep its two inputs equal.
## Two golden rules
1. **No current** flows into the inputs.
2. With negative feedback, both inputs are at the **same voltage**.
With these two sentences you can solve most op-amp circuits.
@sim opamp
## Two basic circuits
f: Non-inverting: gain = 1 + Rf ÷ Rg | The signal goes to the + input
f: Inverting: gain = − Rf ÷ Rg | The signal goes to the − input through a resistor
ex: Rf = 9 kΩ, Rg = 1 kΩ, non-inverting, input 0.2 V | 1 + 9 = 10 | 0.2 × 10 | Answer: 2 V
ex: You need a gain of 3 and have a 10 kΩ resistor for Rg. What is Rf? | 3 = 1 + Rf ÷ 10k | Rf ÷ 10k = 2 | Answer: 20 kΩ
**Voltage follower:** Connect the output straight to the − input. The gain is 1. Do not call it pointless: it draws no current from the input but can supply current at the output. It is the bodyguard of a weak signal.
x: Thinking the output can go beyond the supply. An op-amp running on 5 V cannot give 7 V, it sticks to the ceiling.
@tool opamp
@task gainThree
r: No current into the inputs, with feedback the inputs are equal.; Two resistors set the gain.; The output cannot exceed the supply.
? Non-inverting, Rf = 4k, Rg = 1k. The gain? | 4 | *5 | −4 | :Gain = 1 + Rf ÷ Rg = 1 + 4.
? Inverting, Rf = 10k, Rg = 2k. The gain? | *−5 | 6 | 5 | :−10 ÷ 2. The minus means the output is upside down.
? What is the gain of a voltage follower? | 0 | *1 | Infinite | :The output is the same as the input, but much stronger in current.
