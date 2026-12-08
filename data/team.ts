import type { WallItem } from "@/types";

// Portrait wall: [file, left, top, width, height] in rem.
// The JPGs in public/wall are placeholders cut from the design reference video, not our people:
// replace them with team photos (same file names) before publishing.
export const wall: WallItem[] = [
  ["t1", 14.4, 7.7, 15.7, 19.3], ["t2", 34.1, 2.9, 18, 22.4], ["t3", 59.4, 0.1, 19, 22.6], ["t4", 85.6, 2.9, 18, 22.6], ["t5", 107.9, 7.7, 15.7, 19.3],
  ["m1", 14.4, 34.5, 15.7, 19.3], ["m2", 34.1, 33.1, 17.1, 22.4], ["m4", 86.8, 33.1, 16.8, 22.4], ["m5", 107.9, 34.5, 15.7, 19.3],
  ["b1", 14.4, 61.7, 15.7, 19.3], ["b2", 34.1, 63.2, 18, 22.4], ["b3", 59.4, 65.9, 19, 23.4], ["b4", 85.6, 63.2, 18, 22.4], ["b5", 107.9, 61.7, 15.7, 19.3],
];
