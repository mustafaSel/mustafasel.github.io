# Switch, button, potentiometer | 4
> The simplest ways to talk to a circuit.
- **Switch:** Stays where you leave it. A light switch.
- **Button:** Conducts while you press it. A doorbell.
- **Two-way switch (three-way in the US):** Sends the current down one of two paths. This is how one stair light is controlled from two places.
- **Potentiometer:** An adjustable resistor with three legs. The two ends are fixed, the middle one slides. A volume knob.
@sim merdiven
Click either of the two switches and the lamp changes state.
@sim pot
## Button bounce
You press a button once, but the metal inside shakes for a few milliseconds. A microcontroller may count this as 5 to 10 presses. The fix: wait 20 to 50 ms after the first press, or add a small capacitor.
x: Connecting the middle leg of a potentiometer straight to the supply. When the knob reaches the end you get a short circuit and the pot burns out. Add a small fixed resistor in series.
r: A switch stays, a button springs back.; The middle leg of a potentiometer is the adjustable one.; Buttons bounce, deal with it in software or hardware.
? Which one is used for a doorbell? | Switch | *Button | Potentiometer | :It should ring only while you press.
? What does the middle leg of a potentiometer give? | *The value in between that you set | Always zero | Always the full supply | :With the ends on plus and minus, the middle is an adjustable voltage divider.
? What is button bounce? | The button getting hot from current | The button popping out of its hole | *One press being read as several | :The metal contacts tremble for a few milliseconds.
