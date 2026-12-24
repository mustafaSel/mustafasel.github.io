# The oscilloscope: seeing electricity | 6
> A multimeter tells you a number. An oscilloscope shows you a film.
The screen draws voltage against time. Left to right is time, bottom to top is voltage.
~ A multimeter is like asking "how was your day?" and getting one word. An oscilloscope is the diary of every minute.
@w dalga
## Three knobs do most of the work
1. **Volts/div:** How many volts one square is worth from bottom to top. The wave gets taller or shorter.
2. **Time/div:** How much time one square is worth from left to right. You see more or fewer waves.
3. **Trigger:** At which voltage the drawing starts. If the picture runs away sideways, this setting is wrong.
ex: The wave is 6 squares from bottom to top. The setting is 2 V/div. | Peak to peak: 6 × 2 = 12 V | Peak: 12 ÷ 2 = 6 V | RMS for a sine: 6 × 0.707 | Answer: 12 V peak to peak, about 4.2 V RMS
ex: One full wave is 4 squares wide. The setting is 5 ms/div. | T = 4 × 5 = 20 ms | f = 1 ÷ 0.020 | Answer: 50 Hz
## First measurement
1. Clip the black alligator clip of the probe to GND of the circuit.
2. Touch the tip to the point you want to see.
3. Press **Auto**. The device finds rough settings for you.
4. Adjust the two div knobs until you see 2 or 3 waves.
## The 1x and 10x switch
The probe has a small switch. In **10x** the signal arrives ten times smaller but the probe disturbs the circuit less. Usually choose 10x and select 10x on the screen too, or your reading is ten times off.
## Bandwidth
A 50 MHz oscilloscope shows a 50 MHz sine about 30% too small. For square waves, aim for a scope at least 5 times faster than your signal.
!: On most oscilloscopes the black clip is connected directly to the protective earth of the wall socket. Never clip it to a live point and never measure mains with an ordinary probe. You get a short circuit through your probe, with sparks and danger to life. Removing the earth of the scope is not a solution, it makes its case live. Mains is measured by trained people with a differential probe.
r: Horizontal is time, vertical is voltage.; If the picture slides, set the trigger.; The black clip is earth, clip it only to GND.
? Setting 1 V/div, the wave is 4 squares from bottom to top. Peak to peak? | 1 V | *4 V | 2.8 V | :4 squares × 1 V.
? One wave is 2 squares wide at 1 ms/div. The frequency? | 2 Hz | 1000 Hz | *500 Hz | :T = 2 ms, f = 1 ÷ 0.002.
? The picture keeps sliding sideways. What do you adjust? | *The trigger | The brightness | The probe's color ring | :Trigger makes every sweep start at the same point of the wave.
