var wms_layers = [];

var format_IrelandBoundary_0 = new ol.format.GeoJSON();
var features_IrelandBoundary_0 = format_IrelandBoundary_0.readFeatures(json_IrelandBoundary_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IrelandBoundary_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IrelandBoundary_0.addFeatures(features_IrelandBoundary_0);
var lyr_IrelandBoundary_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IrelandBoundary_0, 
                style: style_IrelandBoundary_0,
                popuplayertitle: 'Ireland Boundary',
                interactive: false,
                title: '<img src="styles/legend/IrelandBoundary_0.png" /> Ireland Boundary'
            });
var lyr_CourseDensity_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Course Density<br />\
    <img src="styles/legend/CourseDensity_1_0.png" /> 0.0000<br />\
    <img src="styles/legend/CourseDensity_1_1.png" /> 0.4451<br />\
    <img src="styles/legend/CourseDensity_1_2.png" /> 0.8902<br />\
    <img src="styles/legend/CourseDensity_1_3.png" /> 1.3353<br />\
    <img src="styles/legend/CourseDensity_1_4.png" /> 1.7804<br />\
    <img src="styles/legend/CourseDensity_1_5.png" /> 2.2255<br />\
    <img src="styles/legend/CourseDensity_1_6.png" /> 2.6707<br />\
    <img src="styles/legend/CourseDensity_1_7.png" /> 3.0815<br />\
    <img src="styles/legend/CourseDensity_1_8.png" /> 3.4239<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/CourseDensity_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1191700.353360, 6703074.643874, -647130.596362, 7428414.319097]
        })
    });
var format_SpecialProtectionAreaLayer_2 = new ol.format.GeoJSON();
var features_SpecialProtectionAreaLayer_2 = format_SpecialProtectionAreaLayer_2.readFeatures(json_SpecialProtectionAreaLayer_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SpecialProtectionAreaLayer_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpecialProtectionAreaLayer_2.addFeatures(features_SpecialProtectionAreaLayer_2);
var lyr_SpecialProtectionAreaLayer_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpecialProtectionAreaLayer_2, 
                style: style_SpecialProtectionAreaLayer_2,
                popuplayertitle: 'Special Protection Area Layer ',
                interactive: true,
                title: '<img src="styles/legend/SpecialProtectionAreaLayer_2.png" /> Special Protection Area Layer '
            });
var format_SpecialAreaofConservationLayer_3 = new ol.format.GeoJSON();
var features_SpecialAreaofConservationLayer_3 = format_SpecialAreaofConservationLayer_3.readFeatures(json_SpecialAreaofConservationLayer_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SpecialAreaofConservationLayer_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpecialAreaofConservationLayer_3.addFeatures(features_SpecialAreaofConservationLayer_3);
var lyr_SpecialAreaofConservationLayer_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpecialAreaofConservationLayer_3, 
                style: style_SpecialAreaofConservationLayer_3,
                popuplayertitle: 'Special Area of Conservation Layer ',
                interactive: true,
                title: '<img src="styles/legend/SpecialAreaofConservationLayer_3.png" /> Special Area of Conservation Layer '
            });
var format_GolfCoursePolygonLayer_4 = new ol.format.GeoJSON();
var features_GolfCoursePolygonLayer_4 = format_GolfCoursePolygonLayer_4.readFeatures(json_GolfCoursePolygonLayer_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GolfCoursePolygonLayer_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GolfCoursePolygonLayer_4.addFeatures(features_GolfCoursePolygonLayer_4);
var lyr_GolfCoursePolygonLayer_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GolfCoursePolygonLayer_4, 
                style: style_GolfCoursePolygonLayer_4,
                popuplayertitle: 'Golf Course Polygon Layer',
                interactive: true,
                title: '<img src="styles/legend/GolfCoursePolygonLayer_4.png" /> Golf Course Polygon Layer'
            });
var format_GolfCoursePointLayer_5 = new ol.format.GeoJSON();
var features_GolfCoursePointLayer_5 = format_GolfCoursePointLayer_5.readFeatures(json_GolfCoursePointLayer_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GolfCoursePointLayer_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GolfCoursePointLayer_5.addFeatures(features_GolfCoursePointLayer_5);
var lyr_GolfCoursePointLayer_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GolfCoursePointLayer_5,
maxResolution:28004.466152261964,
 minResolution:28.00446615226196,

                style: style_GolfCoursePointLayer_5,
                popuplayertitle: 'Golf Course Point Layer',
                interactive: true,
    title: 'Golf Course Point Layer<br />\
    <img src="styles/legend/GolfCoursePointLayer_5_0.png" /> Heathland<br />\
    <img src="styles/legend/GolfCoursePointLayer_5_1.png" /> Links<br />\
    <img src="styles/legend/GolfCoursePointLayer_5_2.png" /> Parkland<br />\
    <img src="styles/legend/GolfCoursePointLayer_5_3.png" /> Upland<br />' });

lyr_IrelandBoundary_0.setVisible(true);lyr_CourseDensity_1.setVisible(false);lyr_SpecialProtectionAreaLayer_2.setVisible(false);lyr_SpecialAreaofConservationLayer_3.setVisible(false);lyr_GolfCoursePolygonLayer_4.setVisible(true);lyr_GolfCoursePointLayer_5.setVisible(true);
var layersList = [lyr_IrelandBoundary_0,lyr_CourseDensity_1,lyr_SpecialProtectionAreaLayer_2,lyr_SpecialAreaofConservationLayer_3,lyr_GolfCoursePolygonLayer_4,lyr_GolfCoursePointLayer_5];
lyr_IrelandBoundary_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ED_ID': 'ED_ID', 'ED_ENGLISH': 'ED_ENGLISH', 'ED_GAEILGE': 'ED_GAEILGE', 'COUNTY': 'COUNTY', 'CONTAE': 'CONTAE', 'PROVINCE': 'PROVINCE', 'CENTROID_X': 'CENTROID_X', 'CENTROID_Y': 'CENTROID_Y', 'GUID_': 'GUID_', 'CSOED_3409': 'CSOED_3409', 'OSIED_3441': 'OSIED_3441', 'CSOED_34_1': 'CSOED_34_1', 'GEOGID': 'GEOGID', 'T1_1AGETM': 'T1_1AGETM', 'T1_1AGETF': 'T1_1AGETF', 'T1_1AGETT': 'T1_1AGETT', 'T6_8_O': 'T6_8_O', 'T6_8_TA': 'T6_8_TA', 'T6_8_UHH': 'T6_8_UHH', 'T6_8_OVD': 'T6_8_OVD', 'T6_8_T': 'T6_8_T', 'EDarea': 'EDarea', });
lyr_SpecialProtectionAreaLayer_2.set('fieldAliases', {'SITECODE': 'SITECODE', 'SITE_NAME': 'SITE_NAME', 'VERSION': 'VERSION', 'COUNTY': 'COUNTY', 'HA': 'HA', 'Source_CRS': 'Source_CRS', 'SourcScale': 'SourcScale', 'URL': 'URL', });
lyr_SpecialAreaofConservationLayer_3.set('fieldAliases', {'SITECODE': 'SITECODE', 'SITE_NAME': 'SITE_NAME', 'VERSION': 'VERSION', 'COUNTY': 'COUNTY', 'HA': 'HA', 'Source_CRS': 'Source_CRS', 'SourcScale': 'SourcScale', 'URL': 'URL', });
lyr_GolfCoursePolygonLayer_4.set('fieldAliases', {'fid': 'fid', 'leisure': 'leisure', 'name': 'Course', 'Area_ha': 'Area_ha', 'Size': 'Size', 'Overlap_ha': 'Overlap_ha', 'Top 100 Go': 'Top 100 Course', 'distance': 'Distance to coast (Km)', 'Distance f': 'Distance f', '_mean': 'Average slope ', '_max': '_max', 'Class Desc': 'Main Land Cover', 'Elev_mean': 'Average Elevation', 'Category o': 'Course Type', 'COUNTY': 'COUNTY', 'TownURBAN_': 'Nearest town', 'TownT1_1AG': 'TownT1_1AG', 'distance_2': 'distance_2', 'Town_km': 'Town_km', 'sum': 'sum', 'Pop_10km': 'Pop_10km', 'SAC_ITM_20': 'SAC_ITM_20', 'SAC_ITM__1': 'SAC_ITM__1', 'SPA_ITM_20': 'SPA_ITM_20', 'SPA_ITM__1': 'SPA_ITM__1', 'In_SAC': 'In SAC', 'In_SPA': 'In SPA', 'CLASS_PT': 'Public Transport Access', 'departur_2': 'departur_2', '_15T1_1AGE': '_15T1_1AGE', '_15name_2_': '_15name_2_', '_15DMND_15': '_15DMND_15', '_30T1_1AGE': 'People within 30-minute Drive', '_30name_co': 'Course', '_30DMDN_30': '_30DMDN_30', '_60name_co': '_60name_co', '_60T1_1AGE': '_60T1_1AGE', '_60DMND_60': '_60DMND_60', 'S-Access': 'S-Access', 'S_Quiet': 'Quietness Score', 'S_PT': 'Public Transport Score', 's_cover': 'Land Cover Score', 'S_Env': 'Environmental Score', 'MCE_Bal': 'MCE_Bal', 'MCE_Conv': 'MCE_Conv', 'MCE_nocar': 'MCE_nocar', });
lyr_GolfCoursePointLayer_5.set('fieldAliases', {'fid': 'fid', 'leisure': 'leisure', 'name': 'Course Name ', 'Area_ha': 'Area_ha', 'Size': 'Size', 'Overlap_ha': 'Overlap_ha', 'Top 100 Go': 'Top 100 Go', 'distance': 'distance', 'Distance f': 'Distance f', '_mean': '_mean', '_max': '_max', 'Class Desc': 'Class Desc', 'Elev_mean': 'Elev_mean', 'Category o': 'Category o', 'COUNTY': 'COUNTY', 'TownURBAN_': 'TownURBAN_', 'TownT1_1AG': 'TownT1_1AG', 'distance_2': 'distance_2', 'Town_km': 'Town_km', 'sum': 'sum', 'Pop_10km': 'Pop_10km', 'SAC_ITM_20': 'SAC_ITM_20', 'SAC_ITM__1': 'SAC_ITM__1', 'SPA_ITM_20': 'SPA_ITM_20', 'SPA_ITM__1': 'SPA_ITM__1', 'In_SAC': 'In_SAC', 'In_SPA': 'In_SPA', });
lyr_IrelandBoundary_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'ED_ID': 'TextEdit', 'ED_ENGLISH': 'TextEdit', 'ED_GAEILGE': 'TextEdit', 'COUNTY': 'TextEdit', 'CONTAE': 'TextEdit', 'PROVINCE': 'TextEdit', 'CENTROID_X': 'TextEdit', 'CENTROID_Y': 'TextEdit', 'GUID_': 'TextEdit', 'CSOED_3409': 'TextEdit', 'OSIED_3441': 'TextEdit', 'CSOED_34_1': 'TextEdit', 'GEOGID': 'TextEdit', 'T1_1AGETM': 'TextEdit', 'T1_1AGETF': 'TextEdit', 'T1_1AGETT': 'TextEdit', 'T6_8_O': 'TextEdit', 'T6_8_TA': 'TextEdit', 'T6_8_UHH': 'TextEdit', 'T6_8_OVD': 'TextEdit', 'T6_8_T': 'TextEdit', 'EDarea': 'TextEdit', });
lyr_SpecialProtectionAreaLayer_2.set('fieldImages', {'SITECODE': '', 'SITE_NAME': '', 'VERSION': '', 'COUNTY': '', 'HA': '', 'Source_CRS': '', 'SourcScale': '', 'URL': '', });
lyr_SpecialAreaofConservationLayer_3.set('fieldImages', {'SITECODE': 'TextEdit', 'SITE_NAME': 'TextEdit', 'VERSION': 'TextEdit', 'COUNTY': 'TextEdit', 'HA': 'TextEdit', 'Source_CRS': 'TextEdit', 'SourcScale': 'TextEdit', 'URL': 'TextEdit', });
lyr_GolfCoursePolygonLayer_4.set('fieldImages', {'fid': 'Hidden', 'leisure': 'Hidden', 'name': 'TextEdit', 'Area_ha': 'Hidden', 'Size': 'TextEdit', 'Overlap_ha': 'Hidden', 'Top 100 Go': 'TextEdit', 'distance': 'TextEdit', 'Distance f': 'Hidden', '_mean': 'TextEdit', '_max': 'Hidden', 'Class Desc': 'TextEdit', 'Elev_mean': 'TextEdit', 'Category o': 'TextEdit', 'COUNTY': 'TextEdit', 'TownURBAN_': 'TextEdit', 'TownT1_1AG': 'Hidden', 'distance_2': 'Hidden', 'Town_km': 'Hidden', 'sum': 'Hidden', 'Pop_10km': 'Hidden', 'SAC_ITM_20': 'Hidden', 'SAC_ITM__1': 'Hidden', 'SPA_ITM_20': 'Hidden', 'SPA_ITM__1': 'Hidden', 'In_SAC': 'TextEdit', 'In_SPA': 'TextEdit', 'CLASS_PT': 'TextEdit', 'departur_2': 'Hidden', '_15T1_1AGE': 'Hidden', '_15name_2_': 'Hidden', '_15DMND_15': 'Hidden', '_30T1_1AGE': 'TextEdit', '_30name_co': 'Hidden', '_30DMDN_30': 'Hidden', '_60name_co': 'Hidden', '_60T1_1AGE': 'Hidden', '_60DMND_60': 'Hidden', 'S-Access': 'Hidden', 'S_Quiet': 'TextEdit', 'S_PT': 'TextEdit', 's_cover': 'TextEdit', 'S_Env': 'TextEdit', 'MCE_Bal': 'Hidden', 'MCE_Conv': 'Hidden', 'MCE_nocar': 'Hidden', });
lyr_GolfCoursePointLayer_5.set('fieldImages', {'fid': 'Hidden', 'leisure': 'Hidden', 'name': 'TextEdit', 'Area_ha': 'Hidden', 'Size': 'Hidden', 'Overlap_ha': 'Hidden', 'Top 100 Go': 'Hidden', 'distance': 'Hidden', 'Distance f': 'Hidden', '_mean': 'Hidden', '_max': 'Hidden', 'Class Desc': 'Hidden', 'Elev_mean': 'Hidden', 'Category o': 'Hidden', 'COUNTY': 'Hidden', 'TownURBAN_': 'Hidden', 'TownT1_1AG': 'Hidden', 'distance_2': 'Hidden', 'Town_km': 'Hidden', 'sum': 'Hidden', 'Pop_10km': 'Hidden', 'SAC_ITM_20': 'Hidden', 'SAC_ITM__1': 'Hidden', 'SPA_ITM_20': 'Hidden', 'SPA_ITM__1': 'Hidden', 'In_SAC': 'Hidden', 'In_SPA': 'Hidden', });
lyr_IrelandBoundary_0.set('fieldLabels', {'OBJECTID': 'no label', 'ED_ID': 'no label', 'ED_ENGLISH': 'no label', 'ED_GAEILGE': 'no label', 'COUNTY': 'inline label - visible with data', 'CONTAE': 'no label', 'PROVINCE': 'no label', 'CENTROID_X': 'no label', 'CENTROID_Y': 'no label', 'GUID_': 'no label', 'CSOED_3409': 'no label', 'OSIED_3441': 'no label', 'CSOED_34_1': 'no label', 'GEOGID': 'no label', 'T1_1AGETM': 'no label', 'T1_1AGETF': 'no label', 'T1_1AGETT': 'no label', 'T6_8_O': 'no label', 'T6_8_TA': 'no label', 'T6_8_UHH': 'no label', 'T6_8_OVD': 'no label', 'T6_8_T': 'no label', 'EDarea': 'no label', });
lyr_SpecialProtectionAreaLayer_2.set('fieldLabels', {'SITECODE': 'no label', 'SITE_NAME': 'inline label - visible with data', 'VERSION': 'no label', 'COUNTY': 'inline label - visible with data', 'HA': 'no label', 'Source_CRS': 'no label', 'SourcScale': 'no label', 'URL': 'no label', });
lyr_SpecialAreaofConservationLayer_3.set('fieldLabels', {'SITECODE': 'no label', 'SITE_NAME': 'inline label - visible with data', 'VERSION': 'no label', 'COUNTY': 'inline label - visible with data', 'HA': 'no label', 'Source_CRS': 'no label', 'SourcScale': 'no label', 'URL': 'no label', });
lyr_GolfCoursePolygonLayer_4.set('fieldLabels', {'name': 'no label', 'Size': 'inline label - always visible', 'Top 100 Go': 'inline label - visible with data', 'distance': 'inline label - visible with data', '_mean': 'inline label - visible with data', 'Class Desc': 'inline label - visible with data', 'Elev_mean': 'inline label - visible with data', 'Category o': 'inline label - visible with data', 'COUNTY': 'inline label - visible with data', 'TownURBAN_': 'inline label - visible with data', 'In_SAC': 'inline label - visible with data', 'In_SPA': 'inline label - visible with data', 'CLASS_PT': 'inline label - visible with data', '_30T1_1AGE': 'inline label - visible with data', 'S_Quiet': 'inline label - visible with data', 'S_PT': 'inline label - visible with data', 's_cover': 'inline label - visible with data', 'S_Env': 'inline label - always visible', });
lyr_GolfCoursePointLayer_5.set('fieldLabels', {'name': 'inline label - visible with data', });
lyr_GolfCoursePointLayer_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});