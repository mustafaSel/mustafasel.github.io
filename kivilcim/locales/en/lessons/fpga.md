# FPGA: a chip you wire with code | 7
> A microcontroller follows a list of orders. With an FPGA you build the circuit itself.
FPGA stands for field-programmable gate array. Inside are thousands of small logic blocks and flip-flops and a huge number of switches that connect them. Your code decides how they are joined.
~ A microcontroller is one very fast cook who does everything in turn. An FPGA is an empty kitchen: you set up as many cooks as you like and they all work at the same moment.
## The building block: LUT
A **LUT** is a tiny table. It has 4 to 6 inputs and gives the answer from its memory. It can act as any gate you want, because it only looks up the truth table.
ex: How many lines does the table of a 4-input LUT have? | 2⁴ | Answer: 16 bits. Whatever you write there, that is the gate you get.
## The first code in Verilog
This is not a program but a description of a circuit. It blinks an LED:
c: module blink(input clk, output led);
c:   reg [23:0] count = 0;
c:   always @(posedge clk)
c:     count <= count + 1;
c:   assign led = count[23];
c: endmodule
On every rising edge of the clock the counter goes up by one. The LED is connected to its top bit.
ex: The clock is 12 MHz and the counter has 24 bits. How often does the LED blink? | A full count: 2²⁴ = 16,777,216 beats | 16,777,216 ÷ 12,000,000 = 1.4 s | Answer: one blink every 1.4 seconds
## Microcontroller or FPGA?
t: |Microcontroller|FPGA
t: How does it work?|One order after another|Everything at the same time
t: Reaction time|Around a microsecond|Around 10 nanoseconds
t: Price and power|Low|Higher
t: Learning|Easy|Takes patience
t: Example job|Thermostat, robot|Video processing, radio, chip prototypes
## How do you start?
1. Try it in a free simulator first (Icarus Verilog, Verilator).
2. Buy a small board: with an iCE40 or ECP5 chip and open tools.
3. Order of projects: LED, counter, button debounce, UART, picture on a VGA monitor.
x: Thinking like a programmer: "first this line runs, then that one". In hardware all the blocks run at once. Draw the circuit on paper first, then write it.
r: In an FPGA the code becomes a circuit.; A LUT is a small truth table.; Everything runs in parallel, on the same clock.
? What does an FPGA do with your code? | It runs it line by line | *It turns it into connections between logic blocks | It stores it and sends it to a processor | :The result is a real circuit, not a list of orders.
? How many entries does a 4-input LUT hold? | 4 | 8 | *16 | :2⁴, one for each combination of the inputs.
? For which job is an FPGA the better choice? | *Processing several video streams at once | Reading a room thermometer once a minute | Switching a lamp with a button | :Many fast things in parallel are its strength. The others are easy work for a cheap microcontroller.
