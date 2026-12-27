import type { SignForecast } from "./shared";
import { dragon, goat, horse, snake } from "./dragon-to-goat";
import { dog, monkey, pig, rooster } from "./monkey-to-pig";
import { ox, rabbit, rat, tiger } from "./rat-to-rabbit";

export { signSections } from "./shared";
export type { SignForecast } from "./shared";

/** Per-sign 2027 pages at /chinese-zodiac/2027-forecast/{slug}, in zodiac order. */
export const SIGN_FORECASTS_2027: SignForecast[] = [
  rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog, pig,
];
