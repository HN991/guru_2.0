//window.lib = window.lib||{};
(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];

// library properties:
lib.properties = {
	width: 550,
	height: 400,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: []
};

lib.ssMetadata = [];

lib.updateListCache = function (cacheList) {		
	for(var i = 0; i < cacheList.length; i++) {		
		if(cacheList[i].cacheCanvas)		
			cacheList[i].updateCache();		
	}		
};		

lib.addElementsToCache = function (textInst, cacheList) {		
	var cur = textInst;		
	while(cur != exportRoot) {		
		if(cacheList.indexOf(cur) != -1)		
			break;		
		cur = cur.parent;		
	}		
	if(cur != exportRoot) {	//we have found an element in the list		
		var cur2 = textInst;		
		var index = cacheList.indexOf(cur);		
		while(cur2 != cur) { //insert all it's children just before it		
			cacheList.splice(index, 0, cur2);		
			cur2 = cur2.parent;		
			index++;		
		}		
	}		
	else {	//append element and it's parents in the array		
		cur = textInst;		
		while(cur != exportRoot) {		
			cacheList.push(cur);		
			cur = cur.parent;		
		}		
	}		
};		

lib.gfontAvailable = function(family, totalGoogleCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);		

	loadedGoogleCount++;		
	if(loadedGoogleCount == totalGoogleCount) {		
		lib.updateListCache(gFontsUpdateCacheList);		
	}		
};		

lib.tfontAvailable = function(family, totalTypekitCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);		

	loadedTypekitCount++;		
	if(loadedTypekitCount == totalTypekitCount) {		
		lib.updateListCache(tFontsUpdateCacheList);		
	}		
};
// symbols:



// stage content:
(lib.demo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66FF00").s().p("AlSFTQiNiNABjGQgBjFCNiNQCMiMDGgBQDHABCMCMQCNCNgBDFQABDGiNCNQiMCMjHABQjGgBiMiMg");
	this.shape.setTransform(113.1,126.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#64F609").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiNDGABQDHgBCMCNQCNCMgBDGQABDHiNCMQiMCNjHgBQjGABiMiNg");
	this.shape_1.setTransform(124.1,132.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#62ED12").s().p("AlSFTQiMiMAAjHQAAjGCMiMQCMiNDGAAQDHAACMCNQCNCMAADGQAADHiNCMQiMCMjHAAQjGAAiMiMg");
	this.shape_2.setTransform(135.2,138.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#61E51A").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiNDGABQDHgBCMCNQCNCMgBDGQABDHiNCMQiMCNjHgBQjGABiMiNg");
	this.shape_3.setTransform(146.3,144.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#5FDC23").s().p("AlSFTQiNiMAAjHQAAjGCNiMQCMiNDGABQDHgBCMCNQCMCMAADGQAADHiMCMQiMCNjHgBQjGABiMiNg");
	this.shape_4.setTransform(157.3,150.8);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#5DD32C").s().p("AlSFTQiNiNABjGQgBjFCNiNQCMiMDGAAQDHAACMCMQCNCNgBDFQABDGiNCNQiMCNjHAAQjGAAiMiNg");
	this.shape_5.setTransform(168.4,156.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5BCA35").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiMDGAAQDHAACMCMQCNCMgBDGQABDHiNCMQiMCNjHAAQjGAAiMiNg");
	this.shape_6.setTransform(179.5,163.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#5AC13E").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCNiMDFgBQDGABCNCMQCMCNABDFQgBDGiMCNQiNCMjGABQjFgBiNiMg");
	this.shape_7.setTransform(190.5,169.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#58B946").s().p("AlSFTQiNiNABjGQgBjFCNiNQCMiMDGgBQDHABCMCMQCNCNgBDFQABDGiNCNQiMCMjHABQjGgBiMiMg");
	this.shape_8.setTransform(201.6,175.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#56B04F").s().p("AlSFTQiNiMAAjHQAAjGCNiMQCMiNDGAAQDHAACMCNQCMCMAADGQAADHiMCMQiMCMjHAAQjGAAiMiMg");
	this.shape_9.setTransform(212.7,181.6);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#54A758").s().p("AlSFTQiMiNgBjGQABjFCMiNQCNiNDFAAQDGAACNCNQCMCNABDFQgBDGiMCNQiNCMjGABQjFgBiNiMg");
	this.shape_10.setTransform(223.7,187.8);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#539E61").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiNDGABQDHgBCMCNQCNCMgBDGQABDHiNCMQiMCNjHgBQjGABiMiNg");
	this.shape_11.setTransform(234.8,194);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#51956A").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCNiMDFgBQDGABCNCMQCMCNABDFQgBDGiMCNQiNCNjGAAQjFAAiNiNg");
	this.shape_12.setTransform(245.9,200.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#4F8D72").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiMDFAAQDGAACNCMQCMCMABDGQgBDHiMCMQiNCNjGAAQjFAAiNiNg");
	this.shape_13.setTransform(256.9,206.3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#4D847B").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCMiMDGgBQDHABCMCMQCMCNAADFQAADGiMCNQiMCMjHABQjGgBiMiMg");
	this.shape_14.setTransform(268,212.5);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#4C7B84").s().p("AlSFTQiMiNgBjGQABjFCMiNQCNiMDFgBQDGABCNCMQCMCNABDFQgBDGiMCNQiNCMjGABQjFgBiNiMg");
	this.shape_15.setTransform(279.1,218.7);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#4A728D").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiNDGAAQDHAACMCNQCNCMgBDGQABDHiNCMQiMCMjHAAQjGAAiMiMg");
	this.shape_16.setTransform(290.2,224.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#486A95").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCNiNDFAAQDGAACNCNQCMCNAADFQAADGiMCNQiNCMjGABQjFgBiNiMg");
	this.shape_17.setTransform(301.2,231);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#46619E").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiNDFABQDGgBCNCNQCMCMABDGQgBDHiMCMQiNCNjGgBQjFABiNiNg");
	this.shape_18.setTransform(312.3,237.2);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#4558A7").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCMiMDGAAQDHAACMCMQCMCNAADFQAADGiMCNQiMCNjHAAQjGAAiMiNg");
	this.shape_19.setTransform(323.4,243.3);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#434FB0").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiMDFAAQDGAACNCMQCMCMABDGQgBDHiMCMQiNCNjGAAQjFAAiNiNg");
	this.shape_20.setTransform(334.4,249.5);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#4146B9").s().p("AlSFTQiMiNgBjGQABjFCMiNQCNiMDFgBQDGABCNCMQCNCNAADFQAADGiNCNQiNCMjGABQjFgBiNiMg");
	this.shape_21.setTransform(345.5,255.7);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#3F3EC1").s().p("AlSFTQiNiNAAjGQAAjFCNiNQCNiMDFgBQDGABCNCMQCMCNAADFQAADGiMCNQiNCMjGABQjFgBiNiMg");
	this.shape_22.setTransform(356.6,261.9);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#3E35CA").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiNDFAAQDGAACNCNQCMCMABDGQgBDHiMCMQiNCMjGAAQjFAAiNiMg");
	this.shape_23.setTransform(367.6,268);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#3C2CD3").s().p("AlSFTQiMiNAAjGQAAjFCMiNQCMiNDGAAQDHAACMCNQCNCNAADFQAADGiNCNQiMCMjHAAQjGAAiMiMg");
	this.shape_24.setTransform(378.7,274.2);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#3A23DC").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiNDFABQDGgBCNCNQCMCMABDGQgBDHiMCMQiNCNjGgBQjFABiNiNg");
	this.shape_25.setTransform(389.8,280.4);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#381AE5").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiNDFABQDGgBCNCNQCNCMAADGQAADHiNCMQiNCNjGgBQjFABiNiNg");
	this.shape_26.setTransform(400.8,286.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#3712ED").s().p("AlSFTQiNiMABjHQgBjGCNiMQCMiMDGAAQDHAACMCMQCNCMgBDGQABDHiNCMQiMCNjHAAQjGAAiMiNg");
	this.shape_27.setTransform(411.9,292.7);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#3509F6").s().p("AlSFTQiMiMgBjHQABjGCMiMQCNiNDFABQDGgBCNCNQCMCMABDGQgBDHiMCMQiNCNjGgBQjFABiNiNg");
	this.shape_28.setTransform(423,298.9);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#3300FF").s().p("AlSFTQiMiNAAjGQAAjFCMiNQCMiMDGgBQDHABCMCMQCNCNAADFQAADGiNCNQiMCMjHABQjGgBiMiMg");
	this.shape_29.setTransform(434,305.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(340.1,278.1,96,96);

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;