sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.likhitha.project1.project1.controller.nav2", {
        onNavBack: function() {
            history.go(-1);
        },

        onNavBack2: function() {
            history.go(-2);
        } 
    });
});
