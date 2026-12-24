# Signals and Fourier | 6
> Every repeating wave is a sum of sines of different speeds.
~ Imagine a machine that sips a fruit juice and says "half apple, some carrot, a touch of ginger". The Fourier transform finds the recipe of a sound in the same way.
@w fourier
Increase the number of harmonics and see how a few sines added together start to look like a square wave.
Square wave = base frequency + 3rd harmonic at one third of the size + 5th harmonic at one fifth + ...
ex: A 50 Hz square wave has a base sine of 12 V peak. Size and frequency of the 3rd and 5th harmonics? | 3rd: 12 ÷ 3 = 4 V at 150 Hz | 5th: 12 ÷ 5 = 2.4 V at 250 Hz | Answer: 4 V at 150 Hz, 2.4 V at 250 Hz
## Time and frequency
There are two photos of the same signal. An **oscilloscope** shows time, a **spectrum analyzer** shows frequency. A worn bearing looks like a mess in time, but in frequency it stands out as a single clear bar.
## What is it good for?
- MP3 and JPEG: throw away frequencies you do not hear or see.
- Speech recognition, noise-canceling headphones
- 4G, 5G, WiFi: spread the data over hundreds of frequencies
- MRI scanners: build the image from frequencies
The **FFT** is the method that does this calculation very fast on a computer.
## The harmonics problem
Adapters and drives do not draw a smooth sine from the mains but a spiky current. The 150 Hz and 250 Hz parts in it heat up neutral cables and transformers.
r: Every repeating signal is a sum of sines.; Sharp corners mean high frequencies.; The FFT takes the photo of the frequencies.
? Which one is found in a 1 kHz square wave? | 2 kHz | *3 kHz | 4 kHz | :A symmetric square wave has only odd multiples.
? Which instrument shows bars of frequency? | Multimeter | *Spectrum analyzer | Ammeter | :An oscilloscope shows the same signal in time.
? How does JPEG make a picture smaller? | *It drops frequencies the eye hardly notices | It cuts off the edges of the picture | It turns the picture black and white | :Fine detail that nobody misses takes up a lot of space.
