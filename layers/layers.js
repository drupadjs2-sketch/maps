var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_50mBufferzone_1 = new ol.format.GeoJSON();
var features_50mBufferzone_1 = format_50mBufferzone_1.readFeatures(json_50mBufferzone_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_50mBufferzone_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_50mBufferzone_1.addFeatures(features_50mBufferzone_1);
var lyr_50mBufferzone_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_50mBufferzone_1, 
                style: style_50mBufferzone_1,
                popuplayertitle: '50m Buffer-zone',
                interactive: true,
                title: '<img src="styles/legend/50mBufferzone_1.png" /> 50m Buffer-zone'
            });
var format_Collisions_2 = new ol.format.GeoJSON();
var features_Collisions_2 = format_Collisions_2.readFeatures(json_Collisions_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Collisions_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Collisions_2.addFeatures(features_Collisions_2);
var lyr_Collisions_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Collisions_2, 
                style: style_Collisions_2,
                popuplayertitle: 'Collisions',
                interactive: true,
                title: '<img src="styles/legend/Collisions_2.png" /> Collisions'
            });

lyr_OSMStandard_0.setVisible(true);lyr_50mBufferzone_1.setVisible(true);lyr_Collisions_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_50mBufferzone_1,lyr_Collisions_2];
lyr_50mBufferzone_1.set('fieldAliases', {'id': 'id', });
lyr_Collisions_2.set('fieldAliases', {'LAT': 'LAT', 'LONG': 'LONG', 'MTO_COLLIS': 'MTO_COLLIS', 'COLLISION_': 'COLLISION_', 'COLLISION1': 'COLLISION1', 'INITIAL_IM': 'INITIAL_IM', 'COLLISIO_1': 'COLLISIO_1', 'IMPACT_LOC': 'IMPACT_LOC', 'TRAFFIC_CO': 'TRAFFIC_CO', 'ROAD_NAME_': 'ROAD_NAME_', 'ROAD_NAME1': 'ROAD_NAME1', 'Field12': 'Field12', 'Field13': 'Field13', 'Field14': 'Field14', 'Field15': 'Field15', 'Field16': 'Field16', 'Field17': 'Field17', 'Field18': 'Field18', 'Field19': 'Field19', 'Field20': 'Field20', 'Field21': 'Field21', 'Field22': 'Field22', 'Field23': 'Field23', 'Field24': 'Field24', 'Field25': 'Field25', 'Field26': 'Field26', 'Field27': 'Field27', 'Field28': 'Field28', 'Field29': 'Field29', 'Field30': 'Field30', 'Field31': 'Field31', 'Field32': 'Field32', 'Field33': 'Field33', 'Field34': 'Field34', 'Field35': 'Field35', 'Field36': 'Field36', 'Field37': 'Field37', 'Field38': 'Field38', 'Field39': 'Field39', 'Field40': 'Field40', 'Field41': 'Field41', 'Field42': 'Field42', 'Field43': 'Field43', 'Field44': 'Field44', 'Field45': 'Field45', 'Field46': 'Field46', 'Field47': 'Field47', 'Field48': 'Field48', 'Field49': 'Field49', 'Field50': 'Field50', 'Field51': 'Field51', 'Field52': 'Field52', 'Field53': 'Field53', 'Field54': 'Field54', 'Field55': 'Field55', 'Field56': 'Field56', 'Field57': 'Field57', 'Field58': 'Field58', 'Field59': 'Field59', 'Field60': 'Field60', 'Field61': 'Field61', 'Field62': 'Field62', 'Field63': 'Field63', 'Field64': 'Field64', 'Field65': 'Field65', 'Field66': 'Field66', 'Field67': 'Field67', 'Field68': 'Field68', 'Field69': 'Field69', 'id': 'id', });
lyr_50mBufferzone_1.set('fieldImages', {'id': 'TextEdit', });
lyr_Collisions_2.set('fieldImages', {'LAT': 'TextEdit', 'LONG': 'TextEdit', 'MTO_COLLIS': 'TextEdit', 'COLLISION_': 'TextEdit', 'COLLISION1': 'TextEdit', 'INITIAL_IM': 'TextEdit', 'COLLISIO_1': 'TextEdit', 'IMPACT_LOC': 'TextEdit', 'TRAFFIC_CO': 'TextEdit', 'ROAD_NAME_': 'TextEdit', 'ROAD_NAME1': 'TextEdit', 'Field12': 'TextEdit', 'Field13': 'TextEdit', 'Field14': 'TextEdit', 'Field15': 'TextEdit', 'Field16': 'TextEdit', 'Field17': 'TextEdit', 'Field18': 'TextEdit', 'Field19': 'TextEdit', 'Field20': 'TextEdit', 'Field21': 'TextEdit', 'Field22': 'TextEdit', 'Field23': 'TextEdit', 'Field24': 'TextEdit', 'Field25': 'TextEdit', 'Field26': 'TextEdit', 'Field27': 'TextEdit', 'Field28': 'TextEdit', 'Field29': 'TextEdit', 'Field30': 'TextEdit', 'Field31': 'TextEdit', 'Field32': 'TextEdit', 'Field33': 'TextEdit', 'Field34': 'TextEdit', 'Field35': 'TextEdit', 'Field36': 'TextEdit', 'Field37': 'TextEdit', 'Field38': 'TextEdit', 'Field39': 'TextEdit', 'Field40': 'TextEdit', 'Field41': 'TextEdit', 'Field42': 'TextEdit', 'Field43': 'TextEdit', 'Field44': 'TextEdit', 'Field45': 'TextEdit', 'Field46': 'TextEdit', 'Field47': 'TextEdit', 'Field48': 'TextEdit', 'Field49': 'TextEdit', 'Field50': 'TextEdit', 'Field51': 'TextEdit', 'Field52': 'TextEdit', 'Field53': 'TextEdit', 'Field54': 'TextEdit', 'Field55': 'TextEdit', 'Field56': 'TextEdit', 'Field57': 'TextEdit', 'Field58': 'TextEdit', 'Field59': 'TextEdit', 'Field60': 'TextEdit', 'Field61': 'TextEdit', 'Field62': 'TextEdit', 'Field63': 'TextEdit', 'Field64': 'TextEdit', 'Field65': 'TextEdit', 'Field66': 'TextEdit', 'Field67': 'TextEdit', 'Field68': 'TextEdit', 'Field69': 'TextEdit', 'id': 'TextEdit', });
lyr_50mBufferzone_1.set('fieldLabels', {'id': 'no label', });
lyr_Collisions_2.set('fieldLabels', {'LAT': 'header label - visible with data', 'LONG': 'no label', 'MTO_COLLIS': 'no label', 'COLLISION_': 'no label', 'COLLISION1': 'no label', 'INITIAL_IM': 'no label', 'COLLISIO_1': 'no label', 'IMPACT_LOC': 'no label', 'TRAFFIC_CO': 'no label', 'ROAD_NAME_': 'no label', 'ROAD_NAME1': 'no label', 'Field12': 'no label', 'Field13': 'no label', 'Field14': 'no label', 'Field15': 'no label', 'Field16': 'no label', 'Field17': 'no label', 'Field18': 'no label', 'Field19': 'no label', 'Field20': 'no label', 'Field21': 'no label', 'Field22': 'no label', 'Field23': 'no label', 'Field24': 'no label', 'Field25': 'no label', 'Field26': 'no label', 'Field27': 'no label', 'Field28': 'no label', 'Field29': 'no label', 'Field30': 'no label', 'Field31': 'no label', 'Field32': 'no label', 'Field33': 'no label', 'Field34': 'no label', 'Field35': 'no label', 'Field36': 'no label', 'Field37': 'no label', 'Field38': 'no label', 'Field39': 'no label', 'Field40': 'no label', 'Field41': 'no label', 'Field42': 'no label', 'Field43': 'no label', 'Field44': 'no label', 'Field45': 'no label', 'Field46': 'no label', 'Field47': 'no label', 'Field48': 'no label', 'Field49': 'no label', 'Field50': 'no label', 'Field51': 'no label', 'Field52': 'no label', 'Field53': 'no label', 'Field54': 'no label', 'Field55': 'no label', 'Field56': 'no label', 'Field57': 'no label', 'Field58': 'no label', 'Field59': 'no label', 'Field60': 'no label', 'Field61': 'no label', 'Field62': 'no label', 'Field63': 'no label', 'Field64': 'no label', 'Field65': 'no label', 'Field66': 'no label', 'Field67': 'no label', 'Field68': 'no label', 'Field69': 'no label', 'id': 'no label', });
lyr_Collisions_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});