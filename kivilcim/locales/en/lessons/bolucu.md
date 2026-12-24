# Voltage divider | 5
> Two resistors in series turn a large voltage into a smaller one.
~ Think of a staircase with 9 steps. Stand on the third step and you are 3 steps above the floor. The point between two resistors is a step in the middle of the staircase.
f: Vout = Vin × R2 ÷ (R1 + R2) | R2 is the lower resistor (the one connected to ground)
@sim bolucu
ex: Input 9 V, R1 = 1 kΩ, R2 = 2 kΩ | 2 ÷ (1 + 2) = 0.667 | 9 × 0.667 | Answer: 6 V
## Where is it useful?
Light and temperature sensors change their resistance, but a microcontroller reads voltage, not resistance. Make the sensor one of the two resistors, and when the light changes, the voltage changes. A volume knob (potentiometer) is an adjustable divider too.
x: Powering a motor or a bulb from a divider. The moment you connect the load it sits in parallel with R2 and the voltage collapses. A divider is for **signals**, not for **power**. For power use a regulator.
@tool bolucu
@task threeVolts
r: Output = input × lower ÷ total.; Perfect for reading sensors.; Not for supplying power.
? 10 V input, R1 = R2. Output? | *5 V | 10 V | 2.5 V | :If they are equal, exactly half.
? If R2 gets larger, the output: | *Goes up | Goes down | Becomes zero | :The lower share grows.
? Why is a divider bad for powering a motor? | The motor would get too much voltage | The motor would turn backwards | *The motor pulls the voltage down | :The load sits in parallel with R2, so the voltage drops.
