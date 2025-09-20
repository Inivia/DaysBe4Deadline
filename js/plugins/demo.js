//
/*:
 * @plugindesc 对话框相关调整
 * @author 乌枫Raven
 * @param UseOwnChoiceList
 * @text 是否自定义选项框图案
 * @type boolean
 * @default true
 * 
 * @param ItemAdj_w
 * @text 选项宽度调整
 * @type number
 * @default 0
 * 
 * @param ItemAdj_h
 * @text 选项高度调整
 * @type number
 * @default 0
 */
(function(){
    "use strict";
	var pluginName = "demo";
	var parameters = PluginManager.parameters(pluginName);
    var UseOwnChoiceList = eval(parameters["UseOwnChoiceList"]) || true;
    var ItemAdj_w = Number(parameters["ItemAdj_w"] || "0");
    var ItemAdj_w = Number(parameters["ItemAdj_w"] || "0");
	//自定义选项框
	//背景 ChoiceBack 未选择 ChoiceDefault 选择 Chosen
	//修改背景
	// var _Window_ChoiceList_updateBackground = Window_ChoiceList.prototype.updateBackground;
	// Window_ChoiceList.prototype.updateBackground = function (){
	// 	if (UseOwnChoiceList) {
    //         //绘制背景
	// 		var filename = "ChoiceBack";
    //         var _x = 0;
    //         var _y = 0;
	// 		var img = ImageManager.loadSystem(filename);
    //         if (img.isReady()) {
    //             var sprite = new Sprite(img);
    //             sprite.x = _x;
    //             sprite.y = _y;
    //             this.addChildToBack(sprite);
    //         }
	//     }

	// 	_Window_ChoiceList_updateBackground.apply(this, arguments);

	// };

    //按选择与未选择加载选项
    var _Window_ChoiceList_drawItem = Window_ChoiceList.prototype.drawItem;
    Window_ChoiceList.prototype.drawItem = function (index) {
        _Window_ChoiceList_drawItem.apply(this, arguments);//保持原生成选项不变
        if (UseOwnChoiceList) {
            var itemW = this.itemWidth(); 
            var itemH = this.itemHeight();
            var _x=0;
            var _y=0;
            if (index === this.index()) {
                //绘制被选项
                //console.log("1");
                var sprite = new Sprite(this.chosen);
            }
            else {
                //绘制未被选择项
                //console.log("0");
                var sprite = new Sprite(this.choiceDefault);
            }
            sprite.x = _x;
            sprite.y = _y + index*itemH;
            this.addChildToBack(sprite);
            this.SpriteList.push(sprite);
            this.spnum++;
        }

    };
    Window_ChoiceList.prototype.loadBitmap = function () {
        this.chosen = ImageManager.loadSystem("Chosen");
        this.choiceDefault = ImageManager.loadSystem("ChoiceDefault");
        this.SpriteList = [];
        this.spnum=0;
    }
    var _Window_ChoiceList_initialize = Window_ChoiceList.prototype.initialize;
    Window_ChoiceList.prototype.initialize = function(messageWindow) {
        _Window_ChoiceList_initialize.apply(this, arguments);
        if (UseOwnChoiceList) {
            this.loadBitmap();
        }
    }

    var _Window_Selectable_updateCursor=Window_Selectable.prototype.updateCursor;
    Window_ChoiceList.prototype.updateCursor = function () {
        _Window_Selectable_updateCursor.apply(this, arguments);
        if (UseOwnChoiceList && this.spnum!==0){
            for (var i=0; i<this.spnum;i++) {
                this.removeChild(this.SpriteList[i]);
            }
            this.SpriteList = [];
            this.refresh();
        }
    }

})();