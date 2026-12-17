import z from "zod";

const schema = z.coerce.string();

schema.parse("tuna"); // => "tuna"
schema.parse(42); // => "42"
schema.parse(true); // => "true"
schema.parse(null); // => "null"

const A = z.coerce.number();

const parsed = A.parse(100n);
console.log(parsed);

const now = new Date();
const d = z
  .date()
  .transform((date) => date.toLocaleString("sv-SE"))
  .parse(now);
console.log(d);

type Player = {
  username: string;
  xp: number;
};

const Player = z.toZod<Player>();
console.log(schema);
