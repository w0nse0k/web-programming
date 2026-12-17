import * as z from "zod";

const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

try {
  Player.parse({ username: 42, xp: 100 });
} catch (error) {
  if (error instanceof z.core.$ZodError) {
    console.error(JSON.stringify(error.issues));
  }
}
const result = Player.safeParse({ username: 42, xp: 100 });
console.log(result.error);

console.log(Player.validate({ username: "Jacob", xp: 100 }));
console.log(z.validate(Player, { username: "Jacob", xp: 100 }));

type Player = z.infer<typeof Player>;
