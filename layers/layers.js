var wms_layers = [];

var format_Departamento_0 = new ol.format.GeoJSON();
var features_Departamento_0 = format_Departamento_0.readFeatures(json_Departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_0.addFeatures(features_Departamento_0);
var lyr_Departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_0, 
                style: style_Departamento_0,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_0.png" /> Departamento'
            });
var format_MAPA_TEMATICOprovincia_CAJAMARCA_1 = new ol.format.GeoJSON();
var features_MAPA_TEMATICOprovincia_CAJAMARCA_1 = format_MAPA_TEMATICOprovincia_CAJAMARCA_1.readFeatures(json_MAPA_TEMATICOprovincia_CAJAMARCA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MAPA_TEMATICOprovincia_CAJAMARCA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MAPA_TEMATICOprovincia_CAJAMARCA_1.addFeatures(features_MAPA_TEMATICOprovincia_CAJAMARCA_1);
var lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MAPA_TEMATICOprovincia_CAJAMARCA_1, 
                style: style_MAPA_TEMATICOprovincia_CAJAMARCA_1,
                popuplayertitle: 'MAPA_TEMATICO — provincia_CAJAMARCA',
                interactive: true,
                title: '<img src="styles/legend/MAPA_TEMATICOprovincia_CAJAMARCA_1.png" /> MAPA_TEMATICO — provincia_CAJAMARCA'
            });
var format_prov_cajamarca_2 = new ol.format.GeoJSON();
var features_prov_cajamarca_2 = format_prov_cajamarca_2.readFeatures(json_prov_cajamarca_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_prov_cajamarca_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_prov_cajamarca_2.addFeatures(features_prov_cajamarca_2);
var lyr_prov_cajamarca_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_prov_cajamarca_2, 
                style: style_prov_cajamarca_2,
                popuplayertitle: 'prov_cajamarca',
                interactive: true,
                title: '<img src="styles/legend/prov_cajamarca_2.png" /> prov_cajamarca'
            });
var format_RVD_EJE_3 = new ol.format.GeoJSON();
var features_RVD_EJE_3 = format_RVD_EJE_3.readFeatures(json_RVD_EJE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RVD_EJE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RVD_EJE_3.addFeatures(features_RVD_EJE_3);
var lyr_RVD_EJE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RVD_EJE_3, 
                style: style_RVD_EJE_3,
                popuplayertitle: 'RVD_EJE',
                interactive: true,
                title: '<img src="styles/legend/RVD_EJE_3.png" /> RVD_EJE'
            });
var format_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4 = new ol.format.GeoJSON();
var features_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4 = format_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.readFeatures(json_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.addFeatures(features_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4);
var lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4, 
                style: style_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4,
                popuplayertitle: 'listado_iiee_CAJAMARCA-listado_iiee_CAJAMARCA',
                interactive: true,
                title: 'listado_iiee_CAJAMARCA-listado_iiee_CAJAMARCA'
            });
var format_RIOS_QUEBRADAS_5 = new ol.format.GeoJSON();
var features_RIOS_QUEBRADAS_5 = format_RIOS_QUEBRADAS_5.readFeatures(json_RIOS_QUEBRADAS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RIOS_QUEBRADAS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIOS_QUEBRADAS_5.addFeatures(features_RIOS_QUEBRADAS_5);
var lyr_RIOS_QUEBRADAS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIOS_QUEBRADAS_5, 
                style: style_RIOS_QUEBRADAS_5,
                popuplayertitle: 'RIOS_QUEBRADAS',
                interactive: true,
                title: '<img src="styles/legend/RIOS_QUEBRADAS_5.png" /> RIOS_QUEBRADAS'
            });

lyr_Departamento_0.setVisible(true);lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1.setVisible(true);lyr_prov_cajamarca_2.setVisible(true);lyr_RVD_EJE_3.setVisible(true);lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.setVisible(true);lyr_RIOS_QUEBRADAS_5.setVisible(true);
var layersList = [lyr_Departamento_0,lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1,lyr_prov_cajamarca_2,lyr_RVD_EJE_3,lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4,lyr_RIOS_QUEBRADAS_5];
lyr_Departamento_0.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_prov_cajamarca_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'provincia', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'INEI': 'informacion de inei', 'Gobierno Regional': 'informacion de gobierno regional', });
lyr_RVD_EJE_3.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_RIOS_QUEBRADAS_5.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_Departamento_0.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1.set('fieldImages', {'fid': '', 'COUNT': '', 'FIRST_IDPR': '', 'NOMBPROV': '', 'FIRST_NOMB': '', 'LAST_DCTO': '', 'LAST_LEY': '', 'FIRST_FECH': '', 'LAST_FECHA': '', 'MIN_SHAPE_': '', 'ha': '', });
lyr_prov_cajamarca_2.set('fieldImages', {'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'Hidden', 'INEI': 'TextEdit', 'Gobierno Regional': 'TextEdit', });
lyr_RVD_EJE_3.set('fieldImages', {'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.set('fieldImages', {'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_RIOS_QUEBRADAS_5.set('fieldImages', {'Rasgo_Prin': '', 'Rasgo_Secu': '', 'Nombre': '', 'Longitud': '', });
lyr_Departamento_0.set('fieldLabels', {'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_MAPA_TEMATICOprovincia_CAJAMARCA_1.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_prov_cajamarca_2.set('fieldLabels', {'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', 'INEI': 'no label', 'Gobierno Regional': 'no label', });
lyr_RVD_EJE_3.set('fieldLabels', {'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_listado_iiee_CAJAMARCAlistado_iiee_CAJAMARCA_4.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_RIOS_QUEBRADAS_5.set('fieldLabels', {'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_RIOS_QUEBRADAS_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});