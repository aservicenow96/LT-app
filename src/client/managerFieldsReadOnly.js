function onLoad() {
    var status = g_form.getValue('status');
    var manager = g_form.getValue('manager');
    var currentUser = g_user.userID;

    // After form submission (status is not draft), make manager_comment and status
    // read-only if the current user is NOT the manager
    if (status !== 'draft' && manager !== currentUser) {
        g_form.setReadOnly('manager_comment', true);
        g_form.setReadOnly('status', true);
    }
}
