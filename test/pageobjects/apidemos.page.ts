export class APIDemosPage {
    static appBtn() {
        return $('//android.widget.TextView[@content-desc="App"]');
    }
    
    static searchBtn() {
        return $('//android.widget.TextView[@content-desc="Search"]');
    }

    static InvokeSearchBtn() {
        return $('//android.widget.TextView[@content-desc="Invoke Search"]');
    }

    static prefillQueryField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/txt_query_prefill"]');
    }

    static appDataField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/txt_query_appdata"]')
    }

    static alertDialogsBtn() {
        return $('//android.widget.TextView[@content-desc="Alert Dialogs"]');
    }

    static textEntryDialogBtn() {
        return $('//android.widget.Button[@content-desc="Text Entry dialog"]');
    }

    static userNameField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]');
    }

    static passwordField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]');
    }
}