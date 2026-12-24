# Reading a button and making decisions | 6
> The eyes and the mind of a program: read, and if it is like this, do that.
c: const int BUTTON = 2;
c: const int LED = 13;
c:
c: void setup() {
c:   pinMode(BUTTON, INPUT_PULLUP);  // pulled up to plus inside
c:   pinMode(LED, OUTPUT);
c: }
c:
c: void loop() {
c:   if (digitalRead(BUTTON) == LOW) {   // is it pressed?
c:     digitalWrite(LED, HIGH);
c:   } else {
c:     digitalWrite(LED, LOW);
c:   }
c: }
One side of the button goes to pin 2, the other to GND.
## Why do we need a pull-up?
An unconnected pin is like an antenna waving in the air, it reads random 0s and 1s. **INPUT_PULLUP** ties it to 5 V through a resistor inside the chip. Not pressed gives 1. Pressed touches GND and gives **0**. The logic is upside down: pressed = LOW.
~ Like a spring that keeps a door gently shut. If you do not push, it stays shut. Push and it opens. Without the spring it would bang about in the wind.
## The delay trap
During delay the chip is asleep and does not see the button. If you want to do two things at once, use **millis()**. Look at the clock and ask: "Have 1000 ms passed since the last change?"
c: unsigned long last = 0;
c: void loop() {
c:   if (millis() - last >= 1000) {
c:     last = millis();
c:     digitalWrite(13, !digitalRead(13));  // flip it
c:   }
c:   // other work can go here
c: }
x: Mixing up **=** and **==**. One equals sign means "put this value in", two mean "are they equal?".
r: Decide with if.; With INPUT_PULLUP pressed = LOW.; To keep time without waiting use millis.
? A button uses INPUT_PULLUP. What do you read when it is pressed? | A random value | HIGH | *LOW | :Pressing connects the pin to GND.
? What does == mean? | *Are they equal? | Store this value | Add the two | :A single = stores a value.
? What happens to a button press during delay? | It is counted twice | It waits in a queue | *It can be missed | :The program is not looking at that moment.
