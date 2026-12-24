# Diode | 4
> A diode is a one-way street for electricity.
@sim diyot
~ Like a valve in the heart: blood goes forward and cannot come back.
The arrow in the symbol shows the way current can go. The stripe on the part is the straight bar of the symbol: the **cathode**, the minus side.
@w diyot
Look at the curve: up to 0.6 V almost nothing, then it shoots up. This is another reason to use a diode with a resistor that limits the current.
ex: 9 V battery, silicon diode and a 1 kΩ resistor in series. The current? | 9 − 0.7 = 8.3 V is left for the resistor | 8.3 ÷ 1000 | Answer: 8.3 mA
## Types
t: Type|Job
t: Rectifier (1N4007)|Turning AC into DC
t: Signal (1N4148)|Fast, small jobs
t: Schottky|Low threshold (0.3 V), fast, stays cooler
t: Zener|A steady voltage in reverse
t: LED|Light
## Reverse polarity protection
Put a diode in series at the input of your device. If someone puts the battery in backwards, no current flows and the device is saved. The price is a loss of 0.7 V.
r: Conducts one way.; About 0.7 V stays across it.; The striped end is the cathode (minus side).
? Which end does the stripe on a diode mark? | Anode | *Cathode | Base | :It matches the straight bar in the symbol.
? 9 V battery, silicon diode and a load in series. How much reaches the load? | 9 V | *about 8.3 V | 0.7 V | :9 − 0.7. The diode keeps its share.
? What is a Schottky diode better at? | Giving off light | Blocking very high voltages | *Low threshold and high speed | :It loses less voltage, so it stays cooler.
