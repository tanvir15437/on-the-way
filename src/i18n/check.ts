// Build-time guard: bn.json and en.json must have exactly the same keys.
// If a text is added to one language only, TypeScript (and `npm run build`) fails here.
import type bn from "./dictionaries/bn.json"
import type en from "./dictionaries/en.json"

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
const sameShape: Same<typeof bn, typeof en> = true
export default sameShape
