var size = 0;
var placement = 'point';
function categories_InformationsRoutesCommunedeCheseaux_10(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'False':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(96,209,56,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.028}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'True':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(241,45,21,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.028}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_InformationsRoutesCommunedeCheseaux_10 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Achevé");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_InformationsRoutesCommunedeCheseaux_10(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
