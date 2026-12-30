import { gis2078 } from "./gis-2078";
import { gis2080 } from "./gis-2080";
import { gis2081 } from "./gis-2081";
import { gisModel } from "./gis-model";
const q = (text, answer) => ({ text, answer });
const a78 = gis2078.sections[0].questions;
const join = (...p) => p.join("\n\n");

const pvm = `A **map projection** is a mathematical method of transforming the curved surface of the earth onto a flat surface. A **map** is the finished flat drawing that shows selected features at a reduced size, using symbols, colours and a scale. The projection is the method, and the map is the product made with it.

The two ideas are linked, because every map of a large area has to be made through some projection, and the choice decides how the map is distorted.

| | Projection | Map |
|---|---|---|
| Nature | Mathematical method | Final drawing or display |
| Purpose | Flatten the globe | Communicate information |
| Contains | Equations, parameters | Symbols, legend, scale, title |
| Example | UTM, Mercator | A ward map of land use |

**Scale factor**
- The scale factor (k) is the ratio of the scale at a point or along a line on the projected map to the nominal (stated) scale of the map: k = local scale / nominal scale.
- k = 1 where the scale is true (the standard lines), k < 1 where distances are shortened, and k > 1 where they are stretched.
- **UTM:** the central meridian has k = 0.9996, and the scale is true on two lines about 180 km each side of it.
- Grid distance = scale factor × ground distance.

**Example:** a ground distance of 10 km on the central meridian of a UTM zone appears as 9.996 km on the grid.

**Use:** scale factors are applied to convert surveyed ground distances to grid distances.`;

const metadata = `**Geospatial metadata** is data about spatial data. It describes the content, source, quality, coordinate system and access conditions of a dataset, so that people can find it, judge whether it is suitable and use it correctly.

Spatial data is costly to produce and easily misused, so a dataset without a description is of little value. Metadata standards, such as ISO 19115 and the FGDC standard, give a common format, and metadata records are stored in a catalogue or clearinghouse.

**Example:** a land-use layer of Kathmandu is described as made from Sentinel-2 images of 2080, in UTM zone 45N, with 85% accuracy, in GeoTIFF format, produced by the municipality.

**Why it is needed**
- Helps users discover data in a catalogue.
- Shows whether the data is fit for the purpose.
- Prevents duplication of effort and cost.
- Keeps the knowledge of the data when the creator leaves.
- Supports data sharing in a Spatial Data Infrastructure.

**Components of metadata**
1. **Identification information:** title, abstract, purpose, keywords, time period, status and the responsible organisation.
2. **Data quality information:** accuracy (positional and attribute), completeness, logical consistency and lineage (sources and processing steps).
3. **Spatial reference information:** datum, ellipsoid, projection and coordinate system.
4. **Spatial data organisation:** vector or raster, feature types, extent and resolution.
5. **Entity and attribute information:** a data dictionary of fields, their meaning, units and values.
6. **Distribution information:** formats, how to obtain the data, cost and use restrictions.
7. **Metadata reference information:** who wrote the metadata, when, and which standard was used.

| Component | Example entry |
|---|---|
| Identification | Land use of Kathmandu 2080 |
| Quality | Accuracy 85%, source Sentinel-2 |
| Spatial reference | WGS 84 / UTM 45N |
| Attributes | LU_CODE: 1 forest, 2 urban |
| Distribution | GeoTIFF, free for study |

**Types:** discovery metadata (to find data), exploration metadata (to judge it) and exploitation metadata (to use it).

**Levels of detail:** a short record (title, date, contact) for quick discovery, and a full record for expert users.

**Creating metadata:** it is filled in with tools in QGIS or ArcGIS when the data is made, and updated whenever the data changes.

**Clearinghouse:** metadata records are published so users can search by place, theme and date, and then request the data.

**If it is missing:** users may combine layers in different projections or trust out-of-date data.

**Conclusion:** metadata is the documentation of spatial data, and it makes data findable, trustworthy and reusable.`;

const distortion = `**Distortion in map projection** is the change in shape, area, distance or direction that occurs when the curved surface of the earth is shown on a flat map. It cannot be avoided, because a sphere cannot be flattened without stretching or tearing, as an orange peel cannot be laid flat without cutting.

Distortion is smallest near the line or point where the projection surface touches the globe, such as the central meridian or the standard parallels, and it grows with the distance from them.

**Types of distortion**
- **Shape (angular) distortion:** angles and shapes of features are changed. A projection that avoids it is conformal.
- **Area distortion:** features appear larger or smaller than in reality. A projection that avoids it is equal-area.
- **Distance (length) distortion:** the scale is not constant, so measured distances are wrong except along certain lines. A projection that avoids it is equidistant.
- **Direction (azimuth) distortion:** bearings between points are wrong. A projection that avoids it is azimuthal.

**Illustration (Tissot's indicatrix):** a circle of equal size placed at many points of the globe becomes an ellipse or a different-sized circle on the map. The change in its size shows area distortion, and the change in its shape shows angular distortion.

| Property kept | Name | Example | What is sacrificed |
|---|---|---|---|
| Shape | Conformal | Mercator, UTM | Area |
| Area | Equal-area | Albers, Mollweide | Shape |
| Distance | Equidistant | Plate carrée | Shape, area |
| Direction | Azimuthal | Polar stereographic | Distance away from the centre |
| Compromise | Neither | Robinson | A little of each |

**Example:** on the Mercator projection, Greenland looks as large as Africa, although Africa is about fourteen times larger. This is area distortion.

**How distortion is controlled**
- Choose the projection to suit the purpose: equal-area for statistics, conformal for navigation.
- Use a secant surface, so that scale is true along two lines.
- Divide the earth into narrow zones, as UTM does with 6° zones.
- Use a local projection for a small area, and always report the projection used.

**Which distortion matters:** for a land record the area must be right, for a flight route the direction, and for a road atlas the shape. The user decides which property to protect and accepts the loss of the others.

**Conclusion:** distortion is the price of flattening the earth, and a good projection keeps the property that matters most for the task.`;

const bufover = `**Buffer**
- A buffer is a zone of a given distance around a point, line or polygon.
- Types: fixed-width, variable-width (by an attribute), multi-ring, one-sided and dissolved buffers.
- A vector buffer is a polygon, and a raster buffer is made from a distance surface.
- Example: a 100 m buffer around rivers to protect riverbanks.

**Overlay**
- Overlay combines two or more layers to create a new layer with the geometry and attributes of all of them.
- Vector overlay: union (all area), intersect (common area), erase (remove the overlap) and identity (keep the input and add attributes).
- By geometry: point in polygon, line in polygon and polygon on polygon. Raster overlay works cell by cell.
- Example: land use overlaid with soil to find crops on clay soil.

**Used together:** buffer the river by 100 m, then overlay the buffer with the house layer to find the houses at risk.

| | Buffer | Overlay |
|---|---|---|
| Input | One layer | Two or more layers |
| Output | Zone around features | Combined layer |
| Question | What is near? | What coincides? |`;

const gpsgis = `**GPS** is a satellite navigation system that gives the position and time of a receiver. **GIS** is a computer system for storing, analysing and mapping spatial data. GPS finds where a thing is, and GIS studies what that location means.

| | GPS | GIS |
|---|---|---|
| Meaning | Satellite positioning system | Spatial information system |
| Purpose | Find location and navigate | Store, analyse, display data |
| Output | Coordinates and tracks | Maps, reports, analysis |
| Components | Satellites, control stations, receivers | Hardware, software, data, people, methods |
| Analysis | None | Overlay, buffer, network |
| Example | Recording a boundary corner | Planning a school site |

**Relation:** GPS is a source of data for GIS. Field points and tracks are imported to a GIS layer for mapping and analysis, and GPS control points help to georeference maps.`;

export const gis2075 = {
  title: "GIS 2075",
  sections: [{ name: "Questions", rule: "Attempt any six questions.", marks: 10, questions: [
q("What is GIS? Explain the use of GIS in newly formed Municipality/Rural municipality under new federal system in Nepal. How do you suggest to use for their planning work.",
  join("A **Geographic Information System (GIS)** is a computer-based system that captures, stores, analyses and displays data linked to locations on the earth. It supports planning because most local government decisions depend on where things are.", a78[1].answer)),
q("What do you understand by Spatial Data Model? Differentiate between Coordinate system and Projection system.",
  join(gis2080.sections[0].questions[0].answer, gisModel.sections[0].questions[1].answer)),
q("What do you understand by earth features? What are the different data models of representing the earth features.", a78[3].answer),
q("What is projection? How is it different from MAP? Explain Scale Factor.", join(pvm, a78[6].answer)),
q("What is geocoding? Explain spatial analysis with example.", a78[4].answer),
q("What is Geo Spatial Metadata? Explain the various components of Metadata.", metadata),
q("What is distortion in projection? What are different types of distortion in projections.", distortion),
q("Write short notes on (any two): a) Precision vs Accuracy b) Buffer and Overlaying c) GPS vs GIS",
  join("**a) Precision vs accuracy**", gis2081.sections[1].questions[1].answer, "**b) Buffer and overlaying**", bufover, "**c) GPS vs GIS**", gpsgis)),
  ]}],
};
