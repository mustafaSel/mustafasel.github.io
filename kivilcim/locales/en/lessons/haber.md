# Communication: UART, I²C, SPI | 6
> Chips talk too. There are three common languages.
t: |UART|I²C|SPI
t: Wires|2 (TX, RX)|2 (SDA, SCL)|4 (MOSI, MISO, SCK, CS)
t: How many devices?|2|Over 100|One CS wire for each device
t: Speed|Slow|Medium|Very fast
t: Example|GPS, Bluetooth|Display, sensor|SD card, color display
~ **UART** is two people on the phone. **I²C** is a classroom: the teacher calls a name and only that pupil answers. **SPI** is the teacher walking up, tapping a pupil on the shoulder and talking fast.
## When you connect them
- UART is crossed: TX of one goes to RX of the other.
- In UART both sides must use the same speed (baud): 9600, 115200...
- I²C lines need 4.7 kΩ pull-ups to plus (most modules already have them).
- **Always join the grounds (GND).** This is the most forgotten step.
ex: UART at 9600 baud sends 10 bits for each character. How many characters per second? | 9600 ÷ 10 | Answer: 960 characters per second
## For longer distances
RS-485 (factories, 1 km), CAN (cars), Ethernet, WiFi, Bluetooth, LoRa (kilometers, little data).
r: UART is for two, I²C has addresses, SPI is fast.; TX goes to RX.; Without a common GND there is no conversation.
? How are I²C devices told apart? | *By their address | By the order on the cable | By their supply voltage | :The master calls an address and only that device answers.
? In UART, where does TX connect? | TX | *RX | GND | :One talks, the other listens.
? Two boards cannot talk. What do you check first? | Whether they are the same brand | The color of the wires | *Common GND and equal speeds | :These two cause most of the trouble.
