# Analog reading and PWM | 5
> The world is not only on or off. analogRead measures, analogWrite dims.
c: void setup() {
c:   Serial.begin(9600);            // talk to the computer
c:   pinMode(9, OUTPUT);
c: }
c: void loop() {
c:   int value = analogRead(A0);    // 0 to 1023
c:   int bright = map(value, 0, 1023, 0, 255);
c:   analogWrite(9, bright);        // 0 to 255 PWM
c:   Serial.println(value);
c:   delay(50);
c: }
The ends of the potentiometer go to 5 V and GND, the middle to A0. Turn it and the LED gets brighter or dimmer.
- **analogRead:** 0 V → 0, 5 V → 1023 (10 bits).
- **analogWrite:** Really PWM. 0 is off, 255 is fully on. On an Uno it works only on pins marked with ~.
- **map:** Converts one range into another.
- **Serial.println:** Writes the value on your computer screen. Your best friend when hunting for bugs.
## A thermometer with an LM35
c: float volt = analogRead(A0) * 5.0 / 1024.0;
c: float degrees = volt * 100.0;     // 10 mV per degree
ex: analogRead gives 51. What is the temperature? | 51 × 5 ÷ 1024 = 0.249 V | 0.249 × 100 | Answer: about 25 °C
x: Forgetting to write 5.0 instead of 5. In whole-number division everything after the decimal point is thrown away.
r: analogRead 0 to 1023, analogWrite 0 to 255.; PWM pins are marked with ~.; See your values with Serial.
? analogRead gives 512 (5 V reference). The voltage is about: | 5 V | *2.5 V | 0.5 V | :512 is half of 1024.
? How does analogWrite(9, 127) light the LED? | *At about half power | At full power | Not at all | :127 is about half of 255.
? What is Serial.println for? | Sending a value to another pin | Saving a value in permanent memory | *Showing a value on the computer screen | :It sends text over the USB cable.
