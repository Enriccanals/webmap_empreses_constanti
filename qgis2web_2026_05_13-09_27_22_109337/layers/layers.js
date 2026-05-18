ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:25831").setExtent([345041.250000, 4557461.000000, 348012.750000, 4559236.500000]);
var wms_layers = [];


        var lyr_F4Map2D_0 = new ol.layer.Tile({
            'title': 'F4 Map - 2D',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile1.f4map.com/tiles/f4_2d/{z}/{x}/{y}.png'
            })
        });
var format_Xarxaviaria_1 = new ol.format.GeoJSON();
var features_Xarxaviaria_1 = format_Xarxaviaria_1.readFeatures(json_Xarxaviaria_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25831'});
var jsonSource_Xarxaviaria_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Xarxaviaria_1.addFeatures(features_Xarxaviaria_1);
var lyr_Xarxaviaria_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Xarxaviaria_1, 
                style: style_Xarxaviaria_1,
                popuplayertitle: 'Xarxa viaria',
                interactive: false,
                title: '<img src="styles/legend/Xarxaviaria_1.png" /> Xarxa viaria'
            });
var format_Parcellaci_2 = new ol.format.GeoJSON();
var features_Parcellaci_2 = format_Parcellaci_2.readFeatures(json_Parcellaci_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25831'});
var jsonSource_Parcellaci_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcellaci_2.addFeatures(features_Parcellaci_2);
var lyr_Parcellaci_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcellaci_2, 
                style: style_Parcellaci_2,
                popuplayertitle: 'Parcel·lació',
                interactive: false,
                title: '<img src="styles/legend/Parcellaci_2.png" /> Parcel·lació'
            });
var format_Edificaci_3 = new ol.format.GeoJSON();
var features_Edificaci_3 = format_Edificaci_3.readFeatures(json_Edificaci_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25831'});
var jsonSource_Edificaci_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edificaci_3.addFeatures(features_Edificaci_3);
var lyr_Edificaci_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edificaci_3, 
                style: style_Edificaci_3,
                popuplayertitle: 'Edificació',
                interactive: false,
                title: '<img src="styles/legend/Edificaci_3.png" /> Edificació'
            });
var format_Empresa_4 = new ol.format.GeoJSON();
var features_Empresa_4 = format_Empresa_4.readFeatures(json_Empresa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25831'});
var jsonSource_Empresa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Empresa_4.addFeatures(features_Empresa_4);
var lyr_Empresa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Empresa_4, 
                style: style_Empresa_4,
                popuplayertitle: 'Empresa',
                interactive: true,
                title: '<img src="styles/legend/Empresa_4.png" /> Empresa'
            });
var group_Llegenda = new ol.layer.Group({
                                layers: [lyr_F4Map2D_0,lyr_Xarxaviaria_1,lyr_Parcellaci_2,lyr_Edificaci_3,lyr_Empresa_4,],
                                fold: 'open',
                                title: 'Llegenda'});

lyr_F4Map2D_0.setVisible(true);lyr_Xarxaviaria_1.setVisible(true);lyr_Parcellaci_2.setVisible(true);lyr_Edificaci_3.setVisible(true);lyr_Empresa_4.setVisible(true);
var layersList = [group_Llegenda];
lyr_Xarxaviaria_1.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'osm_way_id': 'osm_way_id', 'name': 'name', 'type': 'type', 'aeroway': 'aeroway', 'amenity': 'amenity', 'admin_level': 'admin_level', 'barrier': 'barrier', 'boundary': 'boundary', 'building': 'building', 'craft': 'craft', 'geological': 'geological', 'historic': 'historic', 'land_area': 'land_area', 'landuse': 'landuse', 'leisure': 'leisure', 'man_made': 'man_made', 'military': 'military', 'natural': 'natural', 'office': 'office', 'place': 'place', 'shop': 'shop', 'sport': 'sport', 'tourism': 'tourism', 'other_tags': 'other_tags', });
lyr_Parcellaci_2.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_uom': 'areaValue_uom', 'beginLifespanVersion': 'beginLifespanVersion', 'endLifespanVersion': 'endLifespanVersion', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCadastralReference': 'nationalCadastralReference', 'pos': 'pos', });
lyr_Edificaci_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'osm_way_id': 'osm_way_id', 'name': 'name', 'building': 'building', });
lyr_Empresa_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'Nom': 'Nom', 'Adreça': 'Adreça', 'Web': 'Web', 'Telefon': 'Telefon', 'IAE': 'IAE', 'NIF': 'NIF', 'Sector': 'Sector', });
lyr_Xarxaviaria_1.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'osm_way_id': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'aeroway': 'TextEdit', 'amenity': 'TextEdit', 'admin_level': 'TextEdit', 'barrier': 'TextEdit', 'boundary': 'TextEdit', 'building': 'TextEdit', 'craft': 'TextEdit', 'geological': 'TextEdit', 'historic': 'TextEdit', 'land_area': 'TextEdit', 'landuse': 'TextEdit', 'leisure': 'TextEdit', 'man_made': 'TextEdit', 'military': 'TextEdit', 'natural': 'TextEdit', 'office': 'TextEdit', 'place': 'TextEdit', 'shop': 'TextEdit', 'sport': 'TextEdit', 'tourism': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Parcellaci_2.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'areaValue': 'Range', 'areaValue_uom': 'TextEdit', 'beginLifespanVersion': 'DateTime', 'endLifespanVersion': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCadastralReference': 'TextEdit', 'pos': 'TextEdit', });
lyr_Edificaci_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'osm_way_id': 'TextEdit', 'name': 'TextEdit', 'building': 'TextEdit', });
lyr_Empresa_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'Nom': 'TextEdit', 'Adreça': 'TextEdit', 'Web': 'TextEdit', 'Telefon': 'TextEdit', 'IAE': 'TextEdit', 'NIF': 'TextEdit', 'Sector': 'TextEdit', });
lyr_Xarxaviaria_1.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'osm_way_id': 'no label', 'name': 'no label', 'type': 'no label', 'aeroway': 'no label', 'amenity': 'no label', 'admin_level': 'no label', 'barrier': 'no label', 'boundary': 'no label', 'building': 'no label', 'craft': 'no label', 'geological': 'no label', 'historic': 'no label', 'land_area': 'no label', 'landuse': 'no label', 'leisure': 'no label', 'man_made': 'no label', 'military': 'no label', 'natural': 'no label', 'office': 'no label', 'place': 'no label', 'shop': 'no label', 'sport': 'no label', 'tourism': 'no label', 'other_tags': 'no label', });
lyr_Parcellaci_2.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'areaValue': 'no label', 'areaValue_uom': 'no label', 'beginLifespanVersion': 'no label', 'endLifespanVersion': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCadastralReference': 'no label', 'pos': 'no label', });
lyr_Edificaci_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'osm_way_id': 'no label', 'name': 'no label', 'building': 'no label', });
lyr_Empresa_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'name': 'hidden field', 'Nom': 'inline label - always visible', 'Adreça': 'inline label - always visible', 'Web': 'inline label - always visible', 'Telefon': 'inline label - always visible', 'IAE': 'inline label - always visible', 'NIF': 'inline label - always visible', 'Sector': 'inline label - always visible', });
lyr_Empresa_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});