# Sensors | 5
> Parts that turn the world into electricity.
t: Sensor|What does it measure?|What does it give?
t: LDR|Light|Resistance
t: NTC|Temperature|Resistance
t: LM35|Temperature|10 mV per degree Celsius
t: Microphone|Sound|A small AC voltage
t: Ultrasonic (HC-SR04)|Distance|Echo time
t: PIR|A warm moving body|Yes / no
t: Hall|Magnet|Voltage or yes / no
t: MPU6050|Movement, tilt|Digital data (I²C)
## How do you read a resistive sensor?
Put it in a voltage divider. Light changes, resistance changes, the voltage in the middle changes.
ex: 5 V, a 10 kΩ resistor on top, an LDR of 40 kΩ at the bottom (dark). The middle voltage? | 40 ÷ (10 + 40) = 0.8 | 5 × 0.8 | Answer: 4 V. In bright light the LDR falls to 1 kΩ and you read about 0.45 V.
@sim gece
Select the LDR and reduce the light. Your automatic night light is ready. No software at all!
## Ultrasonic distance
Like a bat: it sends a sound and waits for the echo. Sound travels about 343 m per second. It goes there and back, so divide by two.
ex: The echo comes back after 2 ms | 343 × 0.002 = 0.686 m | ÷ 2 | Answer: about 34 cm
r: A sensor turns something physical into electricity.; Resistive ones are read with a divider.; Do not connect one before looking at its datasheet.
? More light falls on an LDR. Its resistance: | Stays the same | Goes up | *Goes down | :Light frees electrons, so it conducts better.
? An LM35 gives 0.25 V. The temperature? | 2.5 °C | *25 °C | 250 °C | :10 mV per degree: 0.25 ÷ 0.010.
? What does a PIR detect? | *A warm body that moves | The color of an object | The distance to a wall | :It sees changes in infrared heat, so it ignores someone standing perfectly still.
