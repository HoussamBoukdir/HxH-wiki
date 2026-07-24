import type { NenCategory } from "@/types";

export const nenCategories: NenCategory[] = [
  {
    type: "Enhancer",
    title: "Enhancer",
    description:
      "Enhancers strengthen the natural properties of themselves or an object, favoring straightforward, powerful abilities over complex constructs. They tend to be simple, honest, and stubborn.",
    traits: ["Simple, direct personalities", "Highest raw physical output", "Least suited to complex Nen constructs"],
    color: "nen-enhancer",
  },
  {
    type: "Transmuter",
    title: "Transmuter",
    description:
      "Transmuters alter the properties of their aura, giving it new characteristics such as electricity or elasticity. They are typically capricious and adaptable personalities.",
    traits: ["Aura takes on new properties", "Second-most physically capable category", "Fickle, changeable personalities"],
    color: "nen-transmuter",
  },
  {
    type: "Conjurer",
    title: "Conjurer",
    description:
      "Conjurers materialize objects or entities out of aura, from simple weapons to complex constructs with independent rules. They tend to be meticulous and honest.",
    traits: ["Materializes tangible constructs", "Requires precise self-restriction for power", "Meticulous, rule-bound personalities"],
    color: "nen-conjurer",
  },
  {
    type: "Manipulator",
    title: "Manipulator",
    description:
      "Manipulators control people, animals, or objects according to a set of conditions established when the ability is created. They tend to be calm, calculating personalities.",
    traits: ["Controls targets under set conditions", "Requires precise rule-setting", "Calm, calculating personalities"],
    color: "nen-manipulator",
  },
  {
    type: "Emitter",
    title: "Emitter",
    description:
      "Emitters project their aura away from their body as a projectile or standalone force. They tend to be passionate, emotionally driven personalities.",
    traits: ["Aura released away from the body", "Favors ranged offense", "Passionate, emotionally driven personalities"],
    color: "nen-emitter",
  },
  {
    type: "Specialist",
    title: "Specialist",
    description:
      "Specialists possess abilities that don't fit cleanly into the other five categories, generally considered the rarest and most unpredictable type, often correlated with unconventional personalities.",
    traits: ["Doesn't fit the other five categories", "Rarest Nen type", "Highly unpredictable ability design"],
    color: "nen-specialist",
  },
];
