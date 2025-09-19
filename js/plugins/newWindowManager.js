//全方面调整对话窗口和选项框位置
//用于RPGmaker MV
/*:
 * @plugindesc 对话窗口调整集成
 * @author 乌枫Raven
 *
 * @param adjustOnBattle
 * @text 战斗中启用
 * @desc 在战斗时也适用该调整
 * @default false
 * @type boolean
 * 
 * @param adjustWindowChoiceList
 * @text 是否调整选项框
 * @type boolean
 * @desc 调整选项框位置开关
 * @default true
 * 
 * @param ChoiceList_x
 * @text 选项框水平移动
 * @type number
 * @desc 右侧选项框左移，左侧选项框右移
 * @min 0
 * @default 0
 * 
 * @param ChoiceList_y
 * @text 选项框垂直移动
 * @type number
 * @desc 下移
 * @default 0
 * 
 * @param adjustMessageWindow
 * @text 是否调整对话框窗口
 * @type boolean
 * @default true
 * 
 * @param Message_x
 * @text 对话框宽度缩小
 * @type number
 * @default 0
 * 
 * @param Message_y
 * @text 对话框高度缩小
 * @type number
 * @default 0
 * 
 * @help
 *
 */
(function(){
	"use strict";
	var pluginName = "newWindowManager";
	var parameters = PluginManager.parameters(pluginName);
	var adjustWindowChoiceList = eval(parameters["adjustWindowChoiceList"]) || true;
	var ChoiceList_x = Number(parameters["ChoiceList_x"] || "0");
	var ChoiceList_y = Number(parameters["ChoiceList_y"] || "0");
	var adjustOnBattle = eval(parameters["adjustOnBattle"]) || false;
	var adjustMessageWindow = eval(parameters["adjustMessageWindow"]) || true;
	var Message_x = Number(parameters["Message_x"] || "0");
	var Message_y = Number(parameters["Message_y"] || "0");

	//调整选项框位置
	var _Window_ChoiceList_updatePlacement = Window_ChoiceList.prototype.updatePlacement;
	Window_ChoiceList.prototype.updatePlacement = function() {
		_Window_ChoiceList_updatePlacement.apply(this, arguments);
		var adjustValue_x = 0;
		var adjustValue_y = 0;
		if ((!$gameParty.inBattle() || adjustOnBattle)&& adjustWindowChoiceList) {
			adjustValue_x = ChoiceList_x;
			adjustValue_y = ChoiceList_y;
		}
		var positionType = $gameMessage.choicePositionType();
		if (positionType === 2) {
			this.x -= adjustValue_x;
		} else if (positionType === 0) {
			this.x += adjustValue_x;
		}
		this.y += adjustValue_y;
	};

	//调整对话框大小
	var _Window_Message_updatePlacement = Window_Message.prototype.updatePlacement;
	Window_Message.prototype.updatePlacement = function() {
		_Window_Message_updatePlacement.apply(this, arguments);
		var adjustValue_x = 0;
		var adjustValue_y = 0;
		if (!$gameParty.inBattle() || adjustOnBattle) {
			if (adjustMessageWindow) {
				adjustValue_x = Message_x;
				adjustValue_y = Message_y;
			}
		}
		this.x = adjustValue_x;
		this.width = Graphics.boxWidth - (adjustValue_x * 2);
		this.height -= adjustValue_y; 
		var positionType = $gameMessage.positionType();
		if (positionType === 2) {
			this.y += adjustValue_y;
		}
		else if (positionType === 1) {
			this.y += adjustValue_y/2;
		}
	};
	//调整文字起始位置
})();