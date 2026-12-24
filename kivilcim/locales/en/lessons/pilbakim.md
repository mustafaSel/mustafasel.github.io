# Battery care and charging | 6
> A battery is a small box of chemistry. Treat it well and it serves you for years. Treat it badly and it catches fire.
## Which battery is which?
t: Type|Cell voltage|Rechargeable?|How is it charged?
t: Alkaline (AA, AAA)|1.5 V|No|Never charge it
t: NiMH (AA, AAA)|1.2 V|Yes|With a NiMH charger
t: Li-ion, LiPo|3.7 V, full at 4.2 V|Yes|Constant current, then constant voltage
t: LiFePO4|3.2 V, full at 3.65 V|Yes|Same method, different voltage
t: Lead-acid (12 V)|12.7 V when full|Yes|With a lead-acid charger, about 14.4 V
## How is lithium charged? CC/CV
First a constant current flows in until the cell reaches 4.2 V. Then the voltage is held at 4.2 V and the current slowly fades. When it is down to about a tenth, charging is finished.
~ Filling a glass: at first you pour fast. Near the rim you slow down so it does not spill.
ex: A 2000 mAh cell is charged at 0.5C. Current and approximate time? | 0.5 × 2000 = 1000 mA | 2000 ÷ 1000 = 2 hours, plus extra for the slow part | Answer: 1 A, about 2.5 to 3 hours
ex: Your TP4056 module is set to 1 A and the cell is only 300 mAh. Is it suitable? | 1000 ÷ 300 = 3.3C | Most small cells allow 0.5 to 1C | Answer: No. Lower the module's current to 150 to 300 mA.
@tool pil
## Rules for a long life
- Lithium is happiest between 20% and 80%. Being full all the time ages it.
- Do not store it empty. For long storage about half full, in a cool, dry place.
- Heat is the greatest enemy. Do not leave it in a car in the sun.
- Do not mix old and new, or different types, in the same device.
- Take the batteries out of a device you will not use for months, they may leak.
!: Stop using a swollen, dented, hot or strange-smelling lithium battery at once. Do not pierce it or press it flat. Put it outside on something that cannot burn and take it to a collection point. If it burns, move away, warn others and call 112 or your local emergency number. The smoke is poisonous.
!: Lead-acid batteries give off hydrogen while charging. Charge them in a ventilated place and keep sparks away. Never short the terminals.
Batteries do not go in the household trash. In Türkiye, waste battery boxes stand in markets, schools and town halls, and most countries have similar collection points.
r: Charge each type only with its own charger.; Lithium: 4.2 V, a BMS, no charging below 0 °C.; Swollen battery: stop, isolate, hand it in.
? At what voltage does a normal Li-ion cell count as full? | 3.7 V | *4.2 V | 5 V | :3.7 V is the average while in use. Going above 4.2 V is dangerous.
? Your phone battery is swollen. What do you do? | *Stop using it and take it to a collection point | Pierce it carefully to let the gas out | Charge it once more to even it out | :The gas and the lithium inside can catch fire.
? Can you put alkaline AA batteries in a charger? | Yes, if they are new | Yes, but slowly | *No, they can leak or burst | :Only batteries marked "rechargeable" may be charged.
