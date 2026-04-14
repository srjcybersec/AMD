export function calculateHealthScore({
  hydration = 0,
  sleepHours = 0,
  activeMinutes = 0,
  mealsLogged = 0,
}) {
  const hydrationScore = Math.min(25, hydration * 3.2);
  const sleepScore = Math.min(25, sleepHours * 3.1);
  const activityScore = Math.min(25, activeMinutes / 3);
  const consistencyScore = Math.min(25, mealsLogged * 6.25);

  return Math.round(
    hydrationScore + sleepScore + activityScore + consistencyScore
  );
}
