const { GeoPackageAPI } = require('@ngageoint/geopackage');

async function inspectFeature(geoPackagePath) {
    try {
        const geoPackage = await GeoPackageAPI.open(geoPackagePath);
        const featureTables = geoPackage.getFeatureTables();

        if (featureTables.length === 0) {
            console.log('No feature tables found in the GeoPackage file.');
            return;
        }

        const featureDao = geoPackage.getFeatureDao(featureTables[0]);
        const allFeatures = featureDao.queryForAll();

        if (allFeatures.length > 0) {
            const feature = allFeatures[0];
            console.log('Feature object:', feature);
            console.log('Feature properties:', Object.keys(feature));
            console.log('Feature geometry:', feature.getGeometry());
        } else {
            console.log('No features found in the table.');
        }

    } catch (error) {
        console.error('Error inspecting feature:', error);
    }
}

inspectFeature('data/SubmarineCable.gpkg');