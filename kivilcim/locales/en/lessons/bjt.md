# Transistor (BJT) | 7
> A faucet that controls a large current with a small one.
It has three legs: **base (B)**, **collector (C)**, **emitter (E)**.
~ You open the gate of a dam with a small lever. The lever is the base, the mighty water runs from collector to emitter. You are not pushing the water, you only open the gate.
@sim npn
Press the button. Less than a milliamp goes into the base, and many times more goes through the LED.
f: IC = β × IB | β (gain) is mostly 100 to 300
## Three states
t: State|Base|Collector-emitter|Load
t: Cut-off|No current|Open switch (does not conduct)|Off
t: Active|A little current|Adjusts the current|Partly on, in an amplifier
t: Saturation|Plenty of current|Closed switch (conducts, ≈0.2 V)|Fully on
## Using it as a switch
1. How much does the load draw? 100 mA.
2. Base current needed: 100 ÷ 100 = 1 mA.
3. For solid saturation give 3 to 10 times that: 5 mA.
4. From a 5 V signal R = (5 − 0.7) ÷ 0.005 ≈ 860 Ω → use 820 Ω.
ex: β = 150 and IB = 20 µA in the active region. Find IC. | 150 × 0.00002 | Answer: 0.003 A = 3 mA
@tool bjt
A **PNP** is the mirror image: it conducts when the base is pulled low and sits above the load.
x: Forgetting the base resistor. Base to emitter is a diode. Without a resistor it burns.
@task transistor
r: The base is in charge, the current flows from the collector.; IC = β × IB.; Always put a resistor on the base.
? How do you switch a transistor off? | *Remove the base current | Raise the collector voltage | Shorten the emitter wire | :No base current, no collector current.
? β = 200, IB = 0.1 mA. IC? | 2 mA | *20 mA | 200 mA | :IC = β × IB = 200 × 0.1.
? In a conducting NPN, the voltage from base to emitter is about: | 0 V | *0.7 V | 5 V | :It is a silicon junction, like a diode.
