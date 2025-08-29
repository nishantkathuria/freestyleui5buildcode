sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "ui5project/model/formatter",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (Controller, formatter, MessageBox, MessageToast) => {
    "use strict";

    return Controller.extend("ui5project.controller.Main", {
        formatter: formatter,

        onInit() {
        },

        onOrderPress(oEvent) {
            const oButton = oEvent.getSource();
            const oContext = oButton.getBindingContext();
            const sProductName = oContext.getProperty("ProductName");
            const fUnitPrice = parseFloat(oContext.getProperty("UnitPrice"));

            if (fUnitPrice > 50) {
                MessageBox.confirm(`The price of ${sProductName} is above 50 Euro. Do you want to proceed?`, {
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    onClose: (sAction) => {
                        if (sAction === MessageBox.Action.YES) {
                            MessageToast.show(`You have ordered: ${sProductName}`);
                        }
                    }
                });
            } else {
                MessageToast.show(`You have ordered: ${sProductName}`);
            }
        }
    });
});