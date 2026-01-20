sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.likhitha.project1.project1.controller.main", {
        onNavigate: function() {
            this.getOwnerComponent().getRouter().navTo("nav1")
        }
    });
});