# Logic gates | 6
> A gate is a tiny referee that looks at its inputs and says 0 or 1.
@w kapi
- **AND:** 1 only if both are 1. "You can drive if you have a license **and** the keys."
- **OR:** One is enough. "Pay in cash **or** by card."
- **NOT:** Says the opposite.
- **XOR:** 1 if they differ. Like a stair light with two switches.
- **NAND, NOR:** The opposites of AND and OR.
@sim kapilar
## NAND is the master
With NAND gates alone you can build every other gate, and so a whole computer. This is called a **universal gate**. Try building an OR in the challenges.
@task nandOr
ex: A = 1, B = 0. What is NOT (A AND B)? | A AND B = 0 | The opposite of 0 | Answer: 1. This is exactly what a NAND gate gives.
## What is inside a gate?
Transistors. Put two in series and you get AND behavior (both must open), in parallel and you get OR behavior. In modern chips (CMOS) every gate is made of pairs of MOSFETs working opposite to each other. While waiting they draw almost no current.
x: Leaving an unused input unconnected. A floating input becomes a random 0 or 1. Tie it to plus or ground through 10 kΩ.
r: AND all, OR any, XOR different.; Everything can be made from NAND.; Never leave an input floating.
? AND gate with 1 and 0. The output? | *0 | 1 | Undefined | :AND wants all of its inputs to be 1.
? XOR gate with 1 and 1. The output? | 2 | 1 | *0 | :They are the same, no difference.
? Which gate can build all the others by itself? | AND | OR | *NAND | :NAND can make NOT, AND and OR. NOR can do it alone too.
