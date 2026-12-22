import { COVERS, type Cover } from "./covers";

export interface Playlist {
  id: string;
  name: string;
  note: string;
  covers: Cover[];
}

export interface Mix {
  name: string;
  note: string;
  covers: Cover[];
}

function byKind(kind: Cover["kind"], offset = 0, limit = 6): Cover[] {
  const pool = COVERS.filter((cover) => cover.kind === kind);
  return pool.slice(offset, offset + limit);
}

export const PLAYLISTS: Playlist[] = [
  { id: "phonk-drive", name: "Phonk Drive", note: "Tail lights and bass", covers: byKind("phonk", 0) },
  { id: "desi-heat", name: "Desi Heat", note: "Hindi hooks, big rooms", covers: byKind("indian", 0) },
  { id: "latin-nights", name: "Latin Nights", note: "Perreo until sunrise", covers: byKind("spanish", 0) },
  { id: "english-gold", name: "English Gold", note: "The ones everyone knows", covers: byKind("english", 0) },
  { id: "night-shift", name: "Night Shift", note: "Slow drift, low light", covers: byKind("phonk", 2) },
  { id: "desi-classics", name: "Desi Classics", note: "Old hooks, new speakers", covers: byKind("indian", 2) },
  { id: "fiesta", name: "Fiesta", note: "Windows down, volume up", covers: byKind("spanish", 2) },
  { id: "slow-burn", name: "Slow Burn", note: "For the long way home", covers: byKind("english", 4) },
];

export const MIX: Mix = {
  name: "Koe Mix 01",
  note: "Built from your last 60 plays",
  covers: [COVERS[3], COVERS[13], COVERS[23], COVERS[7]],
};
