# Solving a whole circuit: node and mesh | 8
> You know Ohm and Kirchhoff. Now a recipe that solves any resistor network, step by step.
~ In a building with many rooms, you do not have to follow every person. Write down the height of each floor and you know which way everything rolls. Node analysis finds the "height", the voltage, of every junction.
## Method 1: node voltages
1. Choose one point as ground (0 V).
2. Give the unknown points names: VA, VB...
3. For each one write: the currents leaving add up to zero.
4. Solve the equations.
ex: 12 V feeds node A through 2 kΩ. A second source of 6 V feeds A through 3 kΩ. From A, 6 kΩ goes to ground. Find VA. | Write: (VA − 12) ÷ 2 + (VA − 6) ÷ 3 + VA ÷ 6 = 0 (in mA) | Multiply everything by 6: 3(VA − 12) + 2(VA − 6) + VA = 0 | 6 × VA = 48 | Answer: VA = 8 V
Check it with currents: from 12 V comes (12 − 8) ÷ 2 = 2 mA. Into the 6 V source goes (8 − 6) ÷ 3 = 0.67 mA. To ground goes 8 ÷ 6 = 1.33 mA. In 2, out 0.67 + 1.33 = 2. It fits. Notice: the 6 V source is being charged.
## Method 2: mesh currents
1. Draw a current going round in each window of the circuit, all clockwise.
2. In each window write: voltages add up to zero.
3. In a part shared by two windows, the difference of the two currents flows.
4. Solve the equations.
ex: The same circuit with two windows. I1: left, I2: right, the 6 kΩ is shared. | Left: 12 = 2 × I1 + 6 × (I1 − I2), so 8 × I1 − 6 × I2 = 12 | Right: 6 × (I2 − I1) + 3 × I2 + 6 = 0, so −6 × I1 + 9 × I2 = −6 | Solve: I1 = 2 mA, I2 = 0.67 mA | Answer: Through 6 kΩ flows 2 − 0.67 = 1.33 mA, so 6 × 1.33 = 8 V. Same result.
## Which one should you choose?
t: Situation|Easier method
t: Few junctions, many branches|Node
t: Few windows, many parts in a row|Mesh
t: Current sources present|Usually node
t: Writing a program|Node (simulators work this way)
A single node with three branches has a ready formula too (Millman):
f: VA = (V1/R1 + V2/R2 + V3/R3) ÷ (1/R1 + 1/R2 + 1/R3) | For a branch with only a resistor to ground, V = 0
ex: Test it with the same circuit | Top: 12 ÷ 2 + 6 ÷ 3 + 0 = 8 | Bottom: 1/2 + 1/3 + 1/6 = 1 | Answer: 8 ÷ 1 = 8 V
x: Mixing up signs. For a node, choose "leaving is plus" once and keep to it everywhere. If a current comes out negative, it simply flows the other way.
r: Node: currents at a point add up to zero.; Mesh: voltages around a window add up to zero.; Always check the result with the other rule.
? What are the unknowns in node analysis? | *The voltages of the junctions | The resistances | The lengths of the wires | :Once you know the voltages, every current follows from Ohm's law.
? A mesh current comes out as −3 mA. What does that mean? | The calculation is certainly wrong | *It flows opposite to the way you drew it | The resistor is negative | :The size is right, only the direction you guessed was wrong.
? 10 V through 1 kΩ to A, and from A 1 kΩ to ground. VA? | 10 V | *5 V | 2.5 V | :(VA − 10) + VA = 0. It is simply a divider.
