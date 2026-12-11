var wms_layers = [];

var format_Jaringan_jalan_0 = new ol.format.GeoJSON();
var features_Jaringan_jalan_0 = format_Jaringan_jalan_0.readFeatures(json_Jaringan_jalan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jaringan_jalan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jaringan_jalan_0.addFeatures(features_Jaringan_jalan_0);
var lyr_Jaringan_jalan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jaringan_jalan_0, 
                style: style_Jaringan_jalan_0,
                popuplayertitle: 'Jaringan_jalan',
                interactive: true,
    title: 'Jaringan_jalan<br />\
    <img src="styles/legend/Jaringan_jalan_0_0.png" /> Jalan Lingkungan<br />\
    <img src="styles/legend/Jaringan_jalan_0_1.png" /> Jalan lokal<br />\
    <img src="styles/legend/Jaringan_jalan_0_2.png" /> Jalan utama<br />' });
var format_Zonasi_kawasan_1 = new ol.format.GeoJSON();
var features_Zonasi_kawasan_1 = format_Zonasi_kawasan_1.readFeatures(json_Zonasi_kawasan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonasi_kawasan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonasi_kawasan_1.addFeatures(features_Zonasi_kawasan_1);
var lyr_Zonasi_kawasan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonasi_kawasan_1, 
                style: style_Zonasi_kawasan_1,
                popuplayertitle: 'Zonasi_kawasan',
                interactive: true,
    title: 'Zonasi_kawasan<br />\
    <img src="styles/legend/Zonasi_kawasan_1_0.png" /> Kesehatan<br />\
    <img src="styles/legend/Zonasi_kawasan_1_1.png" /> Pendidikan<br />\
    <img src="styles/legend/Zonasi_kawasan_1_2.png" /> Perdagangan<br />\
    <img src="styles/legend/Zonasi_kawasan_1_3.png" /> Permukiman<br />' });
var format_Sarana_ibadah_2 = new ol.format.GeoJSON();
var features_Sarana_ibadah_2 = format_Sarana_ibadah_2.readFeatures(json_Sarana_ibadah_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sarana_ibadah_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sarana_ibadah_2.addFeatures(features_Sarana_ibadah_2);
var lyr_Sarana_ibadah_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sarana_ibadah_2, 
                style: style_Sarana_ibadah_2,
                popuplayertitle: 'Sarana_ibadah',
                interactive: true,
    title: 'Sarana_ibadah<br />\
    <img src="styles/legend/Sarana_ibadah_2_0.png" /> Gereja<br />\
    <img src="styles/legend/Sarana_ibadah_2_1.png" /> Masjid<br />\
    <img src="styles/legend/Sarana_ibadah_2_2.png" /> Mushola<br />\
    <img src="styles/legend/Sarana_ibadah_2_3.png" /> Vihara/klenteng<br />' });

lyr_Jaringan_jalan_0.setVisible(true);lyr_Zonasi_kawasan_1.setVisible(true);lyr_Sarana_ibadah_2.setVisible(true);
var layersList = [lyr_Jaringan_jalan_0,lyr_Zonasi_kawasan_1,lyr_Sarana_ibadah_2];
lyr_Jaringan_jalan_0.set('fieldAliases', {'fid': 'fid', 'Nama_jalan': 'Nama_jalan', 'jenis_jalan': 'jenis_jalan', });
lyr_Zonasi_kawasan_1.set('fieldAliases', {'fid': 'fid', 'Nama_zona': 'Nama_zona', 'fungsi': 'fungsi', });
lyr_Sarana_ibadah_2.set('fieldAliases', {'fid': 'fid', 'Nama_tempat': 'Nama_tempat', 'Kategori ': 'Kategori ', 'Alamat': 'Alamat', });
lyr_Jaringan_jalan_0.set('fieldImages', {'fid': 'TextEdit', 'Nama_jalan': 'TextEdit', 'jenis_jalan': 'TextEdit', });
lyr_Zonasi_kawasan_1.set('fieldImages', {'fid': 'TextEdit', 'Nama_zona': 'TextEdit', 'fungsi': 'TextEdit', });
lyr_Sarana_ibadah_2.set('fieldImages', {'fid': 'TextEdit', 'Nama_tempat': 'TextEdit', 'Kategori ': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_Jaringan_jalan_0.set('fieldLabels', {'fid': 'no label', 'Nama_jalan': 'no label', 'jenis_jalan': 'no label', });
lyr_Zonasi_kawasan_1.set('fieldLabels', {'fid': 'no label', 'Nama_zona': 'no label', 'fungsi': 'no label', });
lyr_Sarana_ibadah_2.set('fieldLabels', {'fid': 'no label', 'Nama_tempat': 'no label', 'Kategori ': 'no label', 'Alamat': 'no label', });
lyr_Sarana_ibadah_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});