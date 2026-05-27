function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || isTemplate) {
        return;
    }

    if (newValue) {
        g_form.getReference('employee', function(userRecord) {
            if (userRecord && userRecord.manager) {
                g_form.setValue('manager', userRecord.manager);
            } else {
                g_form.setValue('manager', '');
            }
        });
    } else {
        g_form.setValue('manager', '');
    }
}
