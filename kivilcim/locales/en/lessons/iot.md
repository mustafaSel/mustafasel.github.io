# Power, sleep and the internet | 5
> The secret of a device that runs for months on a battery: it sleeps most of the time.
~ A bear sleeps through the winter and needs little food. An ESP32 draws 100 to 250 mA while using WiFi and about 0.01 mA in deep sleep.
ex: A 2000 mAh battery. The device wakes for 3 seconds every 10 minutes and draws 100 mA, otherwise 0.01 mA | Share of time awake: 3 ÷ 600 = 0.005 | Average: 100 × 0.005 + 0.01 ≈ 0.51 mA | 2000 ÷ 0.51 ≈ 3900 hours | Answer: about 5 months. Without sleep only 20 hours!
On ready-made boards the regulator, the USB chip and the power LED keep drawing current even in sleep. Measure your own board.
@tool pil
## Devices on the internet (IoT)
Sensor → microcontroller → WiFi → server → phone. The most common language is **MQTT**: the device writes to the topic "livingroom/temperature" and the phone subscribes to it.
## Security
- Always change the default password.
- Never share code online that contains your WiFi password.
- If you build something that switches a heater remotely, add a second, independent temperature cut-off. Software can freeze.
r: Sleep extends battery life.; Work out the average current, then divide the capacity by it.; A device on the internet needs security.
? What extends battery life the most? | *Sleep mode | A shorter cable to the battery | A slower WiFi connection | :Asleep it draws thousands of times less.
? What is MQTT? | A kind of WiFi antenna | A type of rechargeable battery | *A light messaging language | :Devices publish to topics, others subscribe to them.
? Why does a remote heater need extra protection? | *Frozen software must not start a fire | Heaters warm up faster that way | WiFi signals weaken near heat | :A separate thermostat or thermal fuse works even if the program does not.
