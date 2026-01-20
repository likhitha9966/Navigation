sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.project3012.project3012.controller.Nav1", {
        
        onNavigation: function() {
            this.getOwnerComponent().getRouter().navTo("nav2");
     
        },
        onNavBack1: function() {

            history.go(-1);
        }
    });
  });