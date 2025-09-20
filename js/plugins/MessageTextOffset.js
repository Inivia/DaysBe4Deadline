/*:
 * @plugindesc 当消息窗口位于底部且使用透明背景时，文字按指定偏移量偏移。
 * @author hailing 
 *
 * @param Offset
 * @text 文字偏移量
 * @desc 透明底栏窗口的文字X轴偏移量（像素）
 * @type number
 * @default 275
 * 
 * @param F_Offest
 * @text 启用脸图时文字偏移量
 * @type number
 * @default 50
 */

(function () {
    // 获取插件参数
    var parameters = PluginManager.parameters('MessageTextOffset');
    var textOffset = Number(parameters['Offset'] || 275);
    var F_Offest = Number(parameters["F_Offest"] || 50);
    // 保存原始方法
    var _Window_Message_initialize = Window_Message.prototype.initialize;
    var _Window_Message_updatePlacement = Window_Message.prototype.updatePlacement;
    var _Window_Message_processNormalCharacter = Window_Message.prototype.processNormalCharacter;

    Window_Message.prototype.initialize = function () {
        _Window_Message_initialize.call(this);
        this._isBottomTransparent = false;
    };

    // 判断窗口类型
    Window_Message.prototype.updatePlacement = function () {
        _Window_Message_updatePlacement.call(this);
        // positionType=2表示底部，background=2表示透明背景
        this._isBottomTransparent = (
            $gameMessage.positionType() === 2 &&
            $gameMessage.background() === 2
        );
    };

    // 应用偏移逻辑
    Window_Message.prototype.processNormalCharacter = function (textState) {
        if (this._isBottomTransparent) {
            textState.x += textOffset; // 应用偏移
            if ($gameMessage.faceName() !== "") textState.x +=F_Offest;
        }
        _Window_Message_processNormalCharacter.call(this, textState);
        if (this._isBottomTransparent) {
            textState.x -= textOffset; // 恢复原始位置
            if ($gameMessage.faceName() !== "") textState.x -=F_Offest;
        }
    };
})();