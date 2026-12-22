import { COVERS, type Cover } from "./covers";

export interface Collection {
  name: string;
  note: string;
  covers: Cover[];
}

function byKind(kind: Cover["kind"], offset = 0, limit = 6): Cover[] {
  return COVERS.filter((cover) => cover.kind === kind).slice(offset, offset + limit);
}

export const PLAYLISTS: Collection[] = [
  { name: "Phonk Drive", note: "Tail lights and bass", covers: byKind("phonk", 0) },
  { name: "Desi Heat", note: "Hindi hooks, big rooms", covers: byKind("indian", 0) },
  { name: "Latin Nights", note: "Perreo until sunrise", covers: byKind("spanish", 0) },
  { name: "English Gold", note: "The ones everyone knows", covers: byKind("english", 0) },
  { name: "Night Shift", note: "Slow drift, low light", covers: byKind("phonk", 2) },
  { name: "Desi Classics", note: "Old hooks, new speakers", covers: byKind("indian", 2) },
  { name: "Fiesta", note: "Windows down, volume up", covers: byKind("spanish", 2) },
  { name: "Slow Burn", note: "For the long way home", covers: byKind("english", 4) },
];

export const MIX: Collection = {
  name: "Koe Mix 01",
  note: "Built from your last 60 plays",
  covers: [COVERS[3], COVERS[13], COVERS[23], COVERS[7]],
};
