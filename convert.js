const { GeoPackageAPI } = require('@ngageoint/geopackage');
const fs = require('fs');

async function convertGeoPackageToGeoJSON(geoPackagePath, geoJSONPath) {
    let geoPackage;
    try {
        geoPackage = await GeoPackageAPI.open(geoPackagePath);
        const featureTables = geoPackage.getFeatureTables();

        if (featureTables.length === 0) {
            console.log('No feature tables found in the GeoPackage file.');
            return;
        }

        const features = [];
        const geoJSONResultSet = geoPackage.queryForGeoJSONFeatures(featureTables[0]);
        for (const feature of geoJSONResultSet) {
            features.push(feature);
        }
        geoJSONResultSet.close();

        const geoJSON = {
            type: 'FeatureCollection',
            features: features
        };

        fs.writeFileSync(geoJSONPath, JSON.stringify(geoJSON));
        console.log(`Successfully converted ${geoPackagePath} to ${geoJSONPath}`);
    } catch (error) {
        console.error('Error converting GeoPackage to GeoJSON:', error);
    } finally {
        if (geoPackage) {
            geoPackage.close();
        }
    }
}

convertGeoPackageToGeoJSON('data/SubmarineCable.gpkg', 'public/SubmarineCable.geojson');
