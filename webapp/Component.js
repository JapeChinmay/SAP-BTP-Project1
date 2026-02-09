sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/dom/project1/model/models"
], (UIComponent, JSONModel, models) => {
    "use strict";

    return UIComponent.extend("com.dom.project1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            UIComponent.prototype.init.apply(this, arguments);

          
            this.setModel(models.createDeviceModel(), "device");

           
            var oData = {
                name: "",
                age: ""
            };

            var oModel = new JSONModel(oData);
            this.setModel(oModel);   // default model

           
            this.getRouter().initialize();
        }
    });
});
