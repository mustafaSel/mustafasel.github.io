# What is a microcontroller? | 5
> A complete computer inside a chip the size of a fingernail.
Inside are a processor, memory and pins that reach out to the world. You find one in washing machines, remote controls, toys, cars... everywhere.
~ A laptop is a university professor who can do everything but is expensive. A microcontroller is the guard at the door: it knows one job, never sleeps and needs very little.
t: Board|Features|Who is it for?
t: Arduino Uno|5 V, simple, lots of examples|First-time learners
t: ESP32|WiFi, Bluetooth, fast, 3.3 V|Anything connected to the internet
t: Raspberry Pi Pico|Fast, cheap, MicroPython, 3.3 V|People who like Python
t: STM32|Professional, 3.3 V|Engineering work
**Raspberry Pi** (not the Pico) is different: it is a small computer that runs Linux, not a microcontroller.
## The limits of a pin
One pin of an Arduino Uno should give at most **20 mA**. It can drive an LED but **not** a motor. A motor needs a MOSFET or a driver board.
ex: You want to feed a 5 V signal into a 3.3 V ESP32 through a divider. R1 = 1 kΩ, R2 = 2 kΩ. Is it safe? | 5 × 2 ÷ (1 + 2) | Answer: 3.3 V. Yes, just right.
x: Giving a 5 V signal directly to a 3.3 V ESP32. The chip may be damaged. Use a voltage divider or a level shifter.
r: Microcontroller = processor + memory + pins.; A pin gives only enough current for an LED.; Mind the voltage level: 5 V or 3.3 V?
? Can you connect a motor directly to an Arduino pin? | Yes, if the wire is short | Yes, any small motor works | *No, it needs far more current than a pin gives | :The pin would be overloaded and could burn.
? Which board suits a WiFi project? | Classic Arduino Uno (R3) | *ESP32 | A 555 timer | :WiFi and Bluetooth are inside the chip.
? At what voltage do ESP32 pins work? | 12 V | 5 V | *3.3 V | :The board may be fed with 5 V, but the pins are 3.3 V.
