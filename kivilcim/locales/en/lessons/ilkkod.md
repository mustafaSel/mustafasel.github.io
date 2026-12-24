# First program: blink an LED | 6
> Every Arduino program has two parts: things to do once and things to do forever.
c: void setup() {
c:   pinMode(13, OUTPUT);      // pin 13 is an output
c: }
c:
c: void loop() {
c:   digitalWrite(13, HIGH);   // on
c:   delay(1000);              // wait 1000 ms = 1 second
c:   digitalWrite(13, LOW);    // off
c:   delay(1000);
c: }
~ **setup** is what you do once in the morning: get dressed, brush your teeth. **loop** is the job you repeat all day.
## Line by line
- **pinMode:** Will the pin talk (OUTPUT) or listen (INPUT)?
- **digitalWrite:** On an Uno HIGH = 5 V, LOW = 0 V.
- **delay:** Wait. The unit is milliseconds.
- Every command ends with **;**. Forget it and the program will not compile.
- Anything after // is a note, the chip does not read it.
## Uploading
1. Install the Arduino IDE from arduino.cc.
2. Connect the board by USB.
3. Choose your board and port in the Tools menu.
4. Paste the code and press the arrow button (Upload).
To use your own LED: pin 13 → 220 Ω → long leg of the LED, short leg → GND.
r: setup once, loop forever.; delay(1000) = 1 second.; On an Uno HIGH is 5 V, LOW is 0 V.
? How long does loop run? | Once | *It repeats without end | 13 times | :It goes back to the top each time, until the power is cut.
? What delay makes it blink twice per second? | *250 | 1000 | 2 | :On 250 + off 250 = 500 ms, so 2 cycles per second.
? What does pinMode(8, INPUT) do? | *It makes pin 8 listen | It switches pin 8 on | It waits 8 ms | :INPUT means the pin reads a voltage from outside.
