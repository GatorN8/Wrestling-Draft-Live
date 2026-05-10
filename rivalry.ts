
export function resolveRivalry({
  playerAScore,
  playerBScore,
  stake
}: any) {

  if (playerAScore > playerBScore) {
    return {
      winner: "A",
      payout: stake * 2
    };
  }

  if (playerBScore > playerAScore) {
    return {
      winner: "B",
      payout: stake * 2
    };
  }

  return {
    winner: "DRAW",
    payout: 0
  };
}
