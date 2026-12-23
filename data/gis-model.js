import { gis2080 } from "./gis-2080";
const q = (text, answer) => ({ text, answer });
const re = (o, text) => ({ ...o, text });

export const gisModel = {
  title: "GIS Model Set",
  sections: [
    { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: [
re(gis2080.sections[0].questions[0], "Define geographical object and field. Differentiate between raster and vector data models with illustrations."),

q("What are different coordinate and projection systems used in GIS mapping. Explain in brief.",
`A coordinate system is a reference framework that gives every location on the earth a unique set of numbers. Without it, layers from different sources could not be placed together on one map.

GIS uses two main kinds. A geographic system describes positions on the curved earth, and a projected system describes them on a flat map. A projection is the mathematical method that links the two.

**Example:** Kathmandu is at about 27.7° N, 85.3° E in a geographic system, and the same place has x, y values in metres in the UTM system.

**Coordinate systems**

**1. Geographic coordinate system (GCS)**
- Uses latitude and longitude in degrees, measured on an ellipsoid and a datum.
- Example: WGS 84 (EPSG:4326), used by GPS.
- Good for locating, but degrees are not equal distances, so measuring is difficult.

**2. Projected coordinate system (PCS)**
- Uses planar x, y coordinates in metres, created by a projection on top of a GCS.
- Example: WGS 84 / UTM zone 45N (EPSG:32645).
- Good for measuring distance and area.

**3. Local and vertical systems**
- Local grids for a single survey or city.
- Vertical datums for heights, such as mean sea level.

**Projection systems**

**By surface:** cylindrical (Mercator, UTM), conic (Albers, Lambert), planar (stereographic).

**By property preserved:** conformal (shape), equal-area (area), equidistant (distance).

**UTM**
- Divides the earth into 60 zones, each 6° wide, using a transverse Mercator.
- Scale factor 0.9996 on the central meridian, and a false easting of 500,000 m.
- Nepal lies in zones 44N and 45N.

**Web Mercator (EPSG:3857)** is used by online maps, but it exaggerates area at high latitudes.

| | Geographic | Projected |
|---|---|---|
| Units | Degrees | Metres or feet |
| Surface | Curved | Flat |
| Distortion | None in position | Some distortion |
| Best for | Storage, GPS | Measurement, mapping |

**Reprojection:** if layers use different systems, they must be transformed to a common one, with a datum transformation if the datums differ.

**Choosing a system**
- Use a geographic system to store and exchange data.
- Use a projected system, such as UTM, for measuring distance, area and direction.
- Use equal-area projections for statistics and conformal projections for navigation.
- Always record the system in the metadata, so that others can reproject correctly.

Conclusion: a coordinate system defines where a point is, and a projection decides how it is drawn flat, so every GIS project must set them carefully.`),

q("How Remote Sensing is different from GPS? Explain how Remote Sensing works? Differentiate between active and passive sensor?",
`Remote sensing (RS) is the collection of information about the earth's surface without contact, by recording electromagnetic energy with sensors on satellites, aircraft or drones. GPS is a satellite navigation system that finds the position of a receiver. Both depend on satellites, but they serve different purposes.

**Difference between RS and GPS**

| | Remote sensing | GPS |
|---|---|---|
| Purpose | Record surface features | Find position and time |
| Output | Images (raster) | Coordinates, tracks |
| Sensor | Records reflected or emitted energy | Receiver listens to satellite signals |
| Coverage | Wide areas | A single point at a time |
| Example | Mapping forest cover | Surveying a boundary |

**How remote sensing works**

Remote sensing follows a chain of steps, from energy supply to use of the result.

1. **Energy source:** the sun (passive) or the sensor (active) provides energy.
2. **Atmosphere:** the energy travels down and up, and is partly scattered or absorbed.
3. **Target interaction:** the surface reflects, absorbs or emits energy depending on its type. Vegetation reflects strongly in near-infrared, and water absorbs it.
4. **Recording:** the sensor on the platform records the energy as digital numbers.
5. **Transmission and processing:** data is sent to a ground station and corrected.
6. **Interpretation:** images are classified into land cover and other themes.
7. **Application:** the information supports decisions.

Example: a Landsat image is classified into forest, water and settlement to find forest loss.

**Active and passive sensors**

**Passive sensor**
- Records natural energy, mainly reflected sunlight or emitted heat.
- Works mostly in daylight and is blocked by cloud.
- Examples: Landsat, Sentinel-2.

**Active sensor**
- Sends its own signal and records the echo.
- Works day and night, and microwave radar sees through cloud.
- Examples: Sentinel-1 radar, LiDAR.

| | Passive | Active |
|---|---|---|
| Energy source | Sun or earth | Sensor itself |
| Time of use | Daylight (mainly) | Day and night |
| Cloud effect | Blocked | Radar penetrates |
| Examples | Landsat | Radar, LiDAR |

**Illustration:** the remote sensing diagram above shows the passive and active routes.

**Types of resolution in remote sensing**
- Spatial (pixel size), spectral (number of bands), temporal (revisit time) and radiometric (sensitivity).

**Uses**
- RS: land cover, crops, floods and forest change.
- GPS: control points, surveys and navigation.

Conclusion: remote sensing provides wide-area images and GPS gives precise positions, and GIS uses both together.`),
    ]},
    { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: [
q("Explain the functions of a GIS. How GIS is different from other Database Management System (DBMS)?",
`A GIS captures, stores, analyses and displays geographic data. Its functions follow the path of the data through the system.

**Functions of GIS**
- **Capture:** digitizing, GPS and remote sensing.
- **Storage and management:** spatial and attribute data in a geodatabase.
- **Manipulation:** editing, reprojection and clipping.
- **Query:** by attribute or by location.
- **Analysis:** overlay, buffer, network and surface analysis.
- **Visualization:** maps, charts and reports.

**GIS and DBMS**

A DBMS stores and manages tables of data. A GIS includes a database, but adds the ability to handle location and to analyse it.

| | GIS | General DBMS |
|---|---|---|
| Data handled | Spatial + attribute | Mostly tabular |
| Analysis | Overlay, buffer, network | Sorting, joining, totals |
| Output | Maps and tables | Tables and reports |
| Coordinate systems | Required | Not used |
| Indexing | Spatial index | Ordinary index |
| Example | QGIS, ArcGIS | MySQL, Oracle |

**Why a normal DBMS is not enough:** it has no way to store shapes, test whether features touch or overlap, or draw maps.

**Example:** a DBMS can list schools with more than 500 students, but only a GIS can show which of them lie within 1 km of a river.`),

re(gis2080.sections[1].questions[1], "Describe the main ways of acquiring data for input into a GIS."),

q("Describe the different types of vector overlay operations with suitable examples.",
`Vector overlay combines two vector layers to create a new layer whose features carry the attributes of both. The type depends on the geometry of the layers.

**1. Point in polygon**
- Each point takes the attributes of the polygon that contains it.
- Example: schools (points) + wards (polygons) gives each school its ward name.

**2. Line in polygon**
- Lines are split at polygon boundaries, and each part takes the polygon's attributes.
- Example: a road crossing two wards is cut into two pieces, and the length in each ward can be totalled.

**3. Polygon on polygon**
- Boundaries cross and form new polygons with attributes from both.
- **Union:** keeps all area of both.
- **Intersect:** keeps the common area.
- **Identity:** keeps the input extent and adds overlay attributes.
- **Erase:** removes the part under the overlay layer.
- Example: Farmland ∩ Flood zone gives flooded farmland.

| Type | Output | Question answered |
|---|---|---|
| Point in polygon | Points | Which ward is the school in? |
| Line in polygon | Lines | How long is the road in each ward? |
| Polygon on polygon | Polygons | How much farmland is flooded? |

**Problem:** tiny sliver polygons can appear when boundaries almost match, and are removed by a tolerance.`),

q("What are the different errors in GPS? How they can be corrected?",
`GPS gives position by measuring the travel time of satellite signals. Anything that changes this time or the geometry of the measurement causes error.

**Errors in GPS**
- **Satellite errors:** small errors in orbit (ephemeris) and satellite clocks.
- **Atmospheric delay:** the ionosphere and troposphere slow the signal.
- **Multipath:** signals reflect off buildings, water or hills before reaching the receiver.
- **Receiver errors:** clock and measurement noise.
- **Poor satellite geometry:** high DOP (dilution of precision) when satellites are bunched together.
- **Signal blockage:** dense forest, valleys and tall buildings.
- **Selective availability:** intentional degradation, switched off since 2000.

**Corrections**
- **Differential GPS (DGPS):** a base station at a known point calculates the error and sends corrections to the roving receiver.
- **RTK:** uses carrier phase measurements to reach centimetre accuracy.
- **SBAS (WAAS, EGNOS):** satellite-based correction services.
- **Dual-frequency receivers:** remove most ionosphere errors.
- **Post-processing:** corrections applied after the survey.
- **Good field practice:** observe in open sky, wait for low PDOP, use an elevation mask and average many readings.

**Measure of quality:** the PDOP value shows satellite geometry, and a low value (below about 4) gives better positions.

Example: a surveyor using RTK near a base station gets centimetre accuracy, compared with a few metres from a handheld unit.`),

q("Describe the basic elements of the raster data model. Why a local operation is also called a cell-by-cell operation?",
`The raster data model divides the area into a regular grid of cells and stores one value in each. It is used for continuous data such as elevation, rainfall and satellite images.

**Basic elements of the raster model**
- **Cell (pixel):** the smallest unit, holding one value.
- **Rows and columns:** arrange the cells into a matrix.
- **Cell value:** a number or class, such as elevation 1,350 m or class 3 for forest.
- **Cell size (resolution):** the ground size of one cell, for example 30 m.
- **Extent and origin:** the area covered and the position of the top-left corner.
- **Bands:** layers of values in the same grid, such as the red, green and blue of an image.
- **NoData:** cells with no valid value.
- **Coordinate system:** ties the grid to the earth.

**Why local operation is cell-by-cell**

A local operation calculates the output value of each cell using only the values at that same location in the input layer or layers. The operation therefore works through the grid one cell at a time, without using the neighbours.

**Example:** Output = Layer A + Layer B. A cell with 4 in A and 3 in B becomes 7, and the next cell is calculated separately.

Other local operations are reclassification, Boolean and relational operations, and weighted overlay.`),

q("Why do you most likely use a vector-based buffering operation, rather than a raster-based physical distance measure operation? Explain with examples.",
`A buffer is a zone of a given width around a feature. It can be made with vector geometry, which creates a polygon, or with a raster distance operation, which creates a grid of distances.

**Reasons to prefer vector buffering**
- **Exact boundaries:** the buffer edge is calculated geometrically, so it does not depend on cell size.
- **Polygon output:** the result is a polygon that can be used directly in overlay, clipping and area calculation.
- **Attributes kept:** the buffer inherits the feature's attributes.
- **Variable widths:** a different width can be set for each feature, such as 50 m for small streams and 100 m for rivers.
- **Efficient for few features:** only a small amount of data is processed.
- **Clear zone:** gives a simple inside-or-outside result, which is often what is needed.

**Raster distance operation**
- Produces a surface in which every cell stores the distance to the nearest source.
- Edges are stair-stepped and depend on cell size.
- Better for continuous distance, cost distance and allocation analysis.

**Example:** to protect a 50 m strip along rivers, a vector buffer gives a clean polygon that is overlaid with settlement polygons to find affected houses. A raster distance would give approximate edges at the chosen cell size.`),

q("Explain what connectivity, adjacency and containment mean in vector topology. Provide an example for each.",
`Topology is the set of rules that records how vector features relate in space. It is stored so that errors can be found and analysis can be done without recalculating geometry.

**Connectivity**
- Records which lines (arcs) meet at a node, so they form a connected network.
- Example: roads A, B and C meet at junction N1, so a route can go from A to C through N1.
- Use: shortest path and network flow.

**Adjacency**
- Records which polygons share a boundary, using the left and right polygon of each arc.
- Example: Ward 1 and Ward 2 share arc 5, so they are neighbours.
- Use: finding neighbouring parcels.

**Containment**
- Records which features lie inside a polygon, including islands and holes.
- Example: a school point lies inside Ward 3, and a pond lies inside a park.
- Use: point in polygon queries and area calculation.

| Concept | Relates | Example |
|---|---|---|
| Connectivity | Arc to node | Road junction |
| Adjacency | Polygon to polygon | Neighbouring wards |
| Containment | Feature inside polygon | School in a ward |

Topology helps detect dangles, gaps and overlaps in digitized data.`),

q("Describe spatial data infrastructure. Mention the contents of Metadata.",
`A Spatial Data Infrastructure (SDI) is a framework of data, metadata, standards, policies, technology and people that allows spatial data to be found, shared and used by many organisations. It avoids repeated data collection and saves cost.

**Components of an SDI**
- **Framework data:** boundaries, roads, rivers and elevation.
- **Metadata:** description of each dataset.
- **Standards:** common formats and OGC web services.
- **Access network:** a geoportal or clearinghouse for search and download.
- **Policies and institutions:** rules on ownership, pricing and sharing.
- **People:** producers and users.

**Example:** a national geoportal where agencies publish ward boundaries for use by all.

**Contents of metadata**

Metadata is data about data. It usually contains:
- **Identification:** title, abstract, producer and date.
- **Spatial reference:** coordinate system, datum, projection and extent.
- **Data quality:** accuracy, completeness and lineage (source and processing).
- **Attributes:** field names, meanings and units.
- **Distribution:** format, contact person, access and use limits.
- **Metadata about the metadata:** who made it and when.

**Benefits of an SDI**
- Less duplication of effort and lower cost.
- Easier discovery and sharing of data.
- Better coordination between organisations.

Metadata allows users to find data and judge whether it suits their purpose. ISO 19115 is a common standard.`),

q("Write short notes on: a) Geoid and Ellipsoids b) Open GIS",
`**a) Geoid and ellipsoids**

The earth's shape is irregular, so two surfaces are used to describe it.
- **Geoid:** an equal-gravity surface that best fits mean sea level, extended under the continents. It is bumpy because mass inside the earth is uneven, and is used for heights above sea level.
- **Ellipsoid:** a smooth mathematical surface obtained by rotating an ellipse, defined by its axes and flattening. It is used for calculating positions. Examples: WGS 84, Everest 1830.
- **Relation:** ellipsoidal height h = orthometric height H + geoid undulation N.
- **Example:** GPS gives height above the WGS 84 ellipsoid, which differs from the sea-level height by N.
- A datum fixes the chosen ellipsoid to the earth.

**b) Open GIS**

Open GIS means GIS that is open in software, data and standards.
- **Open source software:** free to use and change, such as QGIS, GRASS GIS, PostGIS and GeoServer.
- **Open data:** freely reusable data such as OpenStreetMap, SRTM and Sentinel imagery.
- **Open standards:** OGC standards (WMS, WFS) allow different systems to work together.
- **Benefits:** no licence cost, flexibility, community support and easy sharing.
- **Limitations:** variable data quality and community-based support.
- Example: a municipality builds a web map using QGIS, PostGIS and GeoServer.`),
    ]},
  ],
};
