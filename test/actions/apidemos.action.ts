import { APIDemosPage } from "../pageobjects/apidemos.page";

export class APIDemosActions {
    async waitForAppBtn() {
        await APIDemosPage.appBtn().waitForDisplayed({ timeout: 5000 });
    }

    async clickAppBtn() {
        await APIDemosPage.appBtn().click();
    }

    async verifyAppBtn() {
        return await APIDemosPage.appBtn().isDisplayed();
    }

    async ClickSearchBtn() {
        await APIDemosPage.searchBtn().click();
    }

    async ClickInvokeSearchBtn() {
        await APIDemosPage.InvokeSearchBtn().click();
    }

    async fillQueryField(query: string) {
        await APIDemosPage.prefillQueryField().setValue(query);
    }

    async fillAppDataField(query: string) {
        await APIDemosPage.appDataField().setValue(query);
    }

    async getQueryFieldValue() {
        return await APIDemosPage.prefillQueryField().getText();
    }

    async getAppDataFieldValue() {
        return await APIDemosPage.appDataField().getText();
    }

    // Homework actions
    async clickAlertDialogs() {
        await APIDemosPage.alertDialogsBtn().click();
    }

    async clickTextEntryDialog() {
        await APIDemosPage.textEntryDialogBtn().click();
    }

    async fillNameField(name: string) {
        await APIDemosPage.userNameField().setValue(name);
    }

    async fillPasswordField(password: string) {
        await APIDemosPage.passwordField().setValue(password);
    }

    async getNameFieldValue() {
        // For name field, getText() is usually fine
        return await APIDemosPage.userNameField().getText();
    }

    async getPasswordFieldValue() {
        // Some password fields return dots for getText(). 
        // We can try to get the 'text' attribute directly, but it might still be masked.
        // In many test scenarios for masked fields, we verify length or just that it's set.
        // However, we'll try to get it directly first.
        return await APIDemosPage.passwordField().getAttribute('text');
    }
}