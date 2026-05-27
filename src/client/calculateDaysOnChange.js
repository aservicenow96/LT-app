function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || isTemplate) {
        return;
    }

    var startDate = g_form.getValue('start_date');
    var endDate = g_form.getValue('end_date');

    if (startDate && endDate) {
        var start = new Date(startDate);
        var end = new Date(endDate);

        if (end >= start) {
            var diffTime = end.getTime() - start.getTime();
            var diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
            g_form.setValue('number_of_days', diffDays);
        } else {
            g_form.setValue('number_of_days', 0);
        }
    } else {
        g_form.setValue('number_of_days', 0);
    }
}
