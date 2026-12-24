# The art of finding faults | 6
> A good repairer does not guess. They divide and measure.
~ When you look for a lost key you rule out the house room by room. In a circuit too, measure in the middle: if the middle is fine, the problem is in the second half. Each measurement halves the work.
## The order
1. **Look and smell:** Burn marks, swollen capacitors, broken solder, loose sockets. Many faults show up here.
2. **Is there supply voltage?** Measure the supply pin of every chip. This is always the first suspect.
3. **Is there a short circuit?** With the power off, check between plus and minus in beep mode.
4. **Follow the signal:** From input to output, dividing in the middle.
5. **Change one thing only.** If you change two at once, you will not know which one fixed it.
6. **Why did it fail?** Replace a part without finding the cause and the new one burns too.
ex: A signal passes through 16 stages and one is broken. How many measurements at most, if you always measure in the middle? | 16 → 8 → 4 → 2 → 1 | Answer: 4 measurements. One by one it could take 15.
## Common cases
t: Symptom|First suspect
t: Does nothing at all|Fuse, adapter, cable
t: Fails when warm|Cold solder joint, tired capacitor
t: Works now and then|Loose contact
t: Hum|Supply capacitor, grounding
t: Resets under load|Weak supply, voltage drop
@task reversed
@task findShort
!: Use a bench supply with a current limit. Working on a board connected to the mains needs training. Pull the plug, then measure to see that the capacitors have discharged.
r: Eyes first, then the supply.; Search by dividing in the middle.; Do not replace anything before you find the cause.
? What do you measure first on a dead circuit? | *The supply voltage | The frequency of the output | The value of every resistor | :Without supply nothing else can work.
? Why measure in the middle? | The ends are always at 0 V | The middle is easier to reach | *Each measurement halves the suspect area | :16 stages need only 4 measurements.
? A device works only now and then. The first suspect? | *A loose contact or bad solder | A resistor of the wrong value | A wrong fuse rating | :A wrong value fails every time. Something loose fails at random.
