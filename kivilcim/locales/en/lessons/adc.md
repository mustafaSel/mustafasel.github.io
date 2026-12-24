# ADC and DAC | 6
> The real world is a slope, the digital world is a staircase. An ADC turns the slope into stairs.
@w adc
An **ADC** turns voltage into a number, a **DAC** turns a number into voltage. They have two settings:
- **Resolution (bits):** The number of steps. 10 bits = 1024 steps.
- **Sampling rate:** How many measurements per second.
f: One step = Vref ÷ 2ⁿ | 5 V, 10 bits: 4.9 mV
f: Voltage = reading × Vref ÷ 2ⁿ | Going back from the number
ex: A 5 V, 10-bit ADC reads 614 | 614 × 5 ÷ 1024 | Answer: about 3 V
ex: One step of a 3.3 V, 12-bit ADC? | 2¹² = 4096 | 3.3 ÷ 4096 | Answer: about 0.8 mV
## The Nyquist rule
To capture a wave correctly you must measure **more than twice as fast** as its highest frequency. People hear up to 20 kHz, and that is why a music CD is recorded at 44,100 Hz.
~ In films a wheel sometimes seems to turn backwards. That is slow sampling. It is called **aliasing**. Lower the sampling rate above and see the false wave.
The cure: put a low-pass filter before the ADC.
r: More bits, finer steps.; Sampling > 2 × highest frequency.; Slow sampling creates a false wave.
? How many steps does an 8-bit ADC have? | 8 | *256 | 1024 | :2⁸ = 256. Every bit doubles the number of steps.
? How fast must you sample a 5 kHz signal? | 5 kHz | *Above 10 kHz | 1 kHz | :More than two samples per wave. In practice take 5 to 10 times.
? How do you prevent aliasing? | *A low-pass filter before the ADC | A higher supply voltage for the ADC | More bits of resolution | :It removes the frequencies that are too fast before they are sampled.
