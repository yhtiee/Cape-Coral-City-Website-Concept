/**
 * Bearing is degrees clockwise from north, and miles are in a straight line,
 * both measured from Cape Coral. Work them out once per ground.
 */
export type Ground = {
  name: string;
  town: string;
  bearing: number | null;
  miles: number;
  direction: string;
  /** Which side of its dot the chart label sits on. */
  label?: "left" | "right";
};

export const grounds = {
  festival: { name: "Festival Park", town: "Cape Coral", bearing: null, miles: 0, direction: "Home, in the Cape" },
  smith: { name: "Babcock Ranch", town: "Babcock Ranch", bearing: 70, miles: 17, direction: "East-northeast, 17 miles", label: "right" },
  cooler: { name: "Oscar Cooler Complex, Lutz", town: "Tampa", bearing: 344, miles: 105, direction: "North-northwest, 105 miles", label: "left" },
  handley: { name: "JC Handley Complex, Brandon", town: "Brandon", bearing: 348, miles: 85, direction: "North-northwest, 85 miles", label: "right" },
  bryant: { name: "Bryant Stadium, Lakeland", town: "Lakeland", bearing: 1, miles: 95, direction: "North, 95 miles", label: "right" },
  oda: { name: "ODA, Lakewood Ranch", town: "Sarasota", bearing: 332, miles: 55, direction: "North-northwest, 55 miles", label: "left" },
  belcher: { name: "Belcher Complex, Largo", town: "Largo", bearing: 331, miles: 95, direction: "North-northwest, 95 miles", label: "left" },
} satisfies Record<string, Ground>;

/** Opens the ground in the visitor's map app. */
export const mapLink = (ground: Ground) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ground.name.includes(ground.town) ? ground.name : `${ground.name}, ${ground.town}`}, Florida`)}`;

export type GroundId = keyof typeof grounds;
