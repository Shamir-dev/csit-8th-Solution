const q = (text, answer) => ({ text, answer });

export const gis2078 = {
  title: "GIS 2078",
  sections: [{ name: "Questions", rule: "Attempt any six questions.", marks: 10, questions: [
q("What is Geographical information system (GIS)? Explain the various components of GIS.",
`A Geographic Information System (GIS) is a computer-based system for capturing, storing, managing, analysing and displaying data that is linked to locations on the earth. It answers questions such as where something is, what is near it and how it changes.

GIS grew from computer mapping in the 1960s, when the Canada Geographic Information System was built to inventory land resources. Today it is used in planning, health, agriculture, transport and disaster management.

**Example:** a municipality uses GIS to map every road, ward and water pipe, and then finds which wards lack a water supply.

**Components of GIS**

**1. Hardware**
- The physical equipment: computers, servers, GPS receivers, scanners, digitizers, plotters and mobile devices.
- Determines the speed and size of work that can be handled.

**2. Software**
- Provides tools to input, store, edit, analyse and display data.
- Examples: QGIS, ArcGIS, GRASS GIS, PostGIS for the database.

**3. Data**
- The most valuable and costly component.
- **Spatial data:** location and shape, stored as vector or raster.
- **Attribute data:** descriptions in tables, such as name and population.
- Sources: surveys, GPS, satellite images, maps and census.

**4. People**
- Users, analysts, database managers and decision makers who plan, operate and interpret the system.
- Without trained people, the system produces little value.

**5. Methods (procedures)**
- Rules and workflows for data collection, quality checks, analysis and standards.
- Good methods give consistent and reliable results.

**Illustration:** draw a circle divided into five parts (hardware, software, data, people, methods) around the word GIS.

| Component | Role | Example |
|---|---|---|
| Hardware | Runs the system | Computer, GPS |
| Software | Processes data | QGIS |
| Data | Raw material | Ward map, census |
| People | Operate and decide | GIS analyst |
| Methods | Guide the work | Data standards |

**Main functions:** capture, storage, manipulation, query, analysis and visualization.

**Importance of GIS**
- Brings many data sources into one system.
- Allows fast queries, updates and what-if analysis.
- Produces clear maps that support decisions.
- Saves time and cost compared with manual mapping.

**Users of GIS:** government planners, engineers, foresters, health workers, businesses and researchers.

**Limitations:** costly software and data, a need for trained staff, and data quality problems.

Conclusion: all five components must work together, because a weakness in any one reduces the usefulness of the whole GIS.`),

q("Explain the various applications with suitable examples of GIS in Municipality.",
`A municipality manages land, roads, water, waste and services for its citizens. Most of this work depends on location, so GIS gives a municipality a common digital map on which all departments can work.

Under Nepal's federal system, local governments prepare their own plans and collect their own revenue. GIS supports this by turning scattered records into linked maps that can be updated and shared.

**Example:** a municipality joins its parcel map with owner records, and then produces a property tax list in a few steps.

**Applications of GIS in a municipality**

**1. Land use and cadastral management**
- Maps parcels, ownership and land use.
- Example: finding unregistered buildings and keeping a land record.

**2. Property and revenue management**
- Links parcels to tax data to find who has not paid.
- Example: a map of unpaid house tax by ward.

**3. Infrastructure and utility management**
- Records roads, drains, water pipes, electricity poles and streetlights.
- Example: locating a leaking pipe and the households it affects.

**4. Urban planning and zoning**
- Overlay of slope, land use and roads to select residential, commercial and green zones.
- Example: choosing suitable land for a new market.

**5. Solid waste management**
- Locates bins and landfill sites and finds the shortest collection routes.
- Example: a route that cuts fuel use of garbage trucks.

**6. Disaster risk management**
- Maps flood, landslide and earthquake risk, shelters and evacuation routes.
- Example: finding houses within a flood zone.

**7. Health, education and social services**
- Maps schools, clinics and population to find gaps in service.
- Example: a ward with no health post within 3 km.

**8. Transport and traffic**
- Analyses road networks, accidents and public transport.

**9. Citizen services and e-governance**
- Web maps show services, ward boundaries and projects to the public.

| Department | GIS use |
|---|---|
| Revenue | Property tax maps |
| Planning | Zoning, site selection |
| Engineering | Roads, drains |
| Environment | Waste, green space |
| Disaster | Risk maps |

**Benefits:** better decisions, saved time and cost, transparency and easier coordination.

**Challenges:** lack of trained staff, funds and up-to-date data.

**Steps to introduce GIS in a municipality**
1. Form a GIS unit and train the staff.
2. Collect base data such as parcels, roads and wards.
3. Build a central geodatabase.
4. Start with high-value uses such as property tax.
5. Share maps with the public through a web portal.

Conclusion: GIS has become a basic tool for efficient and transparent municipal planning.`),

q("What is remote sensing? Explain the components of remote sensing with diagram.",
`Remote sensing is the science of obtaining information about the earth's surface without direct contact, by recording electromagnetic energy reflected or emitted from it using sensors on satellites, aircraft or drones.

The idea grew from aerial photography and expanded with satellites such as Landsat in 1972. Today images from Landsat, Sentinel and MODIS are used for mapping land cover, forests, water, agriculture and disasters.

**Example:** a satellite image taken before and after a flood is compared to measure the area of land that went under water.

**Components (elements) of remote sensing**

**A. Energy source or illumination**
- Supplies electromagnetic energy to the target.
- Passive systems use the sun; active systems (radar, LiDAR) provide their own.

**B. Radiation and the atmosphere**
- Energy passes through the atmosphere on the way to the target and back.
- Scattering and absorption by gases, dust and water vapour change the signal.

**C. Interaction with the target**
- The surface reflects, absorbs or emits energy depending on its type.
- Healthy vegetation reflects strongly in near-infrared, and water absorbs it.

**D. Recording of energy by the sensor**
- The sensor (camera, scanner or radar) collects and records the energy.
- It is carried on a platform such as a satellite, aircraft or drone.

**E. Transmission, reception and processing**
- Data is sent to a ground station, then corrected and converted to images.

**F. Interpretation and analysis**
- The image is interpreted visually or classified by computer into themes such as forest, water and urban.

**G. Application**
- The information is used to solve a problem, such as monitoring crops or mapping floods.

**Diagram:** draw the sun (A) sending energy through the atmosphere (B) to the target (C), reflected back to a satellite sensor (D), then down to a ground station (E) and to an analyst (F, G). The remote sensing diagram above shows the passive and active routes.

**Types of resolution**
- Spatial (pixel size), spectral (number of bands), temporal (revisit time) and radiometric (sensitivity).

**Advantages**
- Covers large and remote areas, repeated over time, and is cost effective.

**Limitations**
- Cloud cover, data processing needs and ground checking requirements.

**Platforms and sensors**
- Platforms: satellites (Landsat, Sentinel), aircraft and drones.
- Sensors: optical cameras, multispectral scanners, thermal sensors and radar.

**Applications:** land cover mapping, crop monitoring, flood and landslide mapping, forest change and urban growth.

Conclusion: remote sensing is a chain from energy source to application, and a weakness at any step reduces the quality of the final information.`),

q("How do you understand Earth Feature? Explain how GIS represents the earth features.",
`An earth feature is any object or phenomenon on or near the earth's surface that can be identified, named and located. Features may be natural, such as rivers, mountains and forests, or human-made, such as roads, buildings and boundaries.

The real world is too complex to store in full, so a GIS stores a simplified model of it. Each feature is recorded with its position, shape and descriptive information, called attributes.

**Example:** a school is an earth feature with a location (coordinates) and attributes such as name, number of students and type.

**Types of earth features**
- **Discrete features:** distinct, with clear edges, such as buildings, roads and wards.
- **Continuous features (fields):** vary smoothly with a value everywhere, such as elevation, temperature and rainfall.

**How GIS represents earth features**

**1. Vector representation (for discrete features)**
- **Point:** a single coordinate pair for small features, such as wells and schools.
- **Line:** a series of connected points for linear features, such as roads and rivers.
- **Polygon:** a closed area for features with boundaries, such as lakes, parcels and districts.
- Attributes are stored in a table linked to each feature.

**2. Raster representation (for continuous features)**
- The area is divided into a grid of cells, and each cell holds one value.
- Used for elevation models, satellite images and rainfall surfaces.

**3. Other models**
- **TIN (triangulated irregular network):** triangles formed from points to model terrain surfaces.
- **Network model:** lines and nodes with connectivity for roads and pipelines.
- **3D and time models** for buildings and change.

| Earth feature | Representation |
|---|---|
| Well | Point |
| River | Line |
| Lake | Polygon |
| Elevation | Raster / TIN |
| Road network | Line network |

**Scale effect:** the same feature may change type with scale. A city is a point on a world map, but a polygon on a district map.

**Layers:** features of the same theme are grouped into a layer, and layers are stacked to form a map.

**Illustration:** a real landscape (river, village, field) beside the same area as points, a line, polygons and a grid.

**Why simplification is needed**
- Real features have endless detail, so a GIS keeps only what the purpose needs.
- The choice of model affects accuracy, storage size and the analysis that can be done.

**Attributes:** each feature carries fields such as name, type, area and date, so that it can be queried and classified.

Conclusion: GIS represents earth features as vector objects or raster fields, plus attributes, choosing the model that suits the type of feature and the purpose.`),

q("What is geocoding? Explain spatial analysis with an example.",
`Geocoding is the process of converting a textual description of a place, usually an address, into geographic coordinates (latitude and longitude) so that it can be shown on a map.

It became common as organisations wanted to map customer lists, patient records and emergency calls. It depends on a reference dataset, such as a street layer with address ranges or a list of place names.

**Example:** the address "Ward 5, Baneshwor" is geocoded into a point that is placed on the city map.

**Geocoding process**
1. **Prepare address data** and clean spelling and format.
2. **Parse and standardize** the address into parts (street, ward, number).
3. **Match** each address with the reference layer.
4. **Estimate the position,** for example by interpolating a house number along a street segment.
5. **Output** a point layer, with a match score for each record.
6. **Review** unmatched records manually.

**Reverse geocoding** converts coordinates back into an address.

**Uses:** emergency dispatch, delivery routing, mapping customers and disease cases.

**Spatial analysis**

Spatial analysis is the group of techniques used to study the locations, patterns and relationships of features, to turn spatial data into useful information.

**Types**
- **Query and measurement:** find features by attribute or location and measure length and area.
- **Overlay:** combine layers to find common areas.
- **Buffer and proximity:** zones around features.
- **Network analysis:** shortest path and service areas.
- **Surface analysis:** slope, aspect and viewshed.
- **Interpolation:** estimate values at unsampled places.

**Example (site selection for a new school)**
1. Collect layers: population, roads, existing schools, land use.
2. Buffer existing schools by 1 km to find areas not served.
3. Buffer main roads by 500 m for access.
4. Overlay: select vacant land that is in the unserved area and within the road buffer.
5. Rank the candidate parcels by population nearby.
6. Make a map of the best sites for a decision.

| Step | Tool |
|---|---|
| Unserved area | Buffer, erase |
| Access | Buffer |
| Candidate land | Overlay (intersect) |
| Ranking | Statistics |

**Accuracy of geocoding:** results depend on the quality of the reference data. Rural addresses in Nepal often lack street names, so ward and place names or GPS points are used instead.

**Result of analysis:** maps, tables and charts that support decisions.

Conclusion: geocoding places records on the map, and spatial analysis then uses those locations to find patterns and support decisions.`),

q("What are main sources of GIS Data? Explain the various methods of data capture in GIS.",
`GIS data is the raw material of every project, and it comes from many sources. Choosing the right source affects the cost, accuracy and age of the final map.

Data can be collected newly, converted from existing maps, or obtained ready-made from other organisations. Each approach needs checking for scale, projection and quality.

**Example:** a municipal GIS combines GPS points of water taps, a digitized ward map and census tables from the statistics office.

**Main sources of GIS data**
- **Field surveys and GPS:** direct measurement on the ground.
- **Remote sensing:** satellite images, aerial photographs and drone images.
- **Existing paper maps:** topographic, cadastral and land-use maps.
- **Statistical and census data:** population and economic tables.
- **Existing digital data:** from agencies, geoportals and open sources such as OpenStreetMap.
- **Crowd-sourced and sensor data:** volunteered mapping, mobile apps and IoT sensors.

**Methods of data capture**

**1. Manual digitizing**
- Tracing features from a map fixed on a digitizing tablet with a cursor.
- Slow but accurate for small jobs.

**2. On-screen (heads-up) digitizing**
- Tracing features on a scanned map or image displayed on the screen.
- The most common method today.

**3. Scanning**
- Converting paper maps into raster images, which are then georeferenced.
- Followed by vectorization to extract features.

**4. Automatic vectorization**
- Software converts the raster into lines and polygons.
- Needs clean source maps and manual editing.

**5. GPS and field survey**
- Coordinates of points, tracks and boundaries are recorded with a receiver, with attributes entered on site.

**6. Remote sensing and photogrammetry**
- Features are extracted from images, and stereo photographs give elevation and 3D data.

**7. Data transfer**
- Importing and converting existing digital files, with reprojection.

**8. Geocoding and keyboard entry**
- Addresses become points, and attribute tables are typed in or imported.

| Method | Output | Suited to |
|---|---|---|
| Digitizing | Vector | Paper maps |
| Scanning | Raster | Archiving maps |
| GPS | Points, lines | Field data |
| Remote sensing | Raster | Large areas |
| Data transfer | Any | Existing data |

**Quality checks:** check scale, projection, errors and metadata after capture.

**Choosing a method:** consider the budget, the accuracy needed, the scale of the source, the time available and the format required (vector or raster).

**Common errors:** digitizing slips, scanner distortion and a wrong projection, which must be corrected before analysis.

Conclusion: the best data capture method depends on the cost, accuracy needs and source available, and many projects combine several of them.`),

q("What is projection? What are three basic techniques used to create a projection. Explain.",
`A map projection is a mathematical method of transforming the curved surface of the earth onto a flat surface. Because a sphere cannot be flattened without stretching or tearing, every projection distorts shape, area, distance or direction in some way.

Projections are needed because paper maps and screens are flat, while the earth is nearly a sphere. The coordinates are first calculated on an ellipsoid and a datum, and then converted into flat x, y values by projection equations.

**Example:** UTM is used for topographic maps, and Albers is used when areas must be compared correctly.

**Three basic techniques (developable surfaces)**

The earth is projected onto a surface that can be unrolled flat without distortion. The three basic surfaces are the cylinder, the cone and the plane.

**1. Cylindrical projection**
- A cylinder is wrapped around the globe, and points are projected onto it, then the cylinder is unrolled.
- Scale is true along the line of contact (usually the equator).
- Examples: Mercator, Transverse Mercator, UTM.
- Suits world maps and maps of regions along a meridian.

**2. Conic projection**
- A cone is placed over the globe like a hat, and is unrolled to a fan shape.
- Scale is true along one (tangent) or two (secant) standard parallels.
- Examples: Albers equal-area conic, Lambert conformal conic.
- Suits mid-latitude areas that extend east-west.

**3. Planar (azimuthal) projection**
- A flat plane touches the globe at one point, and features are projected onto it.
- Direction from the centre is true.
- Examples: polar stereographic, orthographic.
- Suits polar regions and air route maps.

**Variations**
- **Contact:** tangent (touching) or secant (cutting through the globe), which reduces distortion.
- **Aspect:** normal, transverse or oblique orientation of the surface.

**Illustration:** the projection diagram above shows a globe with a cylinder, a cone and a plane.

| Technique | Surface | Best for | Example |
|---|---|---|---|
| Cylindrical | Cylinder | World, tropics | Mercator, UTM |
| Conic | Cone | Mid-latitudes | Albers, Lambert |
| Planar | Plane | Poles | Stereographic |

**Properties preserved:** conformal (shape), equal-area (area), equidistant (distance).

**Distortion types:** shape (angles), area, distance and direction. No flat map can keep all four correct.

**Selecting a projection:** use conformal for navigation, equal-area for statistics and a zone system such as UTM for accurate local measurement.

Conclusion: the three techniques give the basic families of projection, and choosing among them depends on the shape, location and purpose of the map.`),

q("Write short notes on general concepts in GIS.",
`GIS is a broad subject, and a few core concepts underlie everything done in it. The notes below summarise those general concepts.

**1. GIS and its components**
- A system to capture, store, analyse and display geographic data.
- Five components: hardware, software, data, people and methods.

**2. Spatial and attribute data**
- Spatial data tells where a feature is; attribute data tells what it is.
- The two are linked so a map can be queried by either.

**3. Layers**
- Data of one theme (roads, rivers, land use) is held in a separate layer.
- Layers are stacked and combined in analysis.

**4. Data models**
- **Vector:** points, lines and polygons for discrete features.
- **Raster:** a grid of cells for continuous surfaces.

**5. Coordinate system and projection**
- A coordinate system gives locations a reference, either geographic (latitude, longitude) or projected (x, y in metres).
- A projection converts the curved earth to a flat map and always causes some distortion.

**6. Scale and resolution**
- Scale is the ratio between map and ground distance.
- Resolution is the smallest detail a dataset can show, such as the pixel size.

**7. Georeferencing and digitizing**
- Georeferencing gives real-world coordinates to a scanned map.
- Digitizing converts features into vector data.

**8. Spatial analysis**
- Query, overlay, buffer, network and surface analysis turn data into information.

**9. Data quality and metadata**
- Accuracy, precision and completeness affect reliability.
- Metadata describes the source, date, accuracy and format of a dataset.

**10. Applications**
- Urban planning, agriculture, forestry, health, transport and disaster management.

**Example:** to find suitable land for a hospital, a planner overlays land use, roads and population layers, which are in the same projection, and buffers existing hospitals.

| Concept | Key idea |
|---|---|
| Layer | One theme per file |
| Vector/Raster | Objects vs fields |
| Projection | Flat map from round earth |
| Metadata | Data about data |

**11. Topology**
- Records connectivity, adjacency and containment between features.
- Helps detect errors and speeds up network and neighbour analysis.

**12. Remote sensing and GPS**
- Remote sensing gives images of large areas, and GPS gives accurate ground positions.
- Both supply data to GIS.

**13. Open GIS**
- Free software, open data and open standards for sharing and interoperability.

Conclusion: these concepts form the foundation, and understanding them helps in learning all of the advanced topics in GIS.`),
  ]}],
};
