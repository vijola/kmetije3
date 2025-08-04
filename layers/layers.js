ol.proj.proj4.register(proj4);
//ol.proj.get("USER:100000").setExtent([446385.132929, 106670.146748, 461524.846160, 116858.195799]);
var wms_layers = [];


        var lyr_Googlesatelit_0 = new ol.layer.Tile({
            'title': 'Google satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.format.GeoJSON();
var features_GENERALIZIRANA_NAMENSKA_RABA_1 = format_GENERALIZIRANA_NAMENSKA_RABA_1.readFeatures(json_GENERALIZIRANA_NAMENSKA_RABA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1.addFeatures(features_GENERALIZIRANA_NAMENSKA_RABA_1);
var lyr_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1, 
                style: style_GENERALIZIRANA_NAMENSKA_RABA_1,
                popuplayertitle: 'GENERALIZIRANA_NAMENSKA_RABA',
                interactive: false,
    title: 'GENERALIZIRANA_NAMENSKA_RABA<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_0.png" /> A<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_1.png" /> B<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_2.png" /> C<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_3.png" /> E<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_4.png" /> F<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_5.png" /> G<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_6.png" /> I<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_7.png" /> K1<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_8.png" /> K2<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_9.png" /> L<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_10.png" /> O<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_11.png" /> P<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_12.png" /> S<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_13.png" /> V<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_14.png" /> VI<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_15.png" /> Z<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_16.png" /> <br />' });
var format_KN_PARCELE_2 = new ol.format.GeoJSON();
var features_KN_PARCELE_2 = format_KN_PARCELE_2.readFeatures(json_KN_PARCELE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource_KN_PARCELE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KN_PARCELE_2.addFeatures(features_KN_PARCELE_2);
var lyr_KN_PARCELE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KN_PARCELE_2, 
                style: style_KN_PARCELE_2,
                popuplayertitle: 'KN_PARCELE',
                interactive: false,
                title: '<img src="styles/legend/KN_PARCELE_2.png" /> KN_PARCELE'
            });
var format_spremembekmetije_3 = new ol.format.GeoJSON();
var features_spremembekmetije_3 = format_spremembekmetije_3.readFeatures(json_spremembekmetije_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource_spremembekmetije_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_spremembekmetije_3.addFeatures(features_spremembekmetije_3);
var lyr_spremembekmetije_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_spremembekmetije_3, 
                style: style_spremembekmetije_3,
                popuplayertitle: 'spremembe kmetije',
                interactive: true,
                title: '<img src="styles/legend/spremembekmetije_3.png" /> spremembe kmetije'
            });
var format_KMG_MKGP_2022_D96_4 = new ol.format.GeoJSON();
var features_KMG_MKGP_2022_D96_4 = format_KMG_MKGP_2022_D96_4.readFeatures(json_KMG_MKGP_2022_D96_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource_KMG_MKGP_2022_D96_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KMG_MKGP_2022_D96_4.addFeatures(features_KMG_MKGP_2022_D96_4);
var lyr_KMG_MKGP_2022_D96_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KMG_MKGP_2022_D96_4, 
                style: style_KMG_MKGP_2022_D96_4,
                popuplayertitle: 'KMG_MKGP_2022_D96',
                interactive: true,
                title: '<img src="styles/legend/KMG_MKGP_2022_D96_4.png" /> KMG_MKGP_2022_D96'
            });
var format_KMG_obcina_2022_D96_5 = new ol.format.GeoJSON();
var features_KMG_obcina_2022_D96_5 = format_KMG_obcina_2022_D96_5.readFeatures(json_KMG_obcina_2022_D96_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource_KMG_obcina_2022_D96_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KMG_obcina_2022_D96_5.addFeatures(features_KMG_obcina_2022_D96_5);
var lyr_KMG_obcina_2022_D96_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KMG_obcina_2022_D96_5, 
                style: style_KMG_obcina_2022_D96_5,
                popuplayertitle: 'KMG_obcina_2022_D96',
                interactive: true,
                title: '<img src="styles/legend/KMG_obcina_2022_D96_5.png" /> KMG_obcina_2022_D96'
            });
var group_kmetijskeposesti = new ol.layer.Group({
                                layers: [lyr_KMG_MKGP_2022_D96_4,lyr_KMG_obcina_2022_D96_5,],
                                fold: 'close',
                                title: 'kmetijske posesti'});
var group_dof = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'dof'});

lyr_Googlesatelit_0.setVisible(true);lyr_GENERALIZIRANA_NAMENSKA_RABA_1.setVisible(true);lyr_KN_PARCELE_2.setVisible(true);lyr_spremembekmetije_3.setVisible(true);lyr_KMG_MKGP_2022_D96_4.setVisible(true);lyr_KMG_obcina_2022_D96_5.setVisible(true);
var layersList = [lyr_Googlesatelit_0,lyr_GENERALIZIRANA_NAMENSKA_RABA_1,lyr_KN_PARCELE_2,lyr_spremembekmetije_3,group_kmetijskeposesti];
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldAliases', {'DATUM': 'DATUM', 'NRP_LETO': 'NRP_LETO', 'NRP_OPIS': 'NRP_OPIS', 'NRP_OPOMBE': 'NRP_OPOMBE', 'NRP_OZN': 'NRP_OZN', 'NRP_VIR': 'NRP_VIR', 'OBJECTID': 'OBJECTID', 'OB_ID': 'OB_ID', 'ONRP': 'ONRP', 'PNRP1': 'PNRP1', 'PNRP2': 'PNRP2', 'PRIPRAVA_O': 'PRIPRAVA_O', 'ROWID': 'ROWID', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LENG': 'SHAPE_LENG', 'TIP_AKTA': 'TIP_AKTA', });
lyr_KN_PARCELE_2.set('fieldAliases', {'BONITETA': 'BONITETA', 'DATUM_SYS': 'DATUM_SYS', 'DOLOCITEV_P': 'DOLOCITEV_P', 'EID_PARCELA': 'EID_PARCELA', 'E_CEN': 'E_CEN', 'FEATUREID': 'FEATUREID', 'IMPORT_OB_I': 'IMPORT_OB_I', 'KO_ID': 'KO_ID', 'KO_IME': 'KO_IME', 'MAX_KATEGOR': 'MAX_KATEGOR', 'N_CEN': 'N_CEN', 'OB_PRIME_NU': 'OB_PRIME_NU', 'PC_MID': 'PC_MID', 'POVRSINA': 'POVRSINA', 'RPE_OBCINE_': 'RPE_OBCINE_', 'STEVILO_LAS': 'STEVILO_LAS', 'ST_PARCELE': 'ST_PARCELE', 'UPRAVNI_STA': 'UPRAVNI_STA', });
lyr_spremembekmetije_3.set('fieldAliases', {'id': 'id', 'Lastnik': 'Lastnik', 'sigurnost': 'sigurnost', 'Raba': 'Raba', });
lyr_KMG_MKGP_2022_D96_4.set('fieldAliases', {'KMG_MID': 'KMG_MID', 'HS_MID': 'HS_MID', 'ST_GERK_OB': 'ST_GERK_OB', 'POV_GERK_O': 'POV_GERK_O', 'ha': 'ha', });
lyr_KMG_obcina_2022_D96_5.set('fieldAliases', {'KMG_MID': 'KMG_MID', 'NASLOV_KMG': 'NASLOV_KMG', 'DOMACE_IME': 'DOMACE_IME', 'VRSTA': 'VRSTA', 'NOSILEC': 'NOSILEC', 'NASLOV_NOS': 'NASLOV_NOS', 'CLANOV_KME': 'CLANOV_KME', 'ST_GERKOV': 'ST_GERKOV', 'POV_GERKOV': 'POV_GERKOV', 'NUP_GERKOV': 'NUP_GERKOV', 'PRIMERLJIV': 'PRIMERLJIV', 'OMD_DN': 'OMD_DN', 'POV_HGO': 'POV_HGO', 'POV_PO': 'POV_PO', 'POV_DO': 'POV_DO', 'GVZ': 'GVZ', 'ST_DRUZ': 'ST_DRUZ', 'ST_DOP_DEJ': 'ST_DOP_DEJ', 'EVIDENCE': 'EVIDENCE', 'Y_KMG': 'Y_KMG', 'X_KMG': 'X_KMG', 'D_OD': 'D_OD', });
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldImages', {'DATUM': 'DateTime', 'NRP_LETO': 'TextEdit', 'NRP_OPIS': 'TextEdit', 'NRP_OPOMBE': 'TextEdit', 'NRP_OZN': 'TextEdit', 'NRP_VIR': 'TextEdit', 'OBJECTID': 'TextEdit', 'OB_ID': 'TextEdit', 'ONRP': 'TextEdit', 'PNRP1': 'TextEdit', 'PNRP2': 'TextEdit', 'PRIPRAVA_O': 'TextEdit', 'ROWID': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'TIP_AKTA': 'TextEdit', });
lyr_KN_PARCELE_2.set('fieldImages', {'BONITETA': 'TextEdit', 'DATUM_SYS': 'DateTime', 'DOLOCITEV_P': 'TextEdit', 'EID_PARCELA': 'TextEdit', 'E_CEN': 'TextEdit', 'FEATUREID': 'TextEdit', 'IMPORT_OB_I': 'TextEdit', 'KO_ID': 'TextEdit', 'KO_IME': 'TextEdit', 'MAX_KATEGOR': 'TextEdit', 'N_CEN': 'TextEdit', 'OB_PRIME_NU': 'TextEdit', 'PC_MID': 'TextEdit', 'POVRSINA': 'TextEdit', 'RPE_OBCINE_': 'TextEdit', 'STEVILO_LAS': 'TextEdit', 'ST_PARCELE': 'TextEdit', 'UPRAVNI_STA': 'TextEdit', });
lyr_spremembekmetije_3.set('fieldImages', {'id': '', 'Lastnik': '', 'sigurnost': '', 'Raba': '', });
lyr_KMG_MKGP_2022_D96_4.set('fieldImages', {'KMG_MID': 'TextEdit', 'HS_MID': 'TextEdit', 'ST_GERK_OB': 'Range', 'POV_GERK_O': 'TextEdit', 'ha': 'TextEdit', });
lyr_KMG_obcina_2022_D96_5.set('fieldImages', {'KMG_MID': 'TextEdit', 'NASLOV_KMG': 'TextEdit', 'DOMACE_IME': 'TextEdit', 'VRSTA': 'TextEdit', 'NOSILEC': 'TextEdit', 'NASLOV_NOS': 'TextEdit', 'CLANOV_KME': 'TextEdit', 'ST_GERKOV': 'TextEdit', 'POV_GERKOV': 'TextEdit', 'NUP_GERKOV': 'TextEdit', 'PRIMERLJIV': 'TextEdit', 'OMD_DN': 'TextEdit', 'POV_HGO': 'TextEdit', 'POV_PO': 'TextEdit', 'POV_DO': 'TextEdit', 'GVZ': 'TextEdit', 'ST_DRUZ': 'TextEdit', 'ST_DOP_DEJ': 'TextEdit', 'EVIDENCE': 'TextEdit', 'Y_KMG': 'TextEdit', 'X_KMG': 'TextEdit', 'D_OD': 'DateTime', });
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldLabels', {'DATUM': 'no label', 'NRP_LETO': 'no label', 'NRP_OPIS': 'no label', 'NRP_OPOMBE': 'no label', 'NRP_OZN': 'no label', 'NRP_VIR': 'no label', 'OBJECTID': 'no label', 'OB_ID': 'no label', 'ONRP': 'no label', 'PNRP1': 'inline label - visible with data', 'PNRP2': 'no label', 'PRIPRAVA_O': 'no label', 'ROWID': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LENG': 'no label', 'TIP_AKTA': 'no label', });
lyr_KN_PARCELE_2.set('fieldLabels', {'BONITETA': 'no label', 'DATUM_SYS': 'no label', 'DOLOCITEV_P': 'no label', 'EID_PARCELA': 'no label', 'E_CEN': 'no label', 'FEATUREID': 'no label', 'IMPORT_OB_I': 'no label', 'KO_ID': 'inline label - visible with data', 'KO_IME': 'inline label - visible with data', 'MAX_KATEGOR': 'no label', 'N_CEN': 'no label', 'OB_PRIME_NU': 'no label', 'PC_MID': 'no label', 'POVRSINA': 'no label', 'RPE_OBCINE_': 'no label', 'STEVILO_LAS': 'no label', 'ST_PARCELE': 'no label', 'UPRAVNI_STA': 'no label', });
lyr_spremembekmetije_3.set('fieldLabels', {'id': 'inline label - visible with data', 'Lastnik': 'inline label - visible with data', 'sigurnost': 'inline label - visible with data', 'Raba': 'inline label - visible with data', });
lyr_KMG_MKGP_2022_D96_4.set('fieldLabels', {'KMG_MID': 'no label', 'HS_MID': 'no label', 'ST_GERK_OB': 'no label', 'POV_GERK_O': 'no label', 'ha': 'no label', });
lyr_KMG_obcina_2022_D96_5.set('fieldLabels', {'KMG_MID': 'inline label - visible with data', 'NASLOV_KMG': 'inline label - visible with data', 'DOMACE_IME': 'no label', 'VRSTA': 'no label', 'NOSILEC': 'no label', 'NASLOV_NOS': 'no label', 'CLANOV_KME': 'no label', 'ST_GERKOV': 'inline label - visible with data', 'POV_GERKOV': 'inline label - visible with data', 'NUP_GERKOV': 'no label', 'PRIMERLJIV': 'no label', 'OMD_DN': 'no label', 'POV_HGO': 'no label', 'POV_PO': 'no label', 'POV_DO': 'no label', 'GVZ': 'no label', 'ST_DRUZ': 'no label', 'ST_DOP_DEJ': 'no label', 'EVIDENCE': 'no label', 'Y_KMG': 'no label', 'X_KMG': 'no label', 'D_OD': 'no label', });
lyr_KMG_obcina_2022_D96_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});