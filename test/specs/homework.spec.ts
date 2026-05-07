import { APIDemosActions } from "../actions/apidemos.action";

describe('Homework Mobile Automation', () => {
    const apiDemosActions = new APIDemosActions();

    it('should fill and verify name and password in Text Entry Dialog', async () => {
        const nameInput = 'Erna';
        const passwordInput = 'test';

        // 1. Launch App (automatically handled by wdio.conf.ts)
        await apiDemosActions.waitForAppBtn();

        // 2. Click App
        await apiDemosActions.clickAppBtn();

        // 3. Click Alert Dialogs
        await apiDemosActions.clickAlertDialogs();

        // 4. Click Text Entry Dialog
        await apiDemosActions.clickTextEntryDialog();

        // 5. Fill field "name" and "password"
        await apiDemosActions.fillNameField(nameInput);
        await apiDemosActions.fillPasswordField(passwordInput);

        // 6. Verify field "name" and "password"
        const actualName = await apiDemosActions.getNameFieldValue();
        const actualPassword = await apiDemosActions.getPasswordFieldValue();

        console.log(`Actual Name: ${actualName}`);
        console.log(`Actual Password (masked): ${actualPassword}`);

        // Verify Name
        expect(actualName).toBe(nameInput);
        
        // Verify Password - Since it's a password field, Android masks it with dots.
        // We verify that it's not empty and matches the input length.
        expect(actualPassword).not.toBeNull();
        expect(actualPassword.length).toBe(passwordInput.length);
    });
});
