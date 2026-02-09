sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,  JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("com.dom.project1.controller.View1", {
       onInit: function () {

   var oModel = this.getOwnerComponent().getModel();
   this.getView().setModel(oModel);

},

        onSubmit : function() {
            var oModel = this.getOwnerComponent().getModel();

             var  sName   = oModel.getProperty("/name");
             var sAge  = oModel.getProperty("/age");
             var oNameInput  = this.byId('nameinput');
             var oAgeinput    = this.byId('ageinput');

             oNameInput.setValueState('None');
             oAgeinput.setValueState('None');

             if(!sName)  {
                  oNameInput.setValueState("Error");
                  oNameInput.setValueStateText("name is required");

                  oNameInput.focus();


             }

             if(!sAge)  {
                 oAgeinput.setValueState("Error");
                 oAgeinput.setValueStateText("Age is required");

                 oAgeinput.focus();
             }

             if(!sName || !sAge)  {

                  MessageToast.show("Please enter name and age ");
                  return;

             }

              this.getOwnerComponent()
                .getRouter()
                .navTo("RouteView2"); 

            


             console.log(sAge, sName);
             MessageToast.show(`Submitted :  Name ${sName} and Age ${sAge} ` );

        }
    });
});