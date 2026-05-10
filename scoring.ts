
export function calculateWeeklyIncome({
  rating,
  appeared,
  promo,
  match,
  win,
  titleHolder,
  ppv,
  mainEvent
}: any) {

  let total = 0;

  if (appeared) total += 100;
  if (promo) total += 150;
  if (match) total += 250;
  if (win) total += 300;

  if (ppv) total += 500;

  if (mainEvent) {
    total *= 1.5;
  }

  if (titleHolder) {
    total *= 1.3;
  }

  total *= rating / 100;

  return Math.floor(total);
}
