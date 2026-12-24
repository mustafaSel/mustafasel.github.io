# Reading a datasheet | 6
> Every part has an identity card. Learn to read four boxes in it and you will burn out far fewer parts.
A datasheet is a document written by the manufacturer. It may be 40 pages long, but nobody reads it like a novel. You open the page you need.
~ It is like the leaflet in a medicine box. You look for the dose, the maximum and the warnings. You skip the chemistry.
## Where to look first
1. **First page:** What the part does and its key features.
2. **Pin configuration:** Which leg is which. Check whether the drawing is seen from the top or the bottom.
3. **Absolute maximum ratings:** The limits you must never cross, not even for a moment.
4. **Recommended operating conditions:** The values you should really work with.
5. **Typical application:** A ready circuit. Usually the best place to start.
## Min, typ, max
t: Column|Meaning
t: Min|The weakest part in the box still gives at least this
t: Typ|The usual value, not a promise
t: Max|No part goes beyond this
Do your calculation with the **worst** case, not with the typical value.
ex: An LED sheet says: forward voltage 1.8 V min, 2.0 V typ, maximum current 30 mA. Resistor for 5 V and 15 mA? | The current is highest when the LED takes the least voltage: 1.8 V | (5 − 1.8) ÷ 0.015 | Answer: 213 Ω. Use 220 Ω.
ex: A regulator sheet says: thermal resistance to air 65 °C/W. It gives off 1 W of heat in a room at 25 °C. How hot does the chip get? | Rise: 1 × 65 = 65 °C | 25 + 65 | Answer: 90 °C. Below the usual 125 °C limit, but it will burn your finger.
x: Running a part at its absolute maximum. That line means "above this it may die", not "this is fine". Leave a margin of 20 to 50%.
r: Pinout, absolute maximum, recommended values, typical circuit.; Typ is not a guarantee, use min and max.; Search for the part number plus the word "datasheet".
? Which part of a datasheet lists limits you must never cross? | Typical application | *Absolute maximum ratings | Ordering information | :Crossing them even briefly can kill the part.
? What does "typ" mean in a table? | *A usual value, not guaranteed | The lowest value you can get | The value every part is tested to have | :Only min and max are promises.
? A MOSFET has an absolute maximum of 30 V. Which supply is sensible? | 30 V | 29 V | *12 V | :Real circuits have voltage spikes. Leave a good margin.
