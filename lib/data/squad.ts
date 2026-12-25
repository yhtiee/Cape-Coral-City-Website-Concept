/** Sample numbers. On the live site a name goes up only after the player agrees. */
export const squad = [
  { line: "Goalkeepers", numbers: [1, 12] },
  { line: "Defenders", numbers: [2, 3, 4, 5, 15] },
  { line: "Midfielders", numbers: [6, 8, 10, 14, 16] },
  { line: "Forwards", numbers: [7, 9, 11, 17] },
] as const;

/** x runs from our goal to theirs, y from the left touchline to the right, in percent. */
export const positions = [
  { number: 1, name: "Goalkeeper", x: 5, y: 50 },
  { number: 3, name: "Left back", x: 24, y: 12 },
  { number: 4, name: "Center back, left", x: 19, y: 36 },
  { number: 5, name: "Center back, right", x: 19, y: 64 },
  { number: 2, name: "Right back", x: 24, y: 88 },
  { number: 6, name: "Defensive midfield", x: 38, y: 50 },
  { number: 8, name: "Central midfield", x: 52, y: 28 },
  { number: 10, name: "Attacking midfield", x: 57, y: 68 },
  { number: 11, name: "Left wing", x: 76, y: 14 },
  { number: 9, name: "Striker", x: 84, y: 50 },
  { number: 7, name: "Right wing", x: 76, y: 86 },
] as const;

/** Stretches of the canal map that read well inside a number, as x and y in percent. */
export const waters: [number, number][] = [
  [8, 90], [30, 78], [62, 74], [96, 96], [14, 74], [88, 30], [55, 20], [72, 92], [22, 98],
  [40, 60], [99, 60], [5, 74], [66, 40], [34, 96], [80, 78], [48, 88], [92, 12], [18, 86],
];
