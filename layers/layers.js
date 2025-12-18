var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_InformationroutesRomanel_1 = new ol.format.GeoJSON();
var features_InformationroutesRomanel_1 = format_InformationroutesRomanel_1.readFeatures(json_InformationroutesRomanel_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformationroutesRomanel_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformationroutesRomanel_1.addFeatures(features_InformationroutesRomanel_1);
var lyr_InformationroutesRomanel_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformationroutesRomanel_1, 
                style: style_InformationroutesRomanel_1,
                popuplayertitle: 'Information routes Romanel',
                interactive: true,
    title: 'Information routes Romanel<br />\
    <img src="styles/legend/InformationroutesRomanel_1_0.png" /> Travaux achevés<br />\
    <img src="styles/legend/InformationroutesRomanel_1_1.png" /> Travaux à venir<br />' });
var format_Statutcommercialisationdonnesbaseewz_2 = new ol.format.GeoJSON();
var features_Statutcommercialisationdonnesbaseewz_2 = format_Statutcommercialisationdonnesbaseewz_2.readFeatures(json_Statutcommercialisationdonnesbaseewz_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Statutcommercialisationdonnesbaseewz_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Statutcommercialisationdonnesbaseewz_2.addFeatures(features_Statutcommercialisationdonnesbaseewz_2);
var lyr_Statutcommercialisationdonnesbaseewz_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Statutcommercialisationdonnesbaseewz_2, 
                style: style_Statutcommercialisationdonnesbaseewz_2,
                popuplayertitle: 'Statut commercialisation (données base ewz)',
                interactive: true,
    title: 'Statut commercialisation (données base ewz)<br />\
    <img src="styles/legend/Statutcommercialisationdonnesbaseewz_2_0.png" /> En cours<br />\
    <img src="styles/legend/Statutcommercialisationdonnesbaseewz_2_1.png" /> Envoyé pour signature<br />\
    <img src="styles/legend/Statutcommercialisationdonnesbaseewz_2_2.png" /> Signé<br />\
    <img src="styles/legend/Statutcommercialisationdonnesbaseewz_2_3.png" /> Refus<br />' });
var format_Parcelles_3 = new ol.format.GeoJSON();
var features_Parcelles_3 = format_Parcelles_3.readFeatures(json_Parcelles_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcelles_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcelles_3.addFeatures(features_Parcelles_3);
var lyr_Parcelles_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcelles_3, 
                style: style_Parcelles_3,
                popuplayertitle: 'Parcelles',
                interactive: true,
                title: '<img src="styles/legend/Parcelles_3.png" /> Parcelles'
            });
var format_Etiquettesdesparcelles_4 = new ol.format.GeoJSON();
var features_Etiquettesdesparcelles_4 = format_Etiquettesdesparcelles_4.readFeatures(json_Etiquettesdesparcelles_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Etiquettesdesparcelles_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Etiquettesdesparcelles_4.addFeatures(features_Etiquettesdesparcelles_4);
var lyr_Etiquettesdesparcelles_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Etiquettesdesparcelles_4, 
                style: style_Etiquettesdesparcelles_4,
                popuplayertitle: 'Etiquettes des parcelles',
                interactive: true,
                title: 'Etiquettes des parcelles'
            });
var format_Btimentenprojet_5 = new ol.format.GeoJSON();
var features_Btimentenprojet_5 = format_Btimentenprojet_5.readFeatures(json_Btimentenprojet_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Btimentenprojet_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Btimentenprojet_5.addFeatures(features_Btimentenprojet_5);
var lyr_Btimentenprojet_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Btimentenprojet_5, 
                style: style_Btimentenprojet_5,
                popuplayertitle: 'Bâtiment en projet',
                interactive: true,
                title: '<img src="styles/legend/Btimentenprojet_5.png" /> Bâtiment en projet'
            });
var format_Btimentshorssol_6 = new ol.format.GeoJSON();
var features_Btimentshorssol_6 = format_Btimentshorssol_6.readFeatures(json_Btimentshorssol_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Btimentshorssol_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Btimentshorssol_6.addFeatures(features_Btimentshorssol_6);
var lyr_Btimentshorssol_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Btimentshorssol_6, 
                style: style_Btimentshorssol_6,
                popuplayertitle: 'Bâtiments hors sol',
                interactive: true,
                title: '<img src="styles/legend/Btimentshorssol_6.png" /> Bâtiments hors sol'
            });
var format_Btimentssoussol_7 = new ol.format.GeoJSON();
var features_Btimentssoussol_7 = format_Btimentssoussol_7.readFeatures(json_Btimentssoussol_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Btimentssoussol_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Btimentssoussol_7.addFeatures(features_Btimentssoussol_7);
var lyr_Btimentssoussol_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Btimentssoussol_7, 
                style: style_Btimentssoussol_7,
                popuplayertitle: 'Bâtiments sous-sol',
                interactive: true,
                title: '<img src="styles/legend/Btimentssoussol_7.png" /> Bâtiments sous-sol'
            });
var format_Objetsdivers_8 = new ol.format.GeoJSON();
var features_Objetsdivers_8 = format_Objetsdivers_8.readFeatures(json_Objetsdivers_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Objetsdivers_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Objetsdivers_8.addFeatures(features_Objetsdivers_8);
var lyr_Objetsdivers_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Objetsdivers_8, 
                style: style_Objetsdivers_8,
                popuplayertitle: 'Objets divers ',
                interactive: true,
                title: '<img src="styles/legend/Objetsdivers_8.png" /> Objets divers '
            });
var format_Etiquettedesobjetsdivers_9 = new ol.format.GeoJSON();
var features_Etiquettedesobjetsdivers_9 = format_Etiquettedesobjetsdivers_9.readFeatures(json_Etiquettedesobjetsdivers_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Etiquettedesobjetsdivers_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Etiquettedesobjetsdivers_9.addFeatures(features_Etiquettedesobjetsdivers_9);
var lyr_Etiquettedesobjetsdivers_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Etiquettedesobjetsdivers_9, 
                style: style_Etiquettedesobjetsdivers_9,
                popuplayertitle: 'Etiquette des objets divers',
                interactive: true,
                title: 'Etiquette des objets divers'
            });
var format_InformationsRoutesCommunedeCheseaux_10 = new ol.format.GeoJSON();
var features_InformationsRoutesCommunedeCheseaux_10 = format_InformationsRoutesCommunedeCheseaux_10.readFeatures(json_InformationsRoutesCommunedeCheseaux_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformationsRoutesCommunedeCheseaux_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformationsRoutesCommunedeCheseaux_10.addFeatures(features_InformationsRoutesCommunedeCheseaux_10);
var lyr_InformationsRoutesCommunedeCheseaux_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformationsRoutesCommunedeCheseaux_10, 
                style: style_InformationsRoutesCommunedeCheseaux_10,
                popuplayertitle: 'Informations Routes Commune de Cheseaux',
                interactive: true,
    title: 'Informations Routes Commune de Cheseaux<br />\
    <img src="styles/legend/InformationsRoutesCommunedeCheseaux_10_0.png" /> A refaire<br />\
    <img src="styles/legend/InformationsRoutesCommunedeCheseaux_10_1.png" /> Refaite<br />' });
var format_Suiviprospectioncheseaux_11 = new ol.format.GeoJSON();
var features_Suiviprospectioncheseaux_11 = format_Suiviprospectioncheseaux_11.readFeatures(json_Suiviprospectioncheseaux_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suiviprospectioncheseaux_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suiviprospectioncheseaux_11.addFeatures(features_Suiviprospectioncheseaux_11);
var lyr_Suiviprospectioncheseaux_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suiviprospectioncheseaux_11, 
                style: style_Suiviprospectioncheseaux_11,
                popuplayertitle: 'Suivi prospection cheseaux',
                interactive: true,
    title: 'Suivi prospection cheseaux<br />\
    <img src="styles/legend/Suiviprospectioncheseaux_11_0.png" /> 1<br />\
    <img src="styles/legend/Suiviprospectioncheseaux_11_1.png" /> 2<br />\
    <img src="styles/legend/Suiviprospectioncheseaux_11_2.png" /> 3<br />\
    <img src="styles/legend/Suiviprospectioncheseaux_11_3.png" /> <br />' });
var group_RsultatsimulationRomanelundCheseaux = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Résultat simulation Romanel und Cheseaux'});
var group_Phasagedveloppement = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Phasage développement'});
var group_Statutcommercialisationdonnesewz = new ol.layer.Group({
                                layers: [lyr_Suiviprospectioncheseaux_11,],
                                fold: 'open',
                                title: 'Statut commercialisation (données ewz)'});
var group_Statutcommercialisationdonnesurbio = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Statut commercialisation (données urbio)'});
var group_SuiviContratsCADCheseaux = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Suivi Contrats CAD Cheseaux'});
var group_InformationsCommune = new ol.layer.Group({
                                layers: [lyr_InformationsRoutesCommunedeCheseaux_10,],
                                fold: 'open',
                                title: 'Informations Commune'});
var group_CadastreMensurationofficielle = new ol.layer.Group({
                                layers: [lyr_Parcelles_3,lyr_Etiquettesdesparcelles_4,lyr_Btimentenprojet_5,lyr_Btimentshorssol_6,lyr_Btimentssoussol_7,lyr_Objetsdivers_8,lyr_Etiquettedesobjetsdivers_9,],
                                fold: 'close',
                                title: 'Cadastre - Mensuration officielle'});
var group_Donnesdebasebtiments = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Données de base bâtiments'});
var group_Donnesurbio = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Données urbio'});
var group_0 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '0'});
var group_AS_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AS_3d'});
var group_AS_collecteur = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AS_collecteur'});
var group_AS_dtailempriseouvrage = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AS_dÃ©tail emprise ouvrage'});
var group_AS_label = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AS_label'});
var group_AS_trame = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'AS_trame'});
var group_CC_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CC_3d'});
var group_CC_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CC_conduite'});
var group_CC_objet = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CC_objet'});
var group_CC_trame = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CC_trame'});
var group_EA_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EA_3d'});
var group_EA_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EA_conduite'});
var group_EA_conduite_AB = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EA_conduite_AB'});
var group_EA_label = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EA_label'});
var group_EA_trame = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EA_trame'});
var group_EL_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_3d'});
var group_EL_SYN_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_SYN_3d'});
var group_EL_SYN_armoire = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_SYN_armoire'});
var group_EL_SYN_chambre = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_SYN_chambre'});
var group_EL_SYN_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_SYN_conduite'});
var group_EL_armoire = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_armoire'});
var group_EL_chambre = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_chambre'});
var group_EL_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'EL_conduite'});
var group_EL_label = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_label'});
var group_EL_trame = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'EL_trame'});
var group_GA_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'GA_3d'});
var group_GA_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'GA_conduite'});
var group_GA_conduite_AB = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'GA_conduite_AB'});
var group_GA_label = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'GA_label'});
var group_MO_AdrBat_POLICE_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_AdrBat_POLICE_NO'});
var group_MO_AdrBat_ROUTE_TEXTE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_AdrBat_ROUTE_TEXTE'});
var group_MO_BF_PARCELLE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE'});
var group_MO_BF_PARCELLE_COMMUNE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_COMMUNE'});
var group_MO_BF_PARCELLE_COMMUNE_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_COMMUNE_NO'});
var group_MO_BF_PARCELLE_DDP_COMMUNE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_DDP_COMMUNE'});
var group_MO_BF_PARCELLE_DDP_COMMUNE_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_DDP_COMMUNE_NO'});
var group_MO_BF_PARCELLE_DP = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_DP'});
var group_MO_BF_PARCELLE_DP_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_DP_NO'});
var group_MO_BF_PARCELLE_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_BF_PARCELLE_NO'});
var group_MO_CS_BATIMENT = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_BATIMENT'});
var group_MO_CS_BATIMENT_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_BATIMENT_H'});
var group_MO_CS_COULEUR_ACCES_PLACE_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_ACCES_PLACE_H'});
var group_MO_CS_COULEUR_CHAMP_PRE_PATURAGE_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_CHAMP_PRE_PATURAGE_H'});
var group_MO_CS_COULEUR_CHEMIN_FER_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_CHEMIN_FER_H'});
var group_MO_CS_COULEUR_EAU_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_EAU_H'});
var group_MO_CS_COULEUR_FORET_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_FORET_H'});
var group_MO_CS_COULEUR_ILOT_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_ILOT_H'});
var group_MO_CS_COULEUR_JARDIN_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_JARDIN_H'});
var group_MO_CS_COULEUR_ROUTE_CHEMIN_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_ROUTE_CHEMIN_H'});
var group_MO_CS_COULEUR_TROTTOIR_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_COULEUR_TROTTOIR_H'});
var group_MO_CS_FORET_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_FORET_H'});
var group_MO_CS_LIMITE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_LIMITE'});
var group_MO_CS_OD_ECA_NO = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_OD_ECA_NO'});
var group_MO_CS_TEXTE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_CS_TEXTE'});
var group_MO_DivAdm_PLAN = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_DivAdm_PLAN'});
var group_MO_DivAdm_PLAN_CACHE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_DivAdm_PLAN_CACHE'});
var group_MO_LimTer_COMMUNE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_LimTer_COMMUNE'});
var group_MO_LimTer_COMMUNE_CACHE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_LimTer_COMMUNE_CACHE'});
var group_MO_OD_AUTRE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_AUTRE'});
var group_MO_OD_AUTRE_CORPS_BATIMENT = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_AUTRE_CORPS_BATIMENT'});
var group_MO_OD_BATIMENT_SOUT = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_BATIMENT_SOUT'});
var group_MO_OD_BATIMENT_SOUT_H = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_BATIMENT_SOUT_H'});
var group_MO_OD_COUVERT = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_COUVERT'});
var group_MO_OD_EAU_LS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_EAU_LS'});
var group_MO_OD_MUR = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_MUR'});
var group_MO_OD_PISCINE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_PISCINE'});
var group_MO_OD_PONT = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_PONT'});
var group_MO_OD_SENTIER = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_SENTIER'});
var group_MO_OD_TEXTE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_TEXTE'});
var group_MO_OD_VOIE_FERREE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MO_OD_VOIE_FERREE'});
var group_TT_3d = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TT_3d'});
var group_TT_conduite = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TT_conduite'});
var group_TT_conduite_HS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TT_conduite_HS'});
var group_TT_label = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TT_label'});
var group_TT_trame = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TT_trame'});
var group_Rseaulectrique = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Réseau électrique'});
var group_Rseaucheseauxouest = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Réseau cheseaux ouest'});
var group_RseaucheseauxEst = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Réseau cheseaux Est'});
var group_RseaucheseauxSud = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Réseau cheseaux Sud'});
var group_Collecteurscheseaux = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Collecteurs cheseaux'});
var group_Commercialisation = new ol.layer.Group({
                                layers: [lyr_Statutcommercialisationdonnesbaseewz_2,],
                                fold: 'open',
                                title: 'Commercialisation'});
var group_RsultatsimulationcentraleMigros = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Résultat simulation centrale Migros'});
var group_Infrastructuresettravaux = new ol.layer.Group({
                                layers: [lyr_InformationroutesRomanel_1,],
                                fold: 'close',
                                title: 'Infrastructures et travaux'});
var group_fonddecarte = new ol.layer.Group({
                                layers: [lyr_Positronretina_0,],
                                fold: 'close',
                                title: 'fond de carte'});

lyr_Positronretina_0.setVisible(true);lyr_InformationroutesRomanel_1.setVisible(true);lyr_Statutcommercialisationdonnesbaseewz_2.setVisible(true);lyr_Parcelles_3.setVisible(true);lyr_Etiquettesdesparcelles_4.setVisible(true);lyr_Btimentenprojet_5.setVisible(true);lyr_Btimentshorssol_6.setVisible(true);lyr_Btimentssoussol_7.setVisible(true);lyr_Objetsdivers_8.setVisible(true);lyr_Etiquettedesobjetsdivers_9.setVisible(true);lyr_InformationsRoutesCommunedeCheseaux_10.setVisible(true);lyr_Suiviprospectioncheseaux_11.setVisible(true);
var layersList = [group_fonddecarte,group_Infrastructuresettravaux,group_Commercialisation,group_CadastreMensurationofficielle,group_InformationsCommune,group_Statutcommercialisationdonnesewz];
lyr_InformationroutesRomanel_1.set('fieldAliases', {'fid': 'fid', 'Année': 'Année', 'Projet': 'Projet', 'Emplacement': 'Emplacement', 'Achevé': 'Achevé', });
lyr_Statutcommercialisationdonnesbaseewz_2.set('fieldAliases', {'fid': 'fid', 'egid': 'egid', 'egrid': 'egrid', 'Classe bât': 'Classe bât', 'Année de construction': 'Année de construction', 'Etages': 'Etages', 'Nombre de logements': 'Nombre de logements', 'Source de chauffage 1': 'Source de chauffage 1', 'Source de chauffage 2': 'Source de chauffage 2', 'Source de chaleur eau chaude 1': 'Source de chaleur eau chaude 1', 'Source de chaleur eau chaude 2': 'Source de chaleur eau chaude 2', 'Type de bâtiment': 'Type de bâtiment', 'Classe de vecteur énergétique': 'Classe de vecteur énergétique', 'SRE': 'SRE', 'Intérêt': 'Intérêt', 'Commentaire': 'Commentaire', 'ObjectId': 'ObjectId', 'Shape__Are': 'Shape__Are', 'Creator': 'Creator', 'perimeter2': 'perimeter2', 'kwh_updated': 'kwh_updated', 'kW_updated': 'kW_updated', 'Statut de commercialisation': 'Statut de commercialisation', 'Propriétaire': 'Propriétaire', 'Date de raccordement ': 'Date de raccordement ', 'Puissance contractualisable (kW)': 'Puissance contractualisable (kW)', 'N° Contrat': 'N° Contrat', 'Cout de raccordement (CHF)': 'Cout de raccordement (CHF)', 'Abonnement puissance (CHF/an)': 'Abonnement puissance (CHF/an)', 'Adresse': 'Adresse', 'N° parcelle': 'N° parcelle', });
lyr_Parcelles_3.set('fieldAliases', {'EGRIS_EGRI': 'EGRIS_EGRI', 'GENRE': 'GENRE', 'GENRE_TXT': 'GENRE_TXT', 'ID': 'ID', 'IDENTDN': 'IDENTDN', 'IDEX2000': 'IDEX2000', 'INTEGRAL_C': 'INTEGRAL_C', 'INTEGRAL_T': 'INTEGRAL_T', 'NUMERO': 'NUMERO', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', 'SUPERFICIE': 'SUPERFICIE', 'SUPERF_RF': 'SUPERF_RF', 'SUPERF_TOT': 'SUPERF_TOT', 'VALIDITE': 'VALIDITE', 'VALIDITE_T': 'VALIDITE_T', });
lyr_Etiquettesdesparcelles_4.set('fieldAliases', {'ID': 'ID', 'LABEL_TEXT': 'LABEL_TEXT', 'NUMERO': 'NUMERO', 'ORIENTATIO': 'ORIENTATIO', });
lyr_Btimentenprojet_5.set('fieldAliases', {'DATE1': 'DATE1', 'DESIGNATIO': 'DESIGNATIO', 'EN_VIGUEUR': 'EN_VIGUEUR', 'GENRE_TXT': 'GENRE_TXT', 'IDENTDN': 'IDENTDN', 'IDENTIFICA': 'IDENTIFICA', 'NOM': 'NOM', 'NUMERO': 'NUMERO', 'QUALITE_TX': 'QUALITE_TX', 'REGBL_EGID': 'REGBL_EGID', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', 'VALIDITE_T': 'VALIDITE_T', });
lyr_Btimentshorssol_6.set('fieldAliases', {'DESIGNAT_C': 'DESIGNAT_C', 'DESIGNAT_T': 'DESIGNAT_T', 'GENRE': 'GENRE', 'GENRE_TXT': 'GENRE_TXT', 'ID': 'ID', 'IDENTDN': 'IDENTDN', 'NUMERO': 'NUMERO', 'QUALITE': 'QUALITE', 'QUALITE_TX': 'QUALITE_TX', 'REGBL_EGID': 'REGBL_EGID', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_Btimentssoussol_7.set('fieldAliases', {'DESIGNAT_C': 'DESIGNAT_C', 'DESIGNAT_T': 'DESIGNAT_T', 'ID': 'ID', 'NUMERO': 'NUMERO', 'QUALITE': 'QUALITE', 'QUALITE_TX': 'QUALITE_TX', 'REGBL_EGID': 'REGBL_EGID', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_Objetsdivers_8.set('fieldAliases', {'GENRE': 'GENRE', 'GENRE_TXT': 'GENRE_TXT', 'ID': 'ID', 'QUALITE': 'QUALITE', 'QUALITE_TX': 'QUALITE_TX', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', });
lyr_Etiquettedesobjetsdivers_9.set('fieldAliases', {'GENRE': 'GENRE', 'GENRE_TXT': 'GENRE_TXT', 'ID': 'ID', 'LABEL_TEXT': 'LABEL_TEXT', 'NOM': 'NOM', 'ORIENTATIO': 'ORIENTATIO', });
lyr_InformationsRoutesCommunedeCheseaux_10.set('fieldAliases', {'fid': 'fid', 'Année': 'Année', 'Projet': 'Projet', 'Adresse': 'Adresse', 'Achevé': 'Achevé', });
lyr_Suiviprospectioncheseaux_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'egid': 'egid', 'Ville': 'Ville', 'egrid': 'egrid', 'Commentaire': 'Commentaire', 'Classe bât': 'Classe bât', 'Année de construction': 'Année de construction', 'Etages': 'Etages', 'Nombre de logements': 'Nombre de logements', 'Source de chauffage 1': 'Source de chauffage 1', 'Source de chauffage 2': 'Source de chauffage 2', 'Source de chaleur eau chaude 1': 'Source de chaleur eau chaude 1', 'Source de chaleur eau chaude 2': 'Source de chaleur eau chaude 2', 'Classe de vecteur énergétique': 'Classe de vecteur énergétique', 'interet': 'interet', 'SRE_updated': 'SRE_updated', 'kWh_updated': 'kWh_updated', 'kW_updated': 'kW_updated', 'thermos_chaleur': 'thermos_chaleur', 'thermos_puissance': 'thermos_puissance', 'N° Parcelle': 'N° Parcelle', 'EGID_2': 'EGID_2', 'Parcelle': 'Parcelle', 'X': 'X', 'Y': 'Y', 'Type de bâtiment': 'Type de bâtiment', 'Adresse': 'Adresse', 'Prio': 'Prio', 'Année de construction_2': 'Année de construction_2', 'Type de chauffage': 'Type de chauffage', 'Puissance kW': 'Puissance kW', 'Consommation chaleur totale  kWh/an': 'Consommation chaleur totale  kWh/an', 'Chauffage kWh/an': 'Chauffage kWh/an', 'ECS kWh/an': 'ECS kWh/an', 'ID Urbio': 'ID Urbio', 'Type de propriétaire': 'Type de propriétaire', 'Contact ': 'Contact ', 'Tel': 'Tel', 'mail': 'mail', 'Intérêt': 'Intérêt', 'Puissance contractualisable': 'Puissance contractualisable', 'Statut de commercialisation ': 'Statut de commercialisation ', 'Notes': 'Notes', });
lyr_InformationroutesRomanel_1.set('fieldImages', {'fid': 'TextEdit', 'Année': 'TextEdit', 'Projet': 'TextEdit', 'Emplacement': 'TextEdit', 'Achevé': 'CheckBox', });
lyr_Statutcommercialisationdonnesbaseewz_2.set('fieldImages', {'fid': 'TextEdit', 'egid': 'TextEdit', 'egrid': 'TextEdit', 'Classe bât': 'TextEdit', 'Année de construction': 'Range', 'Etages': 'Range', 'Nombre de logements': 'Range', 'Source de chauffage 1': 'TextEdit', 'Source de chauffage 2': 'TextEdit', 'Source de chaleur eau chaude 1': 'TextEdit', 'Source de chaleur eau chaude 2': 'TextEdit', 'Type de bâtiment': 'TextEdit', 'Classe de vecteur énergétique': 'TextEdit', 'SRE': 'TextEdit', 'Intérêt': 'TextEdit', 'Commentaire': 'TextEdit', 'ObjectId': 'TextEdit', 'Shape__Are': 'TextEdit', 'Creator': 'TextEdit', 'perimeter2': 'Range', 'kwh_updated': 'Range', 'kW_updated': 'Range', 'Statut de commercialisation': 'TextEdit', 'Propriétaire': 'TextEdit', 'Date de raccordement ': 'DateTime', 'Puissance contractualisable (kW)': 'Range', 'N° Contrat': 'TextEdit', 'Cout de raccordement (CHF)': 'Range', 'Abonnement puissance (CHF/an)': 'Range', 'Adresse': 'TextEdit', 'N° parcelle': 'Range', });
lyr_Parcelles_3.set('fieldImages', {'EGRIS_EGRI': 'TextEdit', 'GENRE': 'TextEdit', 'GENRE_TXT': 'TextEdit', 'ID': 'TextEdit', 'IDENTDN': 'TextEdit', 'IDEX2000': 'TextEdit', 'INTEGRAL_C': 'TextEdit', 'INTEGRAL_T': 'TextEdit', 'NUMERO': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', 'SUPERFICIE': 'TextEdit', 'SUPERF_RF': 'TextEdit', 'SUPERF_TOT': 'TextEdit', 'VALIDITE': 'TextEdit', 'VALIDITE_T': 'TextEdit', });
lyr_Etiquettesdesparcelles_4.set('fieldImages', {'ID': 'TextEdit', 'LABEL_TEXT': 'TextEdit', 'NUMERO': 'TextEdit', 'ORIENTATIO': 'TextEdit', });
lyr_Btimentenprojet_5.set('fieldImages', {'DATE1': '', 'DESIGNATIO': '', 'EN_VIGUEUR': '', 'GENRE_TXT': '', 'IDENTDN': '', 'IDENTIFICA': '', 'NOM': '', 'NUMERO': '', 'QUALITE_TX': '', 'REGBL_EGID': '', 'SHAPE_AREA': '', 'SHAPE_LEN': '', 'VALIDITE_T': '', });
lyr_Btimentshorssol_6.set('fieldImages', {'DESIGNAT_C': '', 'DESIGNAT_T': '', 'GENRE': '', 'GENRE_TXT': '', 'ID': '', 'IDENTDN': '', 'NUMERO': '', 'QUALITE': '', 'QUALITE_TX': '', 'REGBL_EGID': '', 'SHAPE_AREA': '', 'SHAPE_LEN': '', });
lyr_Btimentssoussol_7.set('fieldImages', {'DESIGNAT_C': 'TextEdit', 'DESIGNAT_T': 'TextEdit', 'ID': 'TextEdit', 'NUMERO': 'TextEdit', 'QUALITE': 'TextEdit', 'QUALITE_TX': 'TextEdit', 'REGBL_EGID': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', });
lyr_Objetsdivers_8.set('fieldImages', {'GENRE': '', 'GENRE_TXT': '', 'ID': '', 'QUALITE': '', 'QUALITE_TX': '', 'SHAPE_AREA': '', 'SHAPE_LEN': '', });
lyr_Etiquettedesobjetsdivers_9.set('fieldImages', {'GENRE': 'TextEdit', 'GENRE_TXT': 'TextEdit', 'ID': 'TextEdit', 'LABEL_TEXT': 'TextEdit', 'NOM': 'TextEdit', 'ORIENTATIO': 'TextEdit', });
lyr_InformationsRoutesCommunedeCheseaux_10.set('fieldImages', {'fid': 'TextEdit', 'Année': 'TextEdit', 'Projet': 'TextEdit', 'Adresse': 'TextEdit', 'Achevé': 'CheckBox', });
lyr_Suiviprospectioncheseaux_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'egid': 'Range', 'Ville': 'TextEdit', 'egrid': 'TextEdit', 'Commentaire': 'TextEdit', 'Classe bât': 'TextEdit', 'Année de construction': 'Range', 'Etages': 'Range', 'Nombre de logements': 'Range', 'Source de chauffage 1': 'TextEdit', 'Source de chauffage 2': 'TextEdit', 'Source de chaleur eau chaude 1': 'TextEdit', 'Source de chaleur eau chaude 2': 'TextEdit', 'Classe de vecteur énergétique': 'TextEdit', 'interet': 'TextEdit', 'SRE_updated': 'Range', 'kWh_updated': 'Range', 'kW_updated': 'Range', 'thermos_chaleur': 'TextEdit', 'thermos_puissance': 'TextEdit', 'N° Parcelle': 'Range', 'EGID_2': 'TextEdit', 'Parcelle': 'Range', 'X': 'TextEdit', 'Y': 'TextEdit', 'Type de bâtiment': 'TextEdit', 'Adresse': 'TextEdit', 'Prio': 'Range', 'Année de construction_2': 'TextEdit', 'Type de chauffage': 'TextEdit', 'Puissance kW': 'TextEdit', 'Consommation chaleur totale  kWh/an': 'TextEdit', 'Chauffage kWh/an': 'TextEdit', 'ECS kWh/an': 'TextEdit', 'ID Urbio': 'Range', 'Type de propriétaire': 'TextEdit', 'Contact ': 'TextEdit', 'Tel': 'TextEdit', 'mail': 'TextEdit', 'Intérêt': 'TextEdit', 'Puissance contractualisable': 'TextEdit', 'Statut de commercialisation ': 'TextEdit', 'Notes': 'TextEdit', });
lyr_InformationroutesRomanel_1.set('fieldLabels', {'fid': 'hidden field', 'Année': 'header label - always visible', 'Projet': 'header label - always visible', 'Emplacement': 'hidden field', 'Achevé': 'hidden field', });
lyr_Statutcommercialisationdonnesbaseewz_2.set('fieldLabels', {'fid': 'hidden field', 'egid': 'header label - always visible', 'egrid': 'hidden field', 'Classe bât': 'hidden field', 'Année de construction': 'header label - always visible', 'Etages': 'header label - always visible', 'Nombre de logements': 'hidden field', 'Source de chauffage 1': 'hidden field', 'Source de chauffage 2': 'hidden field', 'Source de chaleur eau chaude 1': 'hidden field', 'Source de chaleur eau chaude 2': 'hidden field', 'Type de bâtiment': 'header label - always visible', 'Classe de vecteur énergétique': 'header label - always visible', 'SRE': 'hidden field', 'Intérêt': 'hidden field', 'Commentaire': 'hidden field', 'ObjectId': 'hidden field', 'Shape__Are': 'hidden field', 'Creator': 'hidden field', 'perimeter2': 'hidden field', 'kwh_updated': 'hidden field', 'kW_updated': 'hidden field', 'Statut de commercialisation': 'hidden field', 'Propriétaire': 'hidden field', 'Date de raccordement ': 'hidden field', 'Puissance contractualisable (kW)': 'hidden field', 'N° Contrat': 'hidden field', 'Cout de raccordement (CHF)': 'hidden field', 'Abonnement puissance (CHF/an)': 'hidden field', 'Adresse': 'header label - always visible', 'N° parcelle': 'header label - always visible', });
lyr_Parcelles_3.set('fieldLabels', {'EGRIS_EGRI': 'hidden field', 'GENRE': 'header label - always visible', 'GENRE_TXT': 'hidden field', 'ID': 'hidden field', 'IDENTDN': 'hidden field', 'IDEX2000': 'hidden field', 'INTEGRAL_C': 'hidden field', 'INTEGRAL_T': 'hidden field', 'NUMERO': 'header label - always visible', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', 'SUPERFICIE': 'hidden field', 'SUPERF_RF': 'hidden field', 'SUPERF_TOT': 'hidden field', 'VALIDITE': 'hidden field', 'VALIDITE_T': 'hidden field', });
lyr_Etiquettesdesparcelles_4.set('fieldLabels', {'ID': 'hidden field', 'LABEL_TEXT': 'hidden field', 'NUMERO': 'header label - always visible', 'ORIENTATIO': 'hidden field', });
lyr_Btimentenprojet_5.set('fieldLabels', {'DATE1': 'hidden field', 'DESIGNATIO': 'header label - always visible', 'EN_VIGUEUR': 'hidden field', 'GENRE_TXT': 'hidden field', 'IDENTDN': 'hidden field', 'IDENTIFICA': 'hidden field', 'NOM': 'header label - always visible', 'NUMERO': 'hidden field', 'QUALITE_TX': 'hidden field', 'REGBL_EGID': 'hidden field', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', 'VALIDITE_T': 'hidden field', });
lyr_Btimentshorssol_6.set('fieldLabels', {'DESIGNAT_C': 'header label - always visible', 'DESIGNAT_T': 'hidden field', 'GENRE': 'header label - always visible', 'GENRE_TXT': 'hidden field', 'ID': 'hidden field', 'IDENTDN': 'hidden field', 'NUMERO': 'hidden field', 'QUALITE': 'hidden field', 'QUALITE_TX': 'hidden field', 'REGBL_EGID': 'hidden field', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', });
lyr_Btimentssoussol_7.set('fieldLabels', {'DESIGNAT_C': 'header label - always visible', 'DESIGNAT_T': 'hidden field', 'ID': 'hidden field', 'NUMERO': 'hidden field', 'QUALITE': 'hidden field', 'QUALITE_TX': 'hidden field', 'REGBL_EGID': 'header label - always visible', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', });
lyr_Objetsdivers_8.set('fieldLabels', {'GENRE': 'header label - always visible', 'GENRE_TXT': 'hidden field', 'ID': 'hidden field', 'QUALITE': 'hidden field', 'QUALITE_TX': 'hidden field', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', });
lyr_Etiquettedesobjetsdivers_9.set('fieldLabels', {'GENRE': 'header label - always visible', 'GENRE_TXT': 'hidden field', 'ID': 'hidden field', 'LABEL_TEXT': 'hidden field', 'NOM': 'header label - always visible', 'ORIENTATIO': 'hidden field', });
lyr_InformationsRoutesCommunedeCheseaux_10.set('fieldLabels', {'fid': 'hidden field', 'Année': 'header label - always visible', 'Projet': 'header label - always visible', 'Adresse': 'hidden field', 'Achevé': 'hidden field', });
lyr_Suiviprospectioncheseaux_11.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'egid': 'header label - always visible', 'Ville': 'hidden field', 'egrid': 'hidden field', 'Commentaire': 'hidden field', 'Classe bât': 'hidden field', 'Année de construction': 'header label - always visible', 'Etages': 'header label - always visible', 'Nombre de logements': 'header label - always visible', 'Source de chauffage 1': 'hidden field', 'Source de chauffage 2': 'hidden field', 'Source de chaleur eau chaude 1': 'hidden field', 'Source de chaleur eau chaude 2': 'hidden field', 'Classe de vecteur énergétique': 'header label - always visible', 'interet': 'hidden field', 'SRE_updated': 'hidden field', 'kWh_updated': 'hidden field', 'kW_updated': 'hidden field', 'thermos_chaleur': 'hidden field', 'thermos_puissance': 'hidden field', 'N° Parcelle': 'header label - always visible', 'EGID_2': 'hidden field', 'Parcelle': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', 'Type de bâtiment': 'hidden field', 'Adresse': 'header label - always visible', 'Prio': 'header label - always visible', 'Année de construction_2': 'hidden field', 'Type de chauffage': 'hidden field', 'Puissance kW': 'hidden field', 'Consommation chaleur totale  kWh/an': 'hidden field', 'Chauffage kWh/an': 'hidden field', 'ECS kWh/an': 'hidden field', 'ID Urbio': 'hidden field', 'Type de propriétaire': 'hidden field', 'Contact ': 'hidden field', 'Tel': 'hidden field', 'mail': 'hidden field', 'Intérêt': 'hidden field', 'Puissance contractualisable': 'hidden field', 'Statut de commercialisation ': 'hidden field', 'Notes': 'hidden field', });
lyr_Suiviprospectioncheseaux_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});