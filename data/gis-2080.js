const q = (text, answer) => ({ text, answer });

export const gis2080 = {
  title: "GIS 2080",
  sections: [
    { name: "Group A", rule: "Attempt any two questions.", marks: 10, questions: [
q("Define geographical phenomena and spatial modeling. Differentiate between raster and vector data models. (5+5)",
`A geographical phenomenon is anything of interest that can be named, located in space and time, and described, such as a river, a landslide or the temperature of a city. Spatial modeling is the process of representing such phenomena in a computer so they can be stored, analysed and mapped.

Real phenomena are complex, so they must be simplified. They are seen either as **fields** (continuous values at every place, such as elevation) or as **objects** (distinct features with boundaries, such as buildings). Modeling moves through three levels: conceptual (what exists), logical (raster or vector structure) and physical (file or table format).

**Example:** a hospital is an object stored as a point with attributes, while the rainfall of the same district is a field stored as a raster.

**Raster and vector models (5 marks)**

**Raster**
- Space is divided into a grid of equal cells; each cell holds one value.
- Resolution depends on cell size.
- Suits continuous data: DEM, temperature, satellite images.

**Vector**
- Features are stored as points, lines and polygons using x, y coordinates, linked to an attribute table.
- Suits discrete features: roads, wells, ward boundaries.

| | Raster | Vector |
|---|---|---|
| Structure | Grid of cells | Points, lines, polygons |
| Represents | Fields | Objects |
| Boundaries | Blocky edges | Sharp and exact |
| File size | Large at fine resolution | Usually smaller |
| Analysis | Map algebra, surface analysis | Network, topology, overlay |
| Example | Landsat image | Road network |

**Advantages**
- Raster: simple structure, fast overlay, direct use of remote sensing images.
- Vector: accurate boundaries, compact storage, attributes easily linked.

**Limitations**
- Raster: large files and results depend on cell size.
- Vector: complex structure and weaker for continuous surfaces.

**Why spatial modeling matters**
- It decides what the GIS can later answer: a field model supports surface analysis, an object model supports network and boundary analysis.
- It controls accuracy, storage size and processing speed.
- It forces the designer to choose the scale, the attributes and the relationships between features.

**Choosing a model in practice**
1. List the phenomena in the project (river, ward, rainfall).
2. Mark each as a field or an object.
3. Choose raster for fields and vector for objects, or both with conversion between them.
4. Set the cell size or coordinate precision to match the required accuracy.

Example: in a flood study, rainfall and elevation are rasters, while houses, roads and ward limits are vectors that are overlaid on them.

Conclusion: raster suits fields and vector suits objects, and most GIS projects combine both.`),

q("Describe the different geoprocessing functions that can be applied on vector data with illustrations. (10)",
`Geoprocessing is a set of operations that take one or more vector layers as input and produce a new layer as output. It is used to prepare, combine and analyse spatial data in a GIS.

Each tool follows the same pattern: input layer, parameters, output layer. Tools can be chained in a workflow or model so that a full analysis becomes repeatable.

**Example:** to find houses near a river, buffer the river by 100 m, then select the houses that fall inside the buffer.

**Main geoprocessing functions**

**1. Extraction tools**
- **Clip:** cuts the input layer using a boundary polygon, like a cookie cutter. Attributes are unchanged. Example: clip a national road layer to one district.
- **Select by location / attribute:** extracts features by position or value.
- **Split:** divides one layer into several by a field value.

**2. Overlay tools**
- **Union:** keeps all area and attributes of both polygon layers.
- **Intersect:** keeps only the common area.
- **Erase:** removes the part of the input that lies under the erase layer.
- **Identity:** keeps the input extent and adds attributes where it overlaps.
- **Symmetrical difference:** keeps the non-overlapping parts of both.

**3. Proximity tools**
- **Buffer:** creates a zone of fixed or variable width around points, lines or polygons.
- **Near / distance:** finds the closest feature and its distance.
- **Thiessen polygons:** areas closest to each point.

**4. Generalization and editing tools**
- **Dissolve:** merges features with the same value and removes the shared borders. Example: merge ward polygons into one district.
- **Merge and append:** join layers of the same type into one.
- **Eliminate / simplify:** remove tiny slivers or reduce vertices.

**5. Join tools**
- **Spatial join:** copies attributes from one layer to another based on location.
- **Table join:** links by a common field.

| Tool | Result |
|---|---|
| Clip | Input cut to a boundary |
| Intersect | Common area only |
| Union | All area of both |
| Erase | Input minus overlap |
| Buffer | Zone around features |
| Dissolve | Merged features by value |

**Illustration:** the overlay diagram above shows union, intersect and erase for two overlapping circles A and B.

**Workflow example:** buffer roads by 200 m, intersect with farmland, dissolve by crop type and calculate area. The result tells how much of each crop lies near roads.

Conclusion: these functions let a GIS user cut, combine and summarise vector data to answer real planning questions.`),

q("What do the terms geoid, ellipsoid, and datum mean, and how are they related? Describe different type of projection systems. (5+5)",
`The earth is not a perfect sphere, so mapping it needs a precise reference. Three related terms describe how the earth's shape is defined for measurement.

**Geoid**
- An irregular surface of equal gravity potential that best matches mean sea level, extended under the continents.
- It is bumpy because mass is unevenly spread inside the earth.
- Heights above it are called orthometric (sea-level) heights.

**Ellipsoid**
- A smooth mathematical surface made by rotating an ellipse, defined by its semi-major axis (a) and flattening (f).
- It is used for calculating positions because the geoid is too irregular.
- Examples: WGS 84, Everest 1830.

**Datum**
- A reference framework that fixes an ellipsoid to the earth by giving its position and orientation.
- Horizontal datums give latitude and longitude; vertical datums give heights.
- Examples: WGS 84 for GPS; local datums for national maps.

**Relationship**
1. The geoid is the physical, real-world shape.
2. An ellipsoid is chosen as the best mathematical fit.
3. A datum anchors that ellipsoid to the earth.
4. Heights are linked by: ellipsoidal height (h) = orthometric height (H) + geoid undulation (N).

Example: a GPS receiver reports height above the WGS 84 ellipsoid, which differs from the height above mean sea level by the local geoid undulation.

**Projection systems (5 marks)**

A projection converts the curved surface to a flat map, and every projection distorts something.

**By surface used**
- **Cylindrical:** Mercator, Transverse Mercator, UTM.
- **Conic:** Albers, Lambert conformal conic.
- **Planar (azimuthal):** polar stereographic.

**By property preserved**
- **Conformal:** keeps shape and angles.
- **Equal-area:** keeps area.
- **Equidistant:** keeps distance from a point or line.
- **Compromise:** balances several distortions (Robinson).

**By aspect:** normal, transverse and oblique, according to the orientation of the surface to the globe.

| Projection | Surface | Property | Use |
|---|---|---|---|
| Mercator | Cylinder | Conformal | Navigation |
| UTM | Cylinder (transverse) | Conformal | Topographic maps |
| Albers | Cone | Equal-area | Area statistics |
| Lambert | Cone | Conformal | Aeronautical charts |

**Choosing a projection**
- Use equal-area for area statistics, such as land cover totals.
- Use conformal for navigation and large-scale topographic maps.
- Use a local zone system, such as UTM, for accurate distances in a small region.

Conclusion: a datum and ellipsoid define where points lie, and a projection decides how they are drawn on paper.`),
    ]},
    { name: "Group B", rule: "Attempt any eight questions.", marks: 5, questions: [
q("Explain the benefits of a GIS. How raster data can be converted into vector data? Explain. (2+3)",
`A GIS stores, analyses and displays geographic information. It gives organisations a single platform for location-based decisions.

**Benefits of GIS (2 marks)**
- Combines many data sources in one system.
- Gives faster and more accurate analysis than manual maps.
- Keeps data organised and easy to update.
- Supports better planning, resource management and decisions.
- Produces clear maps and reports for communication.
- Saves time and cost through reuse of data.

**Raster to vector conversion (3 marks)**

Converting cells into points, lines or polygons is called **vectorization**. It is used when scanned maps or classified images need exact boundaries and attributes.

**Process**
1. **Preprocess:** clean the raster, threshold it and remove noise.
2. **Thinning:** reduce thick lines to one cell width (for line data).
3. **Line following or boundary tracing:** link adjacent cells of the same value to form vertices.
4. **Build features:** create lines or polygons from the traced vertices.
5. **Clean topology:** remove gaps, spurs and slivers, and smooth the jagged edges.
6. **Attribute:** assign a value from the cell class to each feature.

**Example:** a classified land-cover image is converted to polygons using a "Raster to Polygon" tool, so the area of each forest patch can be calculated.

**Note:** results depend on the cell size, and edges often need smoothing.`),

q("Explain the three main ways of acquiring data into a GIS. (5)",
`Building a GIS database begins with getting data in. Data may be collected newly, converted from existing maps, or transferred from another digital source.

**1. Primary data capture (collecting new data)**
- **Field survey and GNSS:** coordinates and attributes are recorded on site.
- **Remote sensing:** satellite, aerial or drone imagery.
- Gives up-to-date and accurate data, but needs time and cost.
- Example: surveying parcel corners with a GNSS receiver.

**2. Secondary data capture (converting existing maps)**
- **Digitizing:** tracing features from a map using a tablet or on-screen over a scanned map.
- **Scanning:** converting paper maps into raster images, then georeferencing and vectorizing them.
- **Geocoding:** converting addresses into coordinates.
- Example: digitizing ward boundaries from a scanned paper map.

**3. Data transfer (importing existing digital data)**
- Data are obtained from other agencies, open portals or the web (OpenStreetMap, national mapping agency, census tables).
- Files may need format conversion, reprojection and quality checks.
- Cheapest and fastest, but quality and currency vary.

| | Primary | Secondary | Transfer |
|---|---|---|---|
| Source | Field, sensors | Maps, documents | Digital files |
| Cost | High | Medium | Low |
| Currency | Latest | Depends on map | Depends on provider |

Conclusion: a good project mixes the three ways, checking quality and metadata for each.`),

q("Describe the polygon in polygon overlay operations in vector data model with suitable examples. (5)",
`Polygon in polygon overlay combines two polygon layers. Their boundaries cross, and new polygons are created that carry attributes from both layers.

The operation first finds all intersection points, then splits the polygons, builds the new ones and merges the attribute tables. Different operators decide which parts are kept.

**Operations**
- **Union:** keeps all area from both layers, with attributes of both where they overlap. Example: Land use ∪ Flood zone gives every land-use and flood combination.
- **Intersect:** keeps only the area common to both. Example: Farmland ∩ Flood zone gives the flooded farmland.
- **Identity:** keeps the full extent of the input layer and adds the overlay attributes where they overlap.
- **Erase:** removes the part of the input that lies under the erase layer. Example: Forest − Road buffer.
- **Symmetrical difference:** keeps the non-overlapping parts of both layers.

| Operator | Output extent | Attributes |
|---|---|---|
| Union | A + B | Both |
| Intersect | A ∩ B | Both |
| Identity | A | A + B in overlap |
| Erase | A − B | A only |

**Example case:** a district planner overlays Soil type and Land use polygons with Intersect to find which crops grow on clay soil, then calculates the area of each result.

**Problem:** **sliver polygons** (tiny, unwanted pieces) appear when boundaries almost coincide, and a cluster tolerance is used to remove them.

The overlay diagram above shows union, intersect and erase.`),

q("Define GPS? Explain how GPS works with illustrations. (1+4)",
`GPS (Global Positioning System) is a satellite-based navigation system, run by the USA, that gives the three-dimensional position and time of a receiver anywhere on earth, in any weather.

GPS has three parts: a **space segment** of about 24 or more satellites at roughly 20,200 km, a **control segment** of ground stations that monitor and correct the satellites, and a **user segment** of receivers such as phones and survey instruments.

**How GPS works (trilateration)**
1. Each satellite continuously sends a signal containing its position and the time of sending.
2. The receiver records the time of arrival and finds the travel time.
3. Distance = travel time × speed of light.
4. A distance from one satellite places the receiver on a sphere around it.
5. Three satellites fix latitude and longitude, and a **fourth** removes the receiver clock error and gives height.

**Illustration:** the GPS diagram above shows four satellites and a receiver at the point where the distance spheres meet.

**Example:** a surveyor holds a receiver over a plot corner. It tracks at least four satellites, calculates the position and stores it for loading into GIS.

**Accuracy**
- A handheld receiver gives a few metres.
- Differential GPS or RTK gives centimetre to sub-metre accuracy.
- Errors come from atmosphere, multipath, satellite geometry and clocks.`),

q("Describe the common types of neighborhoods used in neighborhood operations. (5)",
`A neighbourhood (focal) operation calculates the output value of a cell from the cell itself and the cells around it. The shape and size of that surrounding group is called the neighbourhood or moving window.

The window is placed over each input cell in turn. A statistic is calculated from the values inside it and written to the matching output cell, then the window moves on.

**Common neighbourhood types**
- **Rectangle:** a block of cells such as 3 × 3 or 5 × 5. Most common and simple. Example: smoothing an image with a 3 × 3 mean filter.
- **Circle:** all cells within a given radius of the centre cell. Example: average rainfall within 2 km.
- **Annulus (ring):** cells between an inner and an outer radius, excluding the centre. Example: compare a cell with the cells around it.
- **Wedge:** a pie-shaped sector defined by direction and radius. Example: finding exposure to wind from one direction.
- **Irregular or weighted:** custom shape where each cell has its own weight.

**Statistics calculated:** mean, sum, minimum, maximum, range, majority, standard deviation.

| Type | Shape | Use |
|---|---|---|
| Rectangle | Square block | Smoothing, edge detection |
| Circle | Disc | Density, average within distance |
| Annulus | Ring | Contrast with surroundings |
| Wedge | Sector | Directional analysis |

**Numerical example (3 × 3 mean):** values 2, 4, 6, 3, 5, 7, 4, 6, 8 give 45 / 9 = 5 for the centre cell.

**Edge note:** cells at the border have fewer neighbours, so results there are less reliable.`),

q("What do you mean by metadata? Explain the critical factors of spatial data infrastructure (SDI). (1+4)",
`**Metadata** means data about data. It describes the content, source, quality, coordinate system and access conditions of a dataset so that people can find and judge it.

A Spatial Data Infrastructure (SDI) is a framework of policies, institutions, technology, data and people that allows spatial data to be shared and reused. Metadata is a core part of it because it lets users find data in a catalogue.

**Critical factors for a successful SDI**
- **Institutional framework:** a lead agency and clear roles so organisations cooperate instead of duplicating work.
- **Policy and legal support:** rules on data ownership, privacy, pricing and sharing.
- **Standards:** common formats, metadata standards (ISO 19115) and OGC services so that systems work together.
- **Data availability and quality:** up-to-date framework datasets such as boundaries, roads and elevation.
- **Technology and access network:** a geoportal, clearinghouse and web services for finding and downloading data.
- **Human resources and capacity:** trained people to produce, manage and use the data.
- **Funding and partnerships:** long-term financing and cooperation between government, academia and private groups.

**Example:** a national geoportal where municipalities publish their ward boundaries with metadata, so that health and education offices reuse them.

**Result:** less duplication, lower cost, faster decisions and better coordination.`),

q("Describe Electronic Magnetic Spectrum (EM) with illustrations. What are the various steps in remote sensing? (2+3)",
`The electromagnetic (EM) spectrum is the full range of electromagnetic energy, arranged by wavelength or frequency. It is the energy that remote sensors record. All EM energy travels at the speed of light, and shorter wavelengths carry more energy.

**Regions (from short to long wavelength)**
- Gamma and X-rays: very short, absorbed by the atmosphere.
- Ultraviolet: below 0.4 µm.
- **Visible:** about 0.4–0.7 µm (blue, green, red).
- **Near and short-wave infrared:** about 0.7–3 µm, used for vegetation and moisture.
- **Thermal infrared:** about 3–14 µm, measures heat.
- **Microwave:** about 1 mm–1 m, used by radar and passes through cloud.
- Radio waves: the longest.

**Illustration:** a horizontal bar from gamma rays on the left to radio waves on the right, with visible light as a small band in the middle.

**Steps in remote sensing (3 marks)**
1. **Energy source:** the sun (passive) or the sensor (active) supplies energy.
2. **Atmosphere interaction:** energy is scattered or absorbed on the way down and up.
3. **Interaction with target:** the surface reflects, absorbs or emits energy depending on its properties.
4. **Recording by sensor:** the sensor on a satellite or aircraft records the energy.
5. **Transmission and processing:** data is sent to a ground station and corrected.
6. **Interpretation and analysis:** images are classified into maps.
7. **Application:** results are used for decisions.

Example: Landsat records visible and infrared reflectance, which is classified into forest, water and settlement.`),

q("Mention various steps for designing geodatabase. (5)",
`A geodatabase is a database that stores spatial data (feature classes), tables and the rules between them. A good design avoids errors and makes the data easy to use and maintain, so it is planned before any data is loaded.

The design moves from user needs to the conceptual model, then to the logical and physical structure. Each step is checked with users before the next begins.

**Steps**
1. **Identify requirements:** find what information products (maps, reports) users need and what questions must be answered.
2. **Identify the features and data:** list the layers (roads, wards, schools), their geometry (point, line, polygon) and the attributes needed.
3. **Develop the conceptual model:** decide the relationships among features, for example "a school lies in a ward".
4. **Define the logical design:** choose feature classes, feature datasets, tables, field names and types, domains and subtypes.
5. **Select the coordinate system and accuracy:** set datum, projection, extent and resolution.
6. **Define rules:** topology rules, relationship classes and attribute domains to maintain integrity.
7. **Implement:** build the geodatabase and create empty feature classes and tables.
8. **Load data:** import, convert and check the data.
9. **Test and refine:** run test queries and edit the design if needed.
10. **Document and maintain:** add metadata, set access and back-ups.

**Example:** a municipal geodatabase has a Parcels polygon class, a Roads line class and an Owners table, linked by a parcel ID.

Result: a consistent, reusable and shareable database.`),

q("Write short notes on (Any Two): a. Active and passive sensors b. Web based GIS c. Map layers",
`**a) Active and passive sensors**

Sensors are divided by their energy source.
- **Passive:** record natural energy, such as reflected sunlight. Work mainly in daylight and are blocked by cloud. Examples: Landsat, Sentinel-2.
- **Active:** send their own signal and record the echo. Work day and night and radar sees through cloud. Examples: radar (Sentinel-1), LiDAR.
- Example: Sentinel-2 maps crops in a clear season, while Sentinel-1 maps floods during monsoon.

**b) Web based GIS**

A GIS in which data, maps and analysis are provided over the internet through a browser or app.
- Works on a client-server model: browser, web server, map server and spatial database.
- Benefits: easy access, no software installation, central and current data, easy sharing.
- Examples: Google Maps, OpenStreetMap, municipal web maps.
- Limits: needs internet and has weaker analysis tools than desktop GIS.

**c) Map layers**

A layer is a set of geographic features of one theme, such as roads, rivers or land use, stored and displayed separately.
- Layers are stacked in a fixed coordinate system, so they can be shown, hidden or analysed together.
- Each layer is one geometry type (point, line, polygon) or raster, with its own attributes and style.
- Order matters: polygons usually go at the bottom and points on top.
- Example: a ward map made from layers for wards, roads and schools.
- Benefit: layers can be updated or reused without changing the others.`),
    ]},
  ],
};
