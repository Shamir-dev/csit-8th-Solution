import { gis2075 } from "./gis-2075";
import { gisModel } from "./gis-model";
import { gis2078 } from "./gis-2078";
import { gis2079 } from "./gis-2079";
import { gis2080 } from "./gis-2080";
import { gis2081 } from "./gis-2081";
import { gisShort } from "./gis-short";
import { gisLong } from "./gis-long";
const q = (text, answer) => ({ text, answer });
const list = (a) => a.map((t) => (typeof t === "string" ? q(t) : t));
const paper = (year, a, b) => ({
  title: `GIS ${year}`,
  sections: [
    { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: list(a) },
    { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: list(b) },
  ],
});

export const gisPapers = {
"gis/2082": paper("2082", [
...gisLong,
], gisShort),

"gis/2081": gis2081,

"gis/2080": gis2080,

"gis/2079": gis2079,

"gis/model": gisModel,

"gis/2078": gis2078,
"gis/2075": gis2075,
};
