const q = (text, answer) => ({ text, answer });

export const gisShort = [
q("How does open source GIS data and open source software play a significant role in spatial data analysis? Explain.",
`**Meaning:** Open source GIS software has freely available source code that anyone can use, study and change. Open source GIS data is spatial data that anyone can reuse freely.

**Role in spatial data analysis**
- **Low cost:** no licence fee, so students, municipalities and small organisations can do real analysis.
- **Complete toolset:** QGIS and GRASS GIS handle editing, overlay, buffer and raster analysis, while PostGIS stores and queries spatial data in a database.
- **Free data:** OpenStreetMap (roads, buildings), SRTM (elevation), and Landsat and Sentinel (imagery) give ready inputs.
- **Customisation:** users can write plugins or Python scripts for their own needs.
- **Interoperability:** OGC standards (WMS, WFS, GeoJSON) let different tools share data.
- **Community support:** forums, tutorials and frequent updates help beginners.
- **Web mapping:** GeoServer, Leaflet and OpenLayers publish maps online.

**Example workflow**
1. Download roads from OpenStreetMap and a DEM from SRTM.
2. Load them in QGIS and clip to the study area.
3. Calculate slope from the DEM and buffer the roads by 200 m.
4. Overlay both to find gentle-slope land near roads.
5. Publish the result through GeoServer.

**Limitations**
- Open data quality and completeness can vary, so check it first.
- Support is community-based, not guaranteed.

**Conclusion:** open source software and open data make spatial analysis affordable, flexible and shareable, which is especially useful in developing countries.`),

q("Explain the major components of SDI.",
`**Definition:** A Spatial Data Infrastructure (SDI) is a framework of data, technology, standards, policies and people that helps spatial data to be found, shared and used by many organisations, so that data is not collected twice.

**Major components**

**1. Data**
- Fundamental (framework) datasets such as boundaries, roads, rivers, elevation and land use.
- Example: a national ward boundary layer used by health, education and planning offices.

**2. Metadata**
- Data about data: title, producer, date, coordinate system, accuracy, format and access rules.
- It lets users find a dataset and decide if it fits their purpose.

**3. Standards**
- Common formats and service rules, such as OGC standards (WMS, WFS) and ISO 19115 for metadata.
- They make data from different agencies work together.

**4. Access network (clearinghouse / geoportal)**
- Websites and services where data is searched, viewed and downloaded.
- Example: a national geoportal with a catalogue and a map viewer.

**5. Policies and institutional framework**
- Rules for data ownership, pricing, privacy, sharing and legal responsibility.
- A coordinating agency leads the SDI.

**6. People**
- Data producers, managers, trainers and users who build and maintain the system.

**Process (how they work together)**
1. Agencies produce data using common standards.
2. They describe it with metadata.
3. They publish it through the clearinghouse.
4. Users search, access and apply it.

**Benefits:** less duplication, cost saving, better decisions and easier data sharing.

**Conclusion:** an SDI works only when all six components operate together.`),

q("Explain spatial interpolation techniques.",
`**Definition:** Spatial interpolation estimates values at **unsampled locations** from known sample points, such as rainfall or elevation. It is based on Tobler's law: nearby places are more alike than distant ones.

**Process**
1. Collect sample points with values.
2. Choose a method and its parameters.
3. Estimate a value for every cell of the output grid.
4. Check accuracy with test points.

**Types**
- **IDW (Inverse Distance Weighting):** nearer points get more weight, using weight = 1 / dᵖ.
- **Spline:** fits a smooth curved surface through the points. It suits gently changing surfaces.
- **Kriging:** a geostatistical method that uses a variogram. It also gives an estimate of error.
- **Trend surface:** fits one polynomial surface over the whole area.
- **Thiessen polygons:** each location takes the value of its nearest point.
- **TIN:** joins points into triangles and interpolates linearly on each one.

**Example (IDW, p = 2)**
- Point A = 10 at distance 2, point B = 20 at distance 4
- Weights: 1/4 = 0.25 and 1/16 = 0.0625
- Estimate = (0.25 × 10 + 0.0625 × 20) / (0.25 + 0.0625) = 3.75 / 0.3125 = **12**

**Exact vs inexact:** IDW and Kriging usually pass through the sample values (exact); trend surface does not (inexact).

**Conclusion:** the choice depends on the data. IDW is simple, Kriging is statistically strongest, and Spline gives smooth surfaces.`),

q("How geo-referencing is carried out? How is it different from digitization?",
`**Georeferencing (3 marks)**
Assigning real-world coordinates to a scanned map or image so that it lines up with other GIS layers.

**Process**
1. Load the raster (scanned map or aerial image).
2. Select **ground control points (GCPs)**: clear features such as road crossings whose true coordinates are known from a reference map or GNSS.
3. Enter the coordinates for each GCP. Spread them evenly, and use more than the minimum (at least 3 for a first-order transformation).
4. Choose a transformation: affine (first order), polynomial (second order or higher) or spline.
5. Check the **RMS error**. If it is high, remove or correct bad GCPs.
6. Resample the image (nearest neighbour, bilinear or cubic) and save it with the coordinate system.

**Example:** a scanned ward map with four known road junctions. After georeferencing with RMS error under one pixel, it overlays correctly on the OpenStreetMap roads.

**Difference from digitization (2 marks)**

| | Georeferencing | Digitization |
|---|---|---|
| Purpose | Gives coordinates to a raster | Converts map features into vector data |
| Input | Scanned map or image | A georeferenced raster or paper map |
| Output | A positioned raster | Points, lines and polygons with attributes |
| Main tool | Control points and transformation | Tracing with mouse or tablet |
| Order | Done first | Done after georeferencing |

**Conclusion:** georeferencing makes the image location-correct; digitization then extracts usable vector features from it.`),

q("Explain the concept of geographic phenomena and data modeling.",
`**Geographic phenomenon:** anything of interest that can be **named, located in space and time, and described**. Examples: a river, a landslide, temperature, population.

**Two views of phenomena**

| | Fields | Objects |
|---|---|---|
| Nature | Continuous, a value at every location | Discrete, with clear boundaries |
| Examples | Temperature, elevation, rainfall | Buildings, roads, wards |
| Usual model | Raster | Vector |

**Data modeling:** the process of representing real-world phenomena in a form a computer can store and analyse. It goes through three levels:
1. **Conceptual model:** what exists and how things relate, for example "a school lies in a ward". It is independent of software.
2. **Logical model:** the data structure used, such as vector (points, lines, polygons), raster (grid cells), or TIN.
3. **Physical model:** how files and tables are stored, for example shapefile, GeoTIFF or geodatabase.

**Process (from real world to database)**
1. Observe the real-world phenomenon.
2. Decide whether it is a field or an object.
3. Select a data model and scale.
4. Define attributes and relationships.
5. Store it in a database.

**Example:** a hospital is an object, so it is stored as a point with attributes (name, beds). The temperature of the same city is a field, so it is stored as a raster.

**Note:** modelling is always a simplification, so choice of model affects accuracy and analysis.

**Conclusion:** understanding the type of phenomenon helps select the right data model, which makes later analysis correct.`),

q("What is map projection? Explain how it works in GIS.",
`**Definition (2 marks):** A map projection is a mathematical method of transforming the curved surface of the earth onto a flat surface. Because a sphere cannot be flattened without stretching or tearing, **every projection causes some distortion** of shape, area, distance or direction.

**How it works in GIS (3 marks)**

**Process**
1. The earth is first approximated by an **ellipsoid** (for example WGS 84) with a **datum**.
2. Latitude and longitude (angular, in degrees) are converted by projection equations into planar x, y coordinates (in metres).
3. The earth's shape is projected onto a developable surface: a **cylinder, cone or plane**.
4. GIS software stores the coordinate system with the layer. When layers differ, GIS **reprojects** them on the fly so they overlay correctly.

**Classification**
- By surface: cylindrical (Mercator, UTM), conic (Albers, Lambert), planar or azimuthal.
- By property preserved:
  - **Conformal** keeps shape (Mercator, Lambert conformal conic).
  - **Equal-area** keeps area (Albers).
  - **Equidistant** keeps distance along certain lines.

**Examples**
- **UTM:** divides the earth into 6° zones; Nepal falls in zones 44N and 45N.
- **Modified UTM:** the national system used in Nepal, with three zones.

**Choosing a projection:** use equal-area for area statistics, conformal for navigation and large-scale mapping, and a local projection for accurate distance measurements.

**Conclusion:** projections let a GIS present the round earth as a flat map, and choosing the right one reduces error.`),

q("Explain different functions of GIS.",
`**Definition:** The functions of GIS are the main tasks it performs on spatial data, from collecting it to presenting results.

**1. Data capture and input**
- Sources: digitizing, scanning, GNSS, remote sensing and field surveys.
- Example: tracing roads from satellite imagery.

**2. Data storage and management**
- Keeps spatial and attribute data in a database, such as a geodatabase or PostGIS.
- Supports editing, updating and security.

**3. Data manipulation and preparation**
- Includes editing, format conversion, reprojection, clipping and merging layers.
- Example: reprojecting a shapefile to UTM.

**4. Query**
- **Attribute query:** find wards with population above 10,000.
- **Spatial query:** find schools within 500 m of a river.

**5. Spatial analysis**
- **Overlay:** combine layers to find suitable land.
- **Buffer:** create zones around features.
- **Network analysis:** find the shortest route.
- **Surface analysis:** slope, aspect, viewshed.
- **Interpolation:** estimate values between samples.

**6. Visualization and output**
- Produces maps, charts, tables, reports and 3D views.
- Example: a thematic map of population density with legend and scale.

**Process (how functions connect)**
1. Capture data.
2. Store and prepare it.
3. Query and analyse.
4. Present the results.

**Conclusion:** these functions together turn raw spatial data into useful information for decisions.`),

q("How python script tools can be used in GIS? Explain with an example.",
`**Meaning:** Python is the main scripting language in GIS. It can automate tasks, run tools in batches and create custom tools. **ArcPy** is used in ArcGIS, and **PyQGIS** in QGIS.

**Uses of Python in GIS**
- **Automation:** repeat the same task on hundreds of layers.
- **Batch processing:** convert, clip or reproject many files at once.
- **Custom tools:** build a script tool with its own input form (parameters).
- **Data analysis:** combine GIS with libraries such as NumPy, pandas, GeoPandas and Matplotlib.
- **Workflows:** link with Model Builder and schedule tasks.

**Process of creating a script tool**
1. Write the Python script using ArcPy or PyQGIS.
2. Define the inputs and outputs as parameters.
3. Add the script as a tool in a toolbox.
4. Run it from the tool dialog, Python window or command line.

**Example: buffer all rivers by 100 m (ArcPy)**

    import arcpy
    arcpy.env.workspace = r"C:/data"
    rivers = arcpy.GetParameterAsText(0)
    output = arcpy.GetParameterAsText(1)
    arcpy.analysis.Buffer(rivers, output, "100 Meters")
    arcpy.AddMessage("Buffer completed")

**Explanation:** the script sets the working folder, reads the river layer and output name from the tool form, runs the Buffer tool and prints a message.

**In QGIS:** the same task can be run with PyQGIS using the processing module in the Python console.

**Benefits**
- Saves time and avoids manual mistakes.
- Results are repeatable.
- Free and easy to learn.

**Limitation:** ArcPy requires an ArcGIS licence.

**Conclusion:** Python makes GIS work faster and repeatable, and allows users to build their own tools.`),

q("Write short notes on: a) Metadata b) Thematic map",
`**a) Metadata (2.5 marks)**
- **Meaning:** data about data. It describes the content, quality and condition of a dataset.
- **Main contents:**
  - Identification: title, abstract, producer, date.
  - Spatial reference: coordinate system, datum, projection, extent.
  - Quality: accuracy, completeness, lineage (source and processing).
  - Attributes: field names and meanings.
  - Distribution: format, contact, access and use limits.
- **Importance:**
  - Helps users find the right dataset in a clearinghouse.
  - Shows if the data is suitable and reliable.
  - Avoids duplicate data collection.
- **Standard:** ISO 19115 and FGDC are widely used.
- **Example:** metadata of a land-use layer says it was made in 2080 from Sentinel-2 imagery, in UTM 45N, with 85% accuracy.

**b) Thematic map (2.5 marks)**
- **Meaning:** a map that shows **one theme or subject** (population, rainfall, land use) over a simple base map.
- **Types:**
  - **Choropleth:** areas shaded by value, such as population density by district.
  - **Dot density:** dots show the amount, each dot equals a number.
  - **Proportional symbol:** symbol size shows the quantity.
  - **Isoline:** lines join places with equal values, such as contours.
- **Process of making one:**
  1. Choose the theme and data.
  2. Classify values into classes.
  3. Select colours and symbols.
  4. Add title, legend, scale and north arrow.
- **Example:** a choropleth map of literacy rate by district, with darker colour for higher rates.
- **Contrast:** a topographic (general) map shows many features, while a thematic map focuses on one.`),
];
