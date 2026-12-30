import { gisLong } from "./gis-long";
import { gis2080 } from "./gis-2080";
import { gis2081 } from "./gis-2081";
const q = (text, answer) => ({ text, answer });
const re = (o, text) => ({ ...o, text });
const b2081 = gis2081.sections[1].questions;

export const gis2079 = {
  title: "GIS 2079",
  sections: [
    { name: "Group A", rule: "Attempt any two questions.", marks: 10, questions: [
q("Differentiate between spaghetti and topological vector data models. Explain what connectivity, adjacency and containment mean in vector topology. Provide an example for each.",
`Vector features can be stored either as plain coordinate strings or with their spatial relationships recorded. These two approaches are the spaghetti model and the topological model.

In the **spaghetti model** each point, line and polygon is saved as an independent set of x, y coordinates, like a strand of spaghetti that knows nothing about its neighbours. A border shared by two parcels is therefore saved twice. The shapefile is the best-known example.

In the **topological model** data is stored as nodes, arcs and polygons, and the relationships between them are saved explicitly. Each shared border is stored once, and the software can check for errors such as gaps and overlaps.

**Differences**

| | Spaghetti | Topological |
|---|---|---|
| Relationships | Not stored | Stored |
| Shared boundary | Stored twice | Stored once |
| Error checking | Not possible | Gaps, overlaps, dangles detected |
| Analysis | Slow, limited | Fast neighbour and network analysis |
| Storage | Larger | Smaller |
| Editing | Simple | More complex |
| Example | Shapefile | Coverage, geodatabase topology |

**Topological relationships**

**1. Connectivity**
- Records which arcs meet at a node, so that lines form a connected network.
- Example: roads A, B and C meet at junction node N1, so a route can be traced from A to C through N1.
- Use: shortest-path and flow analysis.

**2. Adjacency**
- Records which polygons share a boundary, by storing the left and right polygon of every arc.
- Example: Ward 1 and Ward 2 share arc 5, so they are neighbours.
- Use: finding neighbouring parcels and dissolving common boundaries.

**3. Containment**
- Records which features lie inside a polygon, including islands (holes).
- Example: a pond polygon lies inside a park polygon, and a school point lies inside Ward 3.
- Use: point in polygon queries and area calculations that exclude holes.

**Illustration (arc-node structure):** arc 5 runs from node N1 to node N2, with Ward 1 on its left and Ward 2 on its right. Both wards point to the same arc.

**Advantages of topology**
- Saves storage space.
- Detects digitizing errors.
- Supports fast neighbour and network analysis.

**Limitations**
- The structure is more complex, and editing is slower.
- Topology may need rebuilding after edits.

Conclusion: spaghetti is simple and fast to draw, while topology is better for analysis and data quality, so network and cadastral work normally uses topology.`),

q("Describe the different types of raster overlay operations with suitable examples.",
`Raster overlay combines two or more raster layers of the same area and cell size to create a new layer. Each output cell is calculated from the cells at the same position in the input layers, so it is a local operation.

Before overlay, the layers must share the same extent, cell size and coordinate system, and values are often reclassified to a common scale. The method chosen depends on whether the question needs numbers, yes or no answers or ranked suitability.

**Types of raster overlay**

**1. Arithmetic overlay**
- Layers are added, subtracted, multiplied or divided cell by cell.
- Example: Change = Image 2080 − Image 2070 shows increase or decrease of forest.

**2. Boolean (logical) overlay**
- Uses AND, OR, XOR and NOT on cells that are true (1) or false (0).
- Example: Suitable = (Slope < 15) AND (Landuse = barren) gives 1 only where both are true.

**3. Relational overlay**
- Compares layers with >, <, =, ≠ and returns 1 or 0.
- Example: cells where rainfall 2080 > rainfall 2070.

**4. Weighted overlay**
- Each layer is reclassified to a common scale, multiplied by an importance weight and summed.
- Example: Suitability = 0.5 × Slope + 0.3 × Soil + 0.2 × Distance to road.
- Widely used for site selection and hazard mapping.

**5. Combine (unique combination)**
- Gives a new value to every unique combination of input values and builds an attribute table.
- Example: Soil class 1 and Land use class 2 become new class 5.

**6. Cell statistics overlay**
- Calculates the mean, maximum, minimum or majority of the same cell across many layers.
- Example: mean annual rainfall from ten yearly layers.

**Numerical example (add two 2 × 2 grids)**

| Layer A | | Layer B | | Sum | |
|---|---|---|---|---|---|
| 2 | 3 | 1 | 4 | 3 | 7 |
| 5 | 1 | 2 | 2 | 7 | 3 |

**Advantages**
- Fast and simple, with no geometry problems such as slivers.
- Easy to build models from many layers.

**Limitations**
- Results depend on cell size.
- Weights are subjective.

**Steps of a typical raster overlay analysis**
1. Convert all inputs to raster with the same cell size and extent.
2. Reclassify values to a common scale, such as 1 to 5.
3. Choose the overlay type and weights.
4. Run the overlay and classify the output into classes.
5. Check the result against known sites.

Conclusion: raster overlay turns many layers into one answer map and is the basis of suitability and hazard analysis.`),

re(gisLong[2], "What is Open GIS? Give some examples of open source GIS and explain web enabled GIS based mapping."),
    ]},
    { name: "Group B", rule: "Attempt any eight questions.", marks: 5, questions: [
q("Explain the functions of GIS. How GPS and remote sensing are useful in GIS? Explain.",
`A GIS is a system that captures, stores, analyses and displays geographic data. Its main functions form a chain from data collection to presentation of results.

**Functions of GIS**
- **Data capture:** digitizing, GNSS and remote sensing.
- **Storage and management:** spatial and attribute data kept in a geodatabase.
- **Manipulation:** editing, reprojection, clipping and conversion.
- **Query and analysis:** overlay, buffer, network and surface analysis.
- **Visualization:** maps, charts and reports.

**Use of GPS in GIS**
GPS gives accurate ground positions. Field points, tracks and boundaries recorded with a receiver are imported as GIS layers, and GPS control points are used to georeference maps and images.
- Example: recording the location of water taps in a ward.

**Use of remote sensing in GIS**
Remote sensing provides images that cover large areas repeatedly. They are used as background maps and classified to produce land cover and change layers.
- Example: classifying a satellite image to map forest loss.

| | GPS | Remote sensing |
|---|---|---|
| Provides | Accurate positions | Wide-area images |
| Data type | Points, lines | Raster |
| Role in GIS | Control and field data | Base data and monitoring |

Together they keep a GIS database accurate and up to date.`),

re(b2081[3], "Explain the different types of projection systems used in GIS mapping."),

q("Describe the datum, geoid and ellipsoids with illustrations.",
`The earth is irregular in shape, so mapping needs a clear reference surface. The geoid, ellipsoid and datum describe that surface at three levels.

**Geoid**
- A surface of equal gravity that best fits mean sea level and continues under the land.
- It is bumpy because mass inside the earth is uneven.
- Used as the reference for heights above sea level.

**Ellipsoid**
- A smooth mathematical surface made by rotating an ellipse, defined by its semi-major axis and flattening.
- Used for calculating positions because it is regular.
- Examples: WGS 84, Everest 1830.

**Datum**
- A reference framework that fixes an ellipsoid to the earth by its position and orientation.
- Horizontal datums give latitude and longitude, and vertical datums give heights.
- Examples: WGS 84, a local national datum.

**Illustration:** draw an irregular wavy line for the geoid, a smooth curve for the ellipsoid, and the gap between them labelled N (geoid undulation).

**Relation:** ellipsoidal height h = orthometric height H + geoid undulation N.

**Example:** a GPS receiver reports height above the WGS 84 ellipsoid, which differs from height above sea level by N. Using a wrong datum shifts a point by tens or hundreds of metres.`),

q("What are the different components of GPS? Why differential GPS is useful? Explain.",
`GPS is a satellite navigation system that gives the position and time of a receiver. It works through three connected components.

**Components of GPS**
- **Space segment:** about 24 or more satellites in orbit at roughly 20,200 km. Each broadcasts its position and the time.
- **Control segment:** a master control station and monitoring stations on the ground that track the satellites and update their orbits and clocks.
- **User segment:** receivers in phones, vehicles and survey instruments that calculate position.

**Differential GPS (DGPS)**

Ordinary GPS has errors from the atmosphere, satellite orbits and clocks. DGPS reduces them by using a base station placed at a known, surveyed point.

**Process**
1. The base station calculates its position from the satellites.
2. It compares this with its true position to find the error.
3. It sends corrections to the roving receiver by radio or internet.
4. The rover applies them and gets a better position.

**Why it is useful**
- Improves accuracy from a few metres to sub-metre or centimetre level.
- Needed for surveying, cadastral mapping and engineering.
- Removes errors common to both receivers, such as atmosphere and clocks.

Limitation: multipath errors are not removed, and the rover must be near the base.`),

q("Differentiate between intersect and clip functions with illustrations.",
`Intersect and clip are vector overlay tools that both use one layer to limit another. They differ in what they keep and in how attributes are handled.

**Clip**
- Cuts the input layer to the shape of a boundary polygon, like a cookie cutter.
- Only the input layer's attributes are kept.
- Example: clip a national road layer using a district boundary.

**Intersect**
- Keeps only the area or features common to both layers.
- Attributes of both layers are combined in the output.
- Example: intersect Land use and Flood zone to get flooded land use classes.

| | Clip | Intersect |
|---|---|---|
| Purpose | Cut to an area | Find common area |
| Inputs | Input + clip polygon | Two or more layers |
| Attributes kept | Input only | Both layers |
| Geometry | Same type as input | Lowest dimension of the inputs |
| Example | Roads of one district | Farmland inside flood zone |

**Illustration:** two overlapping circles A and B. Clip A with B leaves the part of A inside B with A's attributes only. Intersect gives the same shape, but with the attributes of A and B.

Clip is for extracting, while intersect is for analysis. Clip never changes the feature type of the input, while intersecting a line layer with a polygon layer gives lines that are split at the polygon boundaries.`),

q("Define map algebra. Describe the common types of neighborhoods used in neighborhood operations.",
`Map algebra is a set of rules and a language for carrying out operations on raster layers using mathematical expressions. Layers are treated like variables, so a whole analysis can be written as an equation.

Map algebra operations are grouped as local, focal, zonal and global. Example: Suitable = (Slope < 15) AND (Landuse = 1) AND (Distance < 500).

**Neighbourhood operations**

A neighbourhood operation calculates the output of a cell from the cell and the cells around it, called the neighbourhood or moving window.

**Common neighbourhood types**
- **Rectangle:** a block such as 3 × 3 or 5 × 5. Example: smoothing with a mean filter.
- **Circle:** all cells within a radius. Example: average rainfall within 2 km.
- **Annulus:** a ring between an inner and outer radius. Example: compare a cell with its surroundings.
- **Wedge:** a pie-shaped sector. Example: exposure to wind from one direction.

**Statistics used:** mean, sum, minimum, maximum, range, majority.

**Numerical example:** a 3 × 3 window with values 2, 4, 6, 3, 5, 7, 4, 6, 8 gives a mean of 45 / 9 = 5 for the centre cell.

Edge cells have fewer neighbours, so their results are less reliable.

Map algebra is used to build suitability, hazard and change-detection models, and the expression is evaluated for every cell of the output layer.`),

re(gis2080.sections[1].questions[1], "What are the different types of spatial data capture techniques? Explain."),
re(b2081[6], "Differentiate between active and passive sensing with illustrations."),

q("Write short notes on (Any Two): a. Projection parameters b. Spatial data infrastructure c. Map Elements",
`**a) Projection parameters**

Projection parameters are the values that define a particular projection.
- **Datum and ellipsoid:** the earth model used.
- **Central meridian:** the line of longitude at the centre of the map.
- **Latitude of origin:** the reference latitude.
- **Standard parallels:** lines where scale is true, used in conic projections.
- **Scale factor:** reduces scale along the central line (0.9996 in UTM).
- **False easting and northing:** constants added to avoid negative coordinates.
- **Linear unit:** metre or foot.
- Example: UTM zone 45N has a central meridian at 87° E.

**b) Spatial data infrastructure (SDI)**

An SDI is a framework of data, metadata, standards, policies, technology and people that lets organisations share spatial data.
- Main components: framework data, metadata, standards, access network (geoportal) and institutions.
- Benefits: less duplication, lower cost, faster decisions.
- Example: a national geoportal where agencies publish boundaries.

**c) Map elements**

Map elements are the parts that make a map readable.
- Title, legend, scale, north arrow, border, source and date, grid or projection information, and an inset map.
- Example: a ward map with title, legend, scale bar and north arrow.
- Good layout keeps the map dominant and the other elements balanced around it.`),
    ]},
  ],
};
