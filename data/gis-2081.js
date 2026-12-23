import { gisShort } from "./gis-short";
const q = (text, answer) => ({ text, answer });

export const gis2081 = {
  title: "GIS 2081",
  sections: [
    { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: [
q("Explain the functions of a GIS. Differentiate between raster and vector data models with illustrations. (3+7)",
`A Geographic Information System (GIS) is a computer-based system that captures, stores, analyses and displays data linked to locations on the earth. Its usefulness comes from the functions it performs on that data.

**Functions of GIS (3 marks)**
- **Data capture:** digitizing, scanning, GNSS and remote sensing.
- **Storage and management:** spatial and attribute data kept in a geodatabase.
- **Manipulation:** editing, reprojection, clipping and format conversion.
- **Query:** by attribute (population above 10,000) or by location (within 500 m of a river).
- **Analysis:** overlay, buffer, network and surface analysis.
- **Visualization:** maps, charts and reports for decision makers.

**Raster and vector data models (7 marks)**

Real-world features must be simplified before a computer can store them. GIS therefore uses two models: raster, which divides space into cells, and vector, which records exact coordinates.

**Raster model**
- The area is a grid of equal cells (pixels), and each cell holds one value.
- Suits continuous data such as elevation, temperature and satellite images.
- Cell size decides the resolution.

**Vector model**
- Features are stored as points, lines and polygons using x, y coordinates, with a linked attribute table.
- Suits discrete features such as wells, roads and ward boundaries.

| | Raster | Vector |
|---|---|---|
| Structure | Grid of cells | Points, lines, polygons |
| Best for | Continuous surfaces | Discrete features |
| Boundaries | Jagged, depend on cell size | Sharp and precise |
| File size | Large at fine resolution | Usually smaller |
| Analysis | Fast overlay and map algebra | Network and topology analysis |
| Example | DEM, Landsat image | Road map, ward map |

**Illustration:** the same river, school and ward are drawn as filled cells on a grid in raster, and as a line, a point and a polygon in vector (see the diagram above).

**Advantages and limitations**
- Raster is simple and good for analysis of surfaces, but files grow large and edges look blocky.
- Vector is compact and accurate for boundaries, but overlay and surface analysis are more complex.

**When to choose which**
- Choose raster for terrain, rainfall, image classification and any surface that changes smoothly.
- Choose vector for property boundaries, road networks and facilities that need exact edges and attributes.
- Convert between them when needed: rasterization turns vector into cells, and vectorization turns cells into features.

Example: a DEM showing elevation is raster, while the ward layer used to count population per ward is vector.

Conclusion: the two models complement each other, and most projects use both.`),

q("What is overlay operation? List application of overlay operation. How point in polygon, line in polygon and polygon on polygon are different from each other. (2+2+6)",
`Overlay stacks two or more layers of the same area and creates a **new layer** that combines their geometry and attributes. It answers the question "what coincides with what?".

**Process**
1. Bring all layers to the same coordinate system.
2. Find where features intersect.
3. Create new features at the intersections.
4. Merge the attributes of all inputs into the output.

Example: Land use + Soil gives a layer showing the land use on each soil type.

**Applications (2 marks)**
- **Site suitability:** combine slope, road distance and land use to choose a school site.
- **Flood risk:** overlay flood zones on settlements to find houses at risk.
- **Land-use change:** overlay 2070 and 2080 maps to find what changed.
- **Planning:** assign census data or tax records to wards.
- **Environment:** check which forest area a proposed road crosses.

**Types of vector overlay (6 marks)**

The type depends on the geometry of the layers being combined.

**a) Point in polygon**
- Each point is tested to find the polygon that contains it, and the polygon's attributes are copied to the point.
- Output: points with polygon attributes, or counts of points per polygon.
- Example: Schools (points) + Wards (polygons) gives each school its ward name.

**b) Line in polygon**
- Lines are **cut at polygon boundaries**, and each piece takes the attributes of the polygon it lies in.
- Output: lines, but more of them than before.
- Example: a road crossing two wards becomes 3 km in Ward 1 and 2 km in Ward 2, so road length per ward can be totalled.

**c) Polygon on polygon**
- Two polygon layers are overlaid, and their crossing boundaries form **new polygons** carrying attributes from both.
- Operators: Union (all area), Intersect (common area only), Identity and Erase.
- Example: Farmland ∩ Flood zone gives flooded farmland, whose area can be calculated.
- Problem: tiny sliver polygons can appear when boundaries almost match.

| | Point in polygon | Line in polygon | Polygon on polygon |
|---|---|---|---|
| Inputs | Points + polygons | Lines + polygons | Polygons + polygons |
| Output | Points | Split lines | New polygons |
| Question answered | Which ward is each school in? | How much road is in each ward? | How much farmland is flooded? |
| Measure | Count | Length | Area |

Conclusion: overlay merges many layers into one, so planners can study location, length and area together.`),

q("How GPS is different from Remote Sensing? Explain how GPS works with illustrations. Mention the different errors in GPS. (2+6+2)",
`GPS (Global Positioning System) is a satellite navigation system that gives the position of a receiver. Remote sensing (RS) is the collection of information about the earth's surface from a distance, mostly as images. Both use satellites, but they answer different questions.

**Difference (2 marks)**

| | GPS | Remote sensing |
|---|---|---|
| Purpose | Find position and time | Record surface features |
| Output | Coordinates, tracks | Images (raster) |
| Sensor | Receiver listens to signals | Sensor records reflected or emitted energy |
| Example | Surveying a boundary | Mapping land cover |

**How GPS works (6 marks)**

GPS was developed by the US Department of Defense and has three segments.
- **Space segment:** about 24 or more satellites in orbit at roughly 20,200 km.
- **Control segment:** ground stations that track the satellites and correct their orbits and clocks.
- **User segment:** receivers such as phones and survey instruments.

**Working (trilateration)**
1. Each satellite sends a signal carrying its position and the time it was sent.
2. The receiver notes the arrival time and finds the travel time.
3. Distance = travel time × speed of light.
4. Each distance places the receiver on a sphere around that satellite.
5. Three satellites fix latitude and longitude; a **fourth** corrects the receiver clock and gives height.

**Illustration:** see the GPS diagram above, where the receiver lies at the meeting point of distances from four satellites.

Example: a surveyor places a receiver on a plot corner to record its coordinates, then imports them into GIS.

**Errors in GPS (2 marks)**
- **Satellite errors:** orbit and clock errors.
- **Atmospheric delay:** the ionosphere and troposphere slow the signal.
- **Multipath:** signals bounce off buildings, hills or water.
- **Poor satellite geometry:** high dilution of precision (DOP).
- **Receiver errors:** clock and noise.
- **Selective availability** (intentional degradation, now switched off).

Differential GPS (DGPS) and RTK reduce many of these errors.

**How errors are reduced**
- A base station at a known point calculates the error and sends corrections to the roving receiver (DGPS).
- RTK uses the signal's carrier phase and reaches centimetre accuracy.
- Using more satellites (GNSS) and planning observations when DOP is low also improves results.

**Uses of GPS in GIS**
- Collecting field points, tracks and boundaries.
- Providing control points to georeference maps and images.
- Navigation, vehicle tracking and emergency response.

Conclusion: GPS gives accurate positions on the ground, remote sensing gives wide coverage, and GIS combines both.`),
    ]},
    { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: [
q("What are the differences between spatial and attribute data? How can spatial data join with attribute data? Explain. (3+2)",
`Every feature in a GIS has two kinds of information: where it is, and what it is. These are stored as spatial data and attribute data, and linked so both can be used together.

**Differences (3 marks)**

| | Spatial data | Attribute data |
|---|---|---|
| Describes | Location, shape, size | Characteristics, quantities |
| Stored as | Coordinates (vector) or cells (raster) | Rows and columns in tables |
| Example | A ward boundary | Ward name, population |
| Question answered | Where? | What? How much? |
| Analysis | Overlay, buffer | Statistics, queries |

**Joining spatial data with attribute data (2 marks)**

The link is made through a **common field**, called a key, that exists in both the spatial layer's table and the external table.

**Steps**
1. Open the layer's attribute table (for example, wards with a field WARD_ID).
2. Prepare a table with the same key (a CSV of ward population with WARD_ID).
3. Check that the key has the same name, data type and values in both.
4. Run **Join** on that field. The table is added to the layer.
5. Map or query the new field.

Example: the ward layer is joined with a census table on WARD_ID, so a choropleth map of population density can be drawn.

Joins are usually one-to-one or many-to-one; unmatched records stay empty.`),

q("Differentiate between the accuracy and precision of data. Use diagrams to illustrate your answer. (5)",
`Accuracy and precision both describe data quality, but they measure different things. Accuracy is about closeness to the truth; precision is about how consistent or detailed the values are.

**Definitions**
- **Accuracy:** how close a measured value is to the true value.
- **Precision:** how close repeated measurements are to each other, or the level of detail recorded (for example 12.3456 against 12).

| | Accuracy | Precision |
|---|---|---|
| Meaning | Closeness to true value | Closeness among repeated values |
| Depends on | Systematic error (bias) | Random error (spread) |
| Shown by | Error against a reference | Standard deviation |
| Improved by | Calibration, better method | Better instrument, more decimals |
| Can exist without the other? | Yes | Yes |

**Diagram (target example)**
- **Accurate and precise:** all shots close together at the centre.
- **Precise but not accurate:** shots close together but away from the centre (a biased instrument).
- **Accurate but not precise:** shots scattered around the centre.
- **Neither:** scattered and away from the centre.

**GIS example:** a GPS receiver gives five readings of a survey pillar that are all within 0.1 m of each other, but 5 m from the real position. It is precise but not accurate. A map digitized with many decimal places is precise, yet it is still inaccurate if the original map was wrongly drawn.

**Note:** high precision does not guarantee accuracy, so both should be reported in the metadata.`),

q("Differentiate between local and focal operations in raster data with suitable examples. (5)",
`Raster analysis operations are grouped by how many cells are used to compute each output cell. Local and focal operations are the two most common, and the difference lies in the cells they look at.

**Local operation**
- The output value depends **only on the same cell** in one or more input layers.
- Also called a cell-by-cell operation.
- Types: reclassification, arithmetic, relational, Boolean and weighted overlay.
- Example: Suitability = Slope class + Soil class. If a cell has slope class 3 and soil class 2, the output cell is 5.

**Focal (neighbourhood) operation**
- The output value depends on the cell **and its neighbours** in a window.
- Windows: rectangle (3 × 3), circle, annulus, wedge.
- Statistics: mean, sum, minimum, maximum, majority, range.
- Example, 3 × 3 mean filter: window values 2, 4, 6, 3, 5, 7, 4, 6, 8 give 45 / 9 = 5 for the centre cell.

| | Local | Focal |
|---|---|---|
| Cells used | Same cell only | Cell + neighbours |
| Input layers | One or more | Usually one |
| Result of one cell affected by | Its own value | Surrounding values |
| Typical uses | Reclassify, overlay, change detection | Smoothing, slope, density |
| Edge problem | None | Edge cells have fewer neighbours |

**Remember:** local works in the vertical direction through the layers at one location, while focal works in the horizontal direction around a location.`),

q("Mention different types of map projection methods. Explain UTM projection system. (3+2)",
`A map projection converts the curved earth to a flat map. Projections are grouped by the surface used and by the property they preserve.

**Types of projection (3 marks)**

By projection surface
- **Cylindrical:** a cylinder wraps the globe (Mercator, Transverse Mercator).
- **Conic:** a cone sits on the globe (Albers, Lambert conformal conic).
- **Planar (azimuthal):** a flat plane touches the globe (polar stereographic).

By property preserved
- **Conformal:** preserves shape and angles (Mercator).
- **Equal-area:** preserves area (Albers, Mollweide).
- **Equidistant:** preserves distance from one or more points.

**UTM (Universal Transverse Mercator) system (2 marks)**

UTM divides the earth between 80°S and 84°N into **60 zones, each 6° wide**, and projects each zone using a transverse cylinder (Transverse Mercator).

**Features**
- Zones are numbered 1 to 60 eastward from 180° longitude.
- Each zone has a central meridian with a scale factor of 0.9996.
- A false easting of 500,000 m avoids negative values.
- Coordinates are in metres, so distances are easy to measure.
- Distortion is small inside a zone, which suits large-scale maps.

**Example:** Nepal lies between 80° and 88° E, so it is covered by UTM zones 44N and 45N. Nepal also uses a Modified UTM system for national mapping.

Limitation: features that span two zones need extra care.`),

q("Differentiate between spaghetti and topological vector data models with illustrations. (5)",
`Vector data can be stored with or without the relationships between features. The spaghetti model stores only geometry, while the topological model also stores spatial relationships.

**Spaghetti model**
- Each feature is stored as an independent string of x, y coordinates, like a strand of spaghetti.
- Shared boundaries are stored twice, once for each neighbouring polygon.
- No information about neighbours or connections is held.
- Simple and fast to draw, as in a shapefile.

**Topological model**
- Stores features as nodes, arcs and polygons with explicit relationships.
- **Connectivity:** which arcs meet at a node.
- **Adjacency:** which polygons share a boundary.
- **Containment:** which polygon lies inside another.
- Each shared boundary is stored once.

| | Spaghetti | Topological |
|---|---|---|
| Relationships | Not stored | Stored |
| Shared boundaries | Duplicated | Stored once |
| Errors (gaps, overlaps) | Not detected | Detected and fixed |
| Analysis | Limited, slow | Fast network and neighbour analysis |
| File size | Larger, due to duplication | Smaller |
| Example | Shapefile | Coverage, geodatabase topology |

**Illustration:** two neighbouring parcels. In spaghetti each parcel keeps its own copy of the shared border. In topology one arc is stored and both parcels point to it.

**Use:** topological models suit cadastre and utility networks, where gaps and overlaps must be avoided.`),

gisShort[2],

q("Differentiate between active and passive sensor with examples. (5)",
`Remote sensing sensors detect energy from the earth's surface. They are divided into passive and active sensors by the source of that energy.

**Passive sensor**
- Records energy that is naturally available, mainly sunlight reflected by the surface or heat emitted by it.
- Works mostly in daylight (for reflected light) and is affected by clouds.
- Examples: Landsat, Sentinel-2, MODIS, aerial cameras.

**Active sensor**
- Produces its own energy, sends it to the surface and records the returned signal (backscatter).
- Works day and night and can see through cloud (microwave).
- Examples: radar (Sentinel-1, RADARSAT), LiDAR, sonar.

| | Passive | Active |
|---|---|---|
| Energy source | Sun or earth | Sensor itself |
| Time of use | Daylight (mainly) | Day and night |
| Cloud effect | Blocked | Radar penetrates |
| Power need | Low | High |
| Output | Multispectral images | Radar images, elevation points |
| Uses | Land cover, vegetation | Terrain, floods, forest height |

**Illustration:** see the remote sensing diagram above. The passive sensor only listens to sunlight reflected from the ground, while the active sensor sends a pulse and records its echo.

**Example:** a Sentinel-2 image maps crops in a clear season, while Sentinel-1 radar maps floods during a cloudy monsoon.`),

q("Define the web based GIS. Explain the benefits of web based GIS. (3+2)",
`Web based GIS is a GIS in which spatial data, maps and analysis tools are delivered over the internet or an intranet, so that users work through a web browser or mobile app instead of a desktop package.

**Definition and background (3 marks)**
- It follows the client-server model.
- **Client:** the browser shows the map and sends requests such as zoom and query.
- **Web server and map server:** process the request (GeoServer, ArcGIS Server).
- **Spatial database:** stores layers (PostGIS).
- The reply comes back as map images (WMS), features (WFS) or tiles.
- Flow: Client → Web server → Map server → Database → Client.

Examples: Google Maps, OpenStreetMap, online municipal property maps.

**Benefits (2 marks)**
- **Wide access:** anyone with internet can use it, with no software to install.
- **Low cost:** users need only a browser.
- **Up-to-date data:** data is kept centrally, so all see the latest version.
- **Easy sharing:** supports public participation and crowd-sourced mapping.
- **Platform independent:** works on any device and system.
- **Easy maintenance:** updates are made once at the server.
- **Interoperability:** uses OGC standards to combine data from many sources.

Limitations: needs a stable connection, and analysis tools are less powerful than desktop GIS.

Example: a municipality publishes a web map of wards, roads and public services so that citizens can search them online.`),

q("Write short notes on: a) Map elements b) Map scale and resolution",
`**a) Map elements (2.5 marks)**

A map communicates well only when it has the right supporting parts, called map elements. A good layout places them in a balanced way around the main map.

- **Title:** says what, where and when.
- **Legend:** explains the symbols and colours.
- **Scale:** relates map distance to ground distance.
- **North arrow:** shows orientation.
- **Neighbourhood line (border):** frames the map.
- **Source and date:** names the data producer and year.
- **Projection and coordinate grid:** give location reference.
- **Inset or locator map:** shows where the area lies in a wider region.

Example: a ward map has the title "Land use of Ward 5, 2080", a legend, a scale bar and a north arrow.

**b) Map scale and resolution (2.5 marks)**

**Map scale** is the ratio of a distance on the map to the same distance on the ground.
- Forms: representative fraction (1:50,000), verbal scale (1 cm = 500 m) and graphic scale bar.
- **Large scale** (1:5,000) shows a small area in detail; **small scale** (1:1,000,000) shows a large area with less detail.
- Example: at 1:50,000, 2 cm on the map equals 1 km on the ground.

**Resolution** is the smallest detail a dataset can show.
- Raster: the cell size (30 m Landsat pixel).
- Also spectral, temporal and radiometric resolution for imagery.
- Finer resolution gives more detail but larger files.

**Link:** the scale of the source map limits the resolution and accuracy of the digitized data, so both should be chosen to match the purpose.`),
    ]},
  ],
};
