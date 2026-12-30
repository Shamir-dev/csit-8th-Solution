const q = (text, answer) => ({ text, answer });

export const gisLong = [
q("Explain different operations that can be used to perform raster analysis.",
`A raster is a grid of equal-sized cells, and every cell stores one value such as elevation, rainfall or a land-use class. Raster analysis uses these cell values to answer spatial questions. The operations are grouped by how many cells are used to calculate each output cell.

1. Local operations
• The output value of a cell depends only on the value of the same cell location in one or more input layers. They are also called cell-by-cell operations.
• Types: reclassification, arithmetic (add, subtract, multiply), relational (>, <, =), Boolean (AND, OR, NOT) and weighted overlay.
• Example: Suitability = Slope class + Soil class + Landuse class. A cell with slope class 3, soil class 2 and land-use class 1 gets the value 6.
• Uses: site selection, flood hazard index, change detection between two years.

2. Focal (neighbourhood) operations
• The output value depends on the cell itself and the cells around it, called the neighbourhood.
• Common neighbourhoods: rectangle (for example 3 × 3), circle, annulus (ring) and wedge.
• Statistics used: mean, sum, minimum, maximum, majority and range.
• Example, 3 × 3 mean filter: window values 2, 4, 6, 3, 5, 7, 4, 6, 8 give 45 / 9 = 5 for the centre cell.
• Uses: smoothing noisy images, slope, aspect, finding peaks and pits.

3. Zonal operations
• Cells are grouped into zones (cells with the same value or inside the same polygon) and one statistic is calculated for each zone.
• Example: mean elevation of each ward, or total rainfall of each watershed.
• Output: a summary table, or a layer in which every cell of a zone takes the zone value.

4. Global operations
• The output value of a cell may depend on all cells of the input raster.
• Euclidean distance: straight-line distance from every cell to the nearest source, such as the nearest road.
• Cost distance and least-cost path: distance weighted by a friction surface such as slope or land cover. It is used to route a road or pipeline.
• Viewshed: finds the cells visible from an observer point. Flow direction and flow accumulation for watersheds also belong here.

5. Supporting operations
• Resampling: changes the cell size using nearest neighbour (for classes), bilinear or cubic convolution (for continuous data).
• Mosaic: joins adjacent rasters into one. Clip: cuts a raster to the study area.
• Map algebra: combines all of the above in one expression, for example Suitable = (Slope < 15) AND (Landuse = 1) AND (Distance < 500).

Advantages of raster analysis
• Simple data structure and fast processing of continuous surfaces.
• Easy overlay and map algebra.
• Matches remote sensing images directly.

Limitations
• Large files at fine resolution.
• Results depend on the chosen cell size.
• Boundaries are less precise than in vector data.

Conclusion: local, focal, zonal and global operations together form map algebra, which lets a GIS user build models such as suitability, hazard and accessibility maps from raster layers.`),

q("Describe RS and GNSS. How RS and GNSS data can be integrated in GIS? What are its practical implications?",
`Remote sensing (RS) [4 marks together with GNSS]
• Remote sensing is the science of collecting information about the earth's surface without physical contact, using sensors on satellites, aircraft or drones.
• Working: the sun or the sensor emits energy, the energy interacts with the atmosphere and the ground, the sensor records the reflected or emitted energy, the data is sent to a ground station, and it is processed and interpreted.
• Passive sensors use sunlight (Landsat, Sentinel-2). Active sensors send their own signal (radar, LiDAR).
• Output is mostly raster imagery with spectral bands, a spatial resolution, a temporal resolution and a radiometric resolution.

GNSS (Global Navigation Satellite System)
• GNSS is the general name for satellite positioning systems: GPS (USA), GLONASS (Russia), Galileo (Europe), BeiDou (China) and regional systems such as NavIC.
• Segments: space segment (satellites), control segment (ground stations) and user segment (receivers).
• A receiver measures the travel time of signals from at least four satellites. It calculates its distance from each satellite and then finds latitude, longitude, height and time.
• Output is mostly points, lines and tracks. Accuracy ranges from metres (handheld) to centimetres (differential or RTK).

Integration of RS and GNSS data in GIS [3 marks]
1. Convert both datasets to the same datum and projection, for example WGS 84 / UTM Zone 45N for Nepal.
2. Collect GNSS ground control points at clear features such as road crossings and use them to georeference or orthorectify the RS image.
3. Use GNSS field samples as training and accuracy-check points for classifying the image into land-cover classes.
4. Digitize roads, buildings and rivers from the corrected image, and add GNSS points and tracks as separate layers.
5. Store all layers in one geodatabase with attributes and metadata, then perform overlay, buffer and other analysis.

Practical implications [3 marks]
• Applications: land use and land cover mapping, forest monitoring, agriculture and crop yield estimation, urban planning and municipal tax mapping, disaster response such as flood and landslide mapping, and utility and road asset mapping.
• Benefits: wide area coverage, repeated observation of the same place, better accuracy, faster map updating and less costly field work.
• Limitations: cloud cover blocks optical images, GNSS signals weaken under dense forest, tall buildings and in deep valleys, high-resolution data and receivers are costly, and trained people are needed.
• Differences in resolution, date and projection can cause mismatch, so quality checks are required.

Conclusion: RS gives the wide picture and GNSS gives accurate ground positions. When both are integrated in GIS, the result is more accurate, up-to-date and useful for planning in a country like Nepal with difficult terrain.`),

q("What is open concept in GIS? Explain web based GIS system. What are its uses?",
`Open concept in GIS [3 marks]
The open concept means that GIS software, data and standards are freely available, can be shared, and can work together without depending on one vendor.
• Open source software: the source code can be used, studied and changed freely. Examples: QGIS, GRASS GIS, PostGIS, GeoServer and MapServer.
• Open data: spatial data that anyone can reuse. Examples: OpenStreetMap, SRTM elevation data, Landsat and Sentinel imagery.
• Open standards: specifications by the Open Geospatial Consortium (OGC) such as WMS, WFS, WCS and GML, so that different systems can exchange data.
• Benefits: no licence cost, flexible customisation, strong community support and easy sharing.

Web based GIS [4 marks]
Web based GIS is a GIS in which data, maps and analysis tools are provided over the internet or an intranet, and users work through a web browser or mobile app without installing a full desktop GIS.

Architecture (client-server)
1. Client: the browser or mobile app displays the map and sends the user's requests (zoom, pan, query). Technologies: HTML, JavaScript, Leaflet, OpenLayers.
2. Web server: receives the HTTP request and passes it to the map server.
3. Map server / application server: GeoServer or ArcGIS Server processes the request, runs the spatial operation and prepares the map image or data.
4. Spatial database: PostGIS or a geodatabase stores spatial and attribute data.
5. The result returns to the client as a map image (WMS), feature data (WFS) or tiles.
Flow: Client → Web server → Map server → Database → Map server → Web server → Client.

Characteristics
• Platform independent and accessible anywhere with internet.
• Data is stored centrally, so everyone sees the latest version.
• Supports many users at the same time.
• Uses OGC standards for interoperability.

Limitations
• Needs a reliable internet connection.
• Analysis tools are usually less powerful than desktop GIS.
• Security and privacy of sensitive data must be handled.

Uses of web based GIS [3 marks]
• Online maps, navigation and route finding (Google Maps, OpenStreetMap).
• Disaster information, such as live flood, earthquake and landslide maps for quick response.
• Municipal and land services, such as property maps, tax information and ward-level planning shown to citizens.
• Utility management for electricity, water and telecom networks.
• Public health, such as mapping disease cases and health facilities.
• Public participation and data sharing, including crowd-sourced mapping.
• Business uses such as store location finding and delivery tracking.

Conclusion: open GIS makes spatial technology affordable for developing countries, and web based GIS puts maps and spatial information in the hands of ordinary users, improving decisions and transparency.`),
];
