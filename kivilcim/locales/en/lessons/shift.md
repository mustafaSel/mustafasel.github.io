# More outputs: 74HC595 and drivers | 6
> Ran out of pins? One chip gives you 8 more outputs for 3 pins. For heavy loads you add a driver.
## How does a shift register work?
~ People pass boxes along in a row. On each clap everyone hands their box to the next person. After 8 claps, 8 boxes are in place. Then someone calls "show!" and everyone lifts their box at once.
The 74HC595 needs three wires from you:
- **DATA (SER):** The next bit, 0 or 1.
- **CLOCK (SRCLK):** The clap. Each pulse moves everything along by one.
- **LATCH (RCLK):** "Show!" The 8 outputs change together.
c: byte pattern = B10101010;
c: digitalWrite(LATCH, LOW);
c: shiftOut(DATA, CLOCK, MSBFIRST, pattern);
c: digitalWrite(LATCH, HIGH);   // show all 8 at once
Connect the overflow pin (QH′) to the DATA of a second chip and you have 16 outputs, still with 3 pins.
ex: How many 74HC595 chips and how many Arduino pins for 40 LEDs? | 40 ÷ 8 = 5 chips | The three wires are shared | Answer: 5 chips and 3 pins
## Mind the current
The whole chip may carry about 70 mA. That limits how bright 8 LEDs can be.
ex: 8 red LEDs (2 V) on 5 V, all on at once. The chip total must stay near 64 mA. Resistor? | 64 ÷ 8 = 8 mA each | (5 − 2) ÷ 0.008 = 375 Ω | Answer: 390 Ω for each LED
## Drivers for larger loads
t: Part|What does it do?
t: ULN2003|7 transistors in one chip, up to about 500 mA per output, protection diodes included
t: TPIC6B595|A shift register with strong outputs, about 150 mA each
t: TB6612, L298N|H-bridge for motors, sets direction and speed
t: MAX7219|Drives 64 LEDs or 8 digits, limits the current itself
These outputs mostly pull **down** to ground. So the load goes between plus and the output.
x: Using one resistor for all 8 LEDs. As more LEDs come on, they all get dimmer. Each LED needs its own.
r: DATA, CLOCK, LATCH: 3 pins, 8 outputs.; Chips can be chained.; A logic chip gives signals, a driver gives power.
? What does the LATCH wire of a 74HC595 do? | Clears all outputs | *Shows all 8 bits at the outputs at once | Sends the next bit | :While bits move along inside, the outputs stay still. LATCH updates them together.
? How many outputs do 2 chained 74HC595 give you? | 8 | *16 | 256 | :8 for each chip, still with 3 pins.
? You want to run small 12 V relays from a microcontroller. Which part fits? | A 74HC595 alone | *ULN2003 | A 100 nF capacitor | :It carries hundreds of milliamps and has the protection diodes inside.
