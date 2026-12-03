var wms_layers = [];


        var lyr_googlehybrid_0 = new ol.layer.Tile({
            'title': 'google  hybrid',
            //'type': 'base',
            'opacity': 0.700000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_googleimagery_1 = new ol.layer.Tile({
            'title': 'google imagery',
            //'type': 'base',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_LP2B_2 = new ol.format.GeoJSON();
var features_LP2B_2 = format_LP2B_2.readFeatures(json_LP2B_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LP2B_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LP2B_2.addFeatures(features_LP2B_2);
var lyr_LP2B_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LP2B_2, 
                style: style_LP2B_2,
                popuplayertitle: "LP2B",
                interactive: true,
                title: '<img src="styles/legend/LP2B_2.png" /> LP2B'
            });
var format_PERSILHAKATASTANAH_3 = new ol.format.GeoJSON();
var features_PERSILHAKATASTANAH_3 = format_PERSILHAKATASTANAH_3.readFeatures(json_PERSILHAKATASTANAH_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERSILHAKATASTANAH_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERSILHAKATASTANAH_3.addFeatures(features_PERSILHAKATASTANAH_3);
var lyr_PERSILHAKATASTANAH_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERSILHAKATASTANAH_3, 
                style: style_PERSILHAKATASTANAH_3,
                popuplayertitle: "PERSIL HAK ATAS TANAH",
                interactive: true,
    title: 'PERSIL HAK ATAS TANAH<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_0.png" /> Hak Guna Bangunan<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_1.png" /> Hak Milik<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_2.png" /> Hak Pakai<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_3.png" /> Hak Wakaf<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_4.png" /> Kosong<br />'
        });
var format_POLARUANG_4 = new ol.format.GeoJSON();
var features_POLARUANG_4 = format_POLARUANG_4.readFeatures(json_POLARUANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLARUANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLARUANG_4.addFeatures(features_POLARUANG_4);
var lyr_POLARUANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLARUANG_4, 
                style: style_POLARUANG_4,
                popuplayertitle: "POLA RUANG",
                interactive: true,
    title: 'POLA RUANG<br />\
    <img src="styles/legend/POLARUANG_4_0.png" /> Badan Air (BA)<br />\
    <img src="styles/legend/POLARUANG_4_1.png" /> Badan Jalan (BJ)<br />\
    <img src="styles/legend/POLARUANG_4_2.png" /> Perlindungan Setempat (PS)<br />\
    <img src="styles/legend/POLARUANG_4_3.png" /> Jalur Hijau (RTH 8)<br />\
    <img src="styles/legend/POLARUANG_4_4.png" /> Pemakaman (RTH-7)<br />\
    <img src="styles/legend/POLARUANG_4_5.png" /> Taman RW (RTH-5)<br />\
    <img src="styles/legend/POLARUANG_4_6.png" /> Taman Kelurahan (RTH-4)<br />\
    <img src="styles/legend/POLARUANG_4_7.png" /> Tanaman Pangan (P-1)<br />\
    <img src="styles/legend/POLARUANG_4_8.png" /> Hortikultura (P-2)<br />\
    <img src="styles/legend/POLARUANG_4_9.png" /> Kawasan Peruntukan Industri (KPI)<br />\
    <img src="styles/legend/POLARUANG_4_10.png" /> Perdagangan dan Jasa Skala WP (K-2)<br />\
    <img src="styles/legend/POLARUANG_4_11.png" /> Perdagangan dan Jasa Skala SWP (K-3)<br />\
    <img src="styles/legend/POLARUANG_4_12.png" /> Perkantoran (KT)<br />\
    <img src="styles/legend/POLARUANG_4_13.png" /> Pertahanan dan Keamanan (HK)<br />\
    <img src="styles/legend/POLARUANG_4_14.png" /> Perumahan Kepadatan Rendah (R-4)<br />\
    <img src="styles/legend/POLARUANG_4_15.png" /> Perumahan Kepadatan Sedang (R-3)<br />\
    <img src="styles/legend/POLARUANG_4_16.png" /> Perumahan Kepadatan Tinggi (R-2)<br />\
    <img src="styles/legend/POLARUANG_4_17.png" /> SPU Skala Kecamatan (SPU-2)<br />\
    <img src="styles/legend/POLARUANG_4_18.png" /> SPU Skala Kelurahan (SPU-3)<br />\
    <img src="styles/legend/POLARUANG_4_19.png" /> SPU Skala RW (SPU-4)<br />\
    <img src="styles/legend/POLARUANG_4_20.png" /> Transportasi (TR)<br />'
        });
var format_BATASSWPDANBLOK_5 = new ol.format.GeoJSON();
var features_BATASSWPDANBLOK_5 = format_BATASSWPDANBLOK_5.readFeatures(json_BATASSWPDANBLOK_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASSWPDANBLOK_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASSWPDANBLOK_5.addFeatures(features_BATASSWPDANBLOK_5);
var lyr_BATASSWPDANBLOK_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASSWPDANBLOK_5, 
                style: style_BATASSWPDANBLOK_5,
                popuplayertitle: "BATAS SWP DAN BLOK",
                interactive: true,
                title: '<img src="styles/legend/BATASSWPDANBLOK_5.png" /> BATAS SWP DAN BLOK'
            });
var format_BATASDESA_6 = new ol.format.GeoJSON();
var features_BATASDESA_6 = format_BATASDESA_6.readFeatures(json_BATASDESA_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASDESA_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASDESA_6.addFeatures(features_BATASDESA_6);
var lyr_BATASDESA_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASDESA_6, 
                style: style_BATASDESA_6,
                popuplayertitle: "BATAS DESA",
                interactive: true,
                title: '<img src="styles/legend/BATASDESA_6.png" /> BATAS DESA'
            });

lyr_googlehybrid_0.setVisible(false);lyr_googleimagery_1.setVisible(true);lyr_LP2B_2.setVisible(false);lyr_PERSILHAKATASTANAH_3.setVisible(false);lyr_POLARUANG_4.setVisible(true);lyr_BATASSWPDANBLOK_5.setVisible(true);lyr_BATASDESA_6.setVisible(true);
var layersList = [lyr_googlehybrid_0,lyr_googleimagery_1,lyr_LP2B_2,lyr_PERSILHAKATASTANAH_3,lyr_POLARUANG_4,lyr_BATASSWPDANBLOK_5,lyr_BATASDESA_6];
lyr_LP2B_2.set('fieldAliases', {'LP2B': 'LP2B', });
lyr_PERSILHAKATASTANAH_3.set('fieldAliases', {'ID': 'ID', 'KODEWILAYA': 'KODEWILAYA', 'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'TIPEPRODUK': 'TIPEPRODUK', 'TAHUN': 'TAHUN', 'NIB': 'NIB', 'LUASTERTUL': 'LUASTERTUL', 'LUASPETA': 'LUASPETA', 'SUMBERGEOM': 'SUMBERGEOM', 'ALATUKUR': 'ALATUKUR', 'PENGGUNAAN': 'PENGGUNAAN', 'METODUKUR': 'METODUKUR', });
lyr_POLARUANG_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'NAMZON': 'Nama Zona', 'KODZON': 'Kode Zona', 'NAMSZN': 'Nama Sub-Zona', 'KODSZN': 'Kode Sub-Zona', 'JNSRPR': 'Jenis Rencana Pola Ruang', 'KODEWP': 'Kode WP', 'KODSWP': 'Kode SWP', 'KODBLK': 'Kode Blok', 'KODSBL': 'Kode Sub-Blok', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'WADMKC': 'Wilayah Administrasi Kecamatan', 'WADMKD': 'Wilayah Administrasi Kelurahan/Desa', 'KKOP_1': 'Kawasan Keselamatan Operasi Penerbangan', 'LP2B_2': 'Lahan Pertanian Pangan Berkelanjutan', 'KRB_03': 'Kawasan Rawan Bencana', 'TOD_04': 'Kawasan Berorientasi Transit', 'TEB_05': 'Tempat Evakuasi Bencana', 'PUSLIT': 'Pusat Penelitian', 'CAGBUD': 'Kawasan Cagar Budaya', 'RESAIR': 'Kawasan Resapan Air', 'KSMPDN': 'Kawasan Sempadan', 'HANKAM': 'Kawasan Pertahanan dan Keamanan', 'KKARST': 'Kawasan Karst', 'PTBGMB': 'Kawasan Pertambangan Mineral dan Batubara', 'MGRSAT': 'Kawasan Migrasi Satwa', 'RDBUMI': 'Ruang Dalam Bumi', 'TPZ_00': 'Teknik Pengaturan Zonasi', 'REMARK': 'Catatan', 'LUASHA': 'Luas Area', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'LP2B': 'LP2B', 'idjoin': 'idjoin', 'label_kode': 'label_kode', });
lyr_BATASSWPDANBLOK_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SWP': 'SWP', 'BLOK': 'BLOK', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', });
lyr_BATASDESA_6.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'F_luas_ha': 'F_luas_ha', 'luas_ha': 'luas_ha', });
lyr_LP2B_2.set('fieldImages', {'LP2B': 'TextEdit', });
lyr_PERSILHAKATASTANAH_3.set('fieldImages', {'ID': 'TextEdit', 'KODEWILAYA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'TIPEPRODUK': 'TextEdit', 'TAHUN': 'TextEdit', 'NIB': 'TextEdit', 'LUASTERTUL': 'TextEdit', 'LUASPETA': 'TextEdit', 'SUMBERGEOM': 'TextEdit', 'ALATUKUR': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'METODUKUR': 'TextEdit', });
lyr_POLARUANG_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'NAMZON': 'TextEdit', 'KODZON': 'ValueMap', 'NAMSZN': 'Range', 'KODSZN': 'TextEdit', 'JNSRPR': 'ValueMap', 'KODEWP': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', 'KODSBL': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'KKOP_1': 'ValueMap', 'LP2B_2': 'ValueMap', 'KRB_03': 'ValueMap', 'TOD_04': 'ValueMap', 'TEB_05': 'ValueMap', 'PUSLIT': 'ValueMap', 'CAGBUD': 'ValueMap', 'RESAIR': 'ValueMap', 'KSMPDN': 'ValueMap', 'HANKAM': 'ValueMap', 'KKARST': 'ValueMap', 'PTBGMB': 'ValueMap', 'MGRSAT': 'ValueMap', 'RDBUMI': 'ValueMap', 'TPZ_00': 'TextEdit', 'REMARK': 'TextEdit', 'LUASHA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'LP2B': 'TextEdit', 'idjoin': 'Range', 'label_kode': 'TextEdit', });
lyr_BATASSWPDANBLOK_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'SWP': 'TextEdit', 'BLOK': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', });
lyr_BATASDESA_6.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'F_luas_ha': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_LP2B_2.set('fieldLabels', {'LP2B': 'inline label - always visible', });
lyr_PERSILHAKATASTANAH_3.set('fieldLabels', {'ID': 'inline label - always visible', 'KODEWILAYA': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'KELURAHAN': 'inline label - always visible', 'TIPEHAK': 'inline label - always visible', 'TIPEPRODUK': 'inline label - always visible', 'TAHUN': 'inline label - always visible', 'NIB': 'inline label - always visible', 'LUASTERTUL': 'inline label - always visible', 'LUASPETA': 'inline label - always visible', 'SUMBERGEOM': 'inline label - always visible', 'ALATUKUR': 'inline label - always visible', 'PENGGUNAAN': 'inline label - always visible', 'METODUKUR': 'inline label - always visible', });
lyr_POLARUANG_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'NAMZON': 'inline label - always visible', 'KODZON': 'inline label - always visible', 'NAMSZN': 'inline label - always visible', 'KODSZN': 'inline label - always visible', 'JNSRPR': 'inline label - always visible', 'KODEWP': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', 'KODSBL': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'KKOP_1': 'inline label - always visible', 'LP2B_2': 'inline label - always visible', 'KRB_03': 'inline label - always visible', 'TOD_04': 'inline label - always visible', 'TEB_05': 'inline label - always visible', 'PUSLIT': 'inline label - always visible', 'CAGBUD': 'inline label - always visible', 'RESAIR': 'inline label - always visible', 'KSMPDN': 'inline label - always visible', 'HANKAM': 'inline label - always visible', 'KKARST': 'inline label - always visible', 'PTBGMB': 'inline label - always visible', 'MGRSAT': 'inline label - always visible', 'RDBUMI': 'inline label - always visible', 'TPZ_00': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'LUASHA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'LP2B': 'inline label - always visible', 'idjoin': 'inline label - always visible', 'label_kode': 'no label', });
lyr_BATASSWPDANBLOK_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SWP': 'inline label - always visible', 'BLOK': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', });
lyr_BATASDESA_6.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'F_luas_ha': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BATASDESA_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});