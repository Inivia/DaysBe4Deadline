/*:
 * @plugindesc 【多周目】全局数据存储
 * @author 乌枫Raven
 * @param ■ 基本
 *
 * @param Storage Key
 * @text 存储键
 * @type string
 * @desc [WEB] 保存名称；如果要在一个网站上发布多个游戏，请为每个游戏使用不同的名称
 * @default Global-Data
 * @help
 *  ■ 插件命令
 * ------------------------------------------------------------
 *
 * ● 全局保存x号变量的数值
 * 保存变量 x
 * SaveVariable x
 * 
 * ● 全局保存x号开关的状态
 * 保存开关 x
 * SaveSwitch x
 * 
 * ● 读取x号变量
 * 加载变量 x
 * LoadVariable x
 * 
 * ● 读取x号开关
 * 加载开关 x
 * LoadSwitch x
 * 
 * ●清空所有存储
 * clear
 *
 */
(function(global){
    'use strict';
    var GlobalSave={
        name: 'Global_Data_Save', //插件名称
    };
    //插件页面的全局设定
    GlobalSave.settings = ( function(){//(function(){})()表示定义后立即调用的匿名函数
        var parameters = PluginManager.parameters(GlobalSave.name);
        return {
            storageKey: String(parameters['Storage Key'] || 'Global-Data'),
        }
    }
    )();
    //文件保存路径
    GlobalSave.saveSlotID = 'Global-Data';
    
    //存储数据的结构
    //操作:保存，加载回原开关、变量，删除指定数据，清空
    var DataItem = (function () {
        function DataItem (){
            this._data={
                Variables:[],
                Switches:[],
            };
        }
        //从内存中读取
        DataItem.prototype.LoadFromMem = function () {
            try {
                var json = StorageManager.load(GlobalSave.saveSlotID);
                var obj = JSON.parse(json);
                return obj.Data|| {};
            } catch (_e) {
                return {};
            }
        };

        DataItem.prototype.iniLoad = function () {
            var data = this.LoadFromMem();
            // console.log("Loading data...")
            // console.log(data);
            this._data.Variables = data.Variables || {};
            this._data.Switches = data.Switches || {};
        };
        //清空存储
        DataItem.prototype.clear = function () {
            this._data.Variables = [];
            this._data.Switches = [];
            StorageManager.save(GlobalSave.saveSlotID, JSON.stringify({
                Data:this._data
            }));
        }

        //储存变量
        DataItem.prototype.SaveVari= function (id) {
            if (!$gameVariables._data[id]) return;
            this._data.Variables[id]=$gameVariables._data[id];
            // console.log("save var"+id);
            // console.log($gameVariables._data[id]);
            StorageManager.save(GlobalSave.saveSlotID, JSON.stringify({
                Data: this._data
            }));
        };
        //储存开关
        DataItem.prototype.SaveSwit= function (id) {
            console.log("swit"+id+"=");
            console.log($gameSwitches._data[id]);
            if ($gameSwitches._data[id]==undefined) return;
            this._data.Switches[id]=$gameSwitches._data[id];
            // console.log("save swit"+id);
            // console.log($gameSwitches._data[id]);
            StorageManager.save(GlobalSave.saveSlotID, JSON.stringify({
                Data: this._data
            }));
        };
        //加载变量
        DataItem.prototype.LoadVari= function (id) {
            this.iniLoad();
            if (!this._data.Variables[id]) return;
            $gameVariables._data[id]=this._data.Variables[id];
            // console.log("load var"+id);
            // console.log(this._data.Variables[id]);
        };
        //加载开关
        DataItem.prototype.LoadSwit = function (id) {
            this.iniLoad();
            if (this._data.Switches[id]==undefined) return;
            $gameSwitches._data[id]=this._data.Switches[id];
            // console.log("load swit"+id);
            // console.log(this._data.Switches[id]);
        };
        return new DataItem;
    })();

    GlobalSave.Manager=DataItem;

    //存储管理
    //本地路径
    var upstream_StorageManager_localFilePath = StorageManager.localFilePath;
    StorageManager.localFilePath = function (savefileId) {
        if (savefileId === GlobalSave.saveSlotID) {
            return this.localFileDirectoryPath() + 'global_data.rpgsave';
        }
        return upstream_StorageManager_localFilePath.apply(this, arguments);
    };
    //网页路径
    var upstream_StorageManager_webStorageKey = StorageManager.webStorageKey;
    StorageManager.webStorageKey = function (savefileId) {
        if (savefileId === GlobalSave.saveSlotID) {
            return GlobalSave.settings.storageKey;
        }
        return upstream_StorageManager_webStorageKey.apply(this, arguments);
    };

    //启动初始化
    /*
    Scene_Boot.prototype.start = function () {
        DataItem.iniLoad();
    };
    */
    //插件指令
    var upstream_Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        switch (command) {
            case '保存变量':
            case 'SaveVariable':
                var id = ~~Number(args[0]);
                DataItem.SaveVari(id);
                return;
            case '保存开关':
            case 'SaveSwitch':
                var id = ~~Number(args[0]);
                DataItem.SaveSwit(id);
                return;
            case '加载变量':
            case 'LoadVariable':
                var id = ~~Number(args[0]);
                DataItem.LoadVari(id);
                return;
            case '加载开关':
            case 'LoadSwitch':
                var id = ~~Number(args[0]);
                DataItem.LoadSwit(id);
                return;
            case 'clear':
                DataItem.clear();
        }
        upstream_Game_Interpreter_pluginCommand.apply(this, arguments);
    };
    global.GlobalSave = GlobalSave;
})(this);