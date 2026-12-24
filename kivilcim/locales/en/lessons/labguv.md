# A safe workbench and static electricity | 6
> A good workbench protects two things: you and your parts.
## Protecting yourself
- Work with a low-voltage supply: battery, USB or an adapter of 24 V or less.
- Take off rings and metal bracelets. Across a car battery, a ring can glow red in a second.
- Wear safety glasses when you cut legs or solder. Cut pieces fly.
- Switch off before you change the circuit. Check, then switch on again.
- Keep drinks off the bench and hair tied back.
- Know where the main switch is. Keep a CO2 or dry powder extinguisher nearby. Never pour water on electrical equipment.
## A supply with a current limit
A bench supply lets you set the highest current. If you make a mistake, it holds back and the part survives.
~ It is like the training wheels on a bicycle. You may tip over, but you do not hit the ground.
ex: Your circuit should draw about 50 mA. Where do you set the limit for the first test? | Leave a little room above normal | 50 mA × 2 | Answer: about 100 mA. If it hits the limit, something is wrong.
## Static electricity (ESD)
Walk across a carpet and your body can charge up to thousands of volts. Touch a door handle and you feel a spark. You feel it only above roughly 3000 V. A sensitive chip can be damaged by 100 V, so you can kill it without noticing anything.
- Touch bare grounded metal before you pick up a chip.
- Use an ESD wrist strap and mat for sensitive work.
- Keep chips in their silver or black bags or on conductive foam.
- Hold boards by the edges.
!: Use only a real ESD wrist strap. It has a 1 MΩ resistor inside that limits the current if you touch a live wire. Never tie yourself to ground with a plain wire, and never wear a strap while working on mains or high voltage.
r: Low voltage, glasses, no rings.; Start the first test with a current limit.; Discharge yourself before touching a chip.
? What should you do before changing a wire in your circuit? | *Switch the power off | Turn the current limit up | Press the parts in more firmly | :With no power you can neither short anything nor damage a part.
? Why can static kill a chip without you noticing? | Static only exists inside chips | *Chips are damaged below the level you can feel | The damage always makes a loud bang | :You feel about 3000 V. Some chips are damaged by about 100 V.
? What is the 1 MΩ resistor in an ESD wrist strap for? | It stores the static charge | It makes the strap warm | *It limits current if you touch something live | :Static still drains away slowly, but a dangerous current cannot flow.
