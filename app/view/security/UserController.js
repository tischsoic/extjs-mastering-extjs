Ext.define('Packt.view.security.UserController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.user',
//    alias: 'controller.user',
    
    requires: [
        'Packt.util.Util'
    ],
    
    onAdd: function(button, e, options) {
        this.createDialog(null);
    },
    onEdit: function (button, e, options) {
        var records = this.getRecordsSelected();
        
        if(records[0]) {
            this.createDialog(records[0]);
        }
    },
    createDialog: function (record) {
        var me = this,
                view = me.getView();

        me.dialog = view.add({
            xtype: 'user-form',
            viewModel: {
                data: {
                    title: record ? 'Edit: ' + record.get('name') : 'Add new user'
                },
                links: {
                    currentUser: record || {
                        type: 'User',
                        create: true
                    }
                }
            }
        });
        
        me.dialog.show();
    },
    getRecordsSelected: function () {
        var grid = this.lookupReference('usersGrid');
        
        return grid.getSelection();
    },
    onDelete: function (button, e, options) {
    },
    onSave: function (button, e, options) {
        var me = this,
                form = this.lookupReference('form');
        
        if(form && form.isValid()){
            form.submit({
                clientValidation: true,
                url: 'php/user/save.php',
                scope: me,
                success: 'onSaveSuccess',
                failure: 'onSaveFailure'
            })
        }
        
        this.refresh();
    },
    onSaveSuccess: function (form, action) {
        this.onCancel();
        this.refresh;
        Packt.util.Util.showToast('Success! User saved!');
    },
    onSaveFailure: function (form, action) {
        Packt.util.Util.handleFormFailure(action);
    },
    onCancel: function (button, e, options) {
        var dialog = this.dialog;
        
        this.dialog = Ext.destroy(dialog);
    },
    refresh: function (button, e, options) {
        var usersStore = this.getStore('users');
        
        usersStore.load();
    },
    onFileFieldChange: function (fileField, value, options) {
    }
});