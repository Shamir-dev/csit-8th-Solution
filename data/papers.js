import { adbPapers } from "./adb-papers";
import { dssPapers } from "./dss-papers";
import { cloudPapers } from "./cloud-papers";
import { oldPapers } from "./old-papers";
import { gisPapers } from "./gis";

// Later entries override earlier ones with the same key (for example the 2075 sets).
export const papers = {
  ...gisPapers,
  ...oldPapers,
  ...cloudPapers,
  ...adbPapers,
  ...dssPapers,
};
