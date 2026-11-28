Ext.define('Packt.controller.StaticData', {
    extend: 'Ext.app.Controller',
//    requires: [
//        'Packt.store.Menu'
//    ],

    requires: [
        'Packt.util.Util',
        'Packt.util.Glyphs'
    ],

    stores: [ //#2
        'staticData.Actors',
        'staticData.Categories',
        'staticData.Cities',
        'staticData.Countries',
        'staticData.Languages'
    ],
    views: [ //#3
        'staticData.BaseGrid',
        'staticData.Actors',
//        'staticData.Categories',
//        'staticData.Cities',
//        'staticData.Countries',
//        'staticData.Languages'
    ],
    init: function(application) {
        var me = this;
    
        me.control({
            'staticdatagrid button#add': {
                click: me.onButtonClickAdd
            },
            'staticdatagrid button#save': {
                click: me.onButtonClickSave
            },
            'staticdatagrid button#cancel': {
                click: me.onButtonClickCancel
            },
            'staticdatagrid button#clearFilter': {
                click: me.onButtonClickClearFilter
            },
            'staticdatagrid': {
                edit: me.onEdit,
                widgetClick: me.onWidgetClick
            }
        });
        
        me.listen = {
            store: {
                '#staticData.Actors': {
                    write: this.onStoreSync
                }
            }
        };
    },
    onButtonClickAdd: function(button, e, options) {
        var grid = button.up('staticdatagrid'),
                store = grid.getStore(),
                modelName = store.getModel().getName(),
                cellEditing = grid.getPlugin('cellplugin');
        
        store.insert(0, Ext.create(modelName, {
            last_update: new Date()
        }));
        
        cellEditing.startEditByPosition({
            row: 0,
            column: 1
        })
    },
    onEdit: function(editor, context, options) {
        context.record.set('last_update', new Date());
    },
    onWidgetClick: function(grid, button) {
        var store = grid.getStore(),
                rec = button.getWidgetRecord();
        
        store.remove(rec);
        Ext.Msg.alert('Delete', 'Save the changes to persist the removed record.');
    },
    onButtonClikSave: function(button, e, options) {
        var grid = button.up('staticdatagrid'),
                store = grid.getStore(),
                errors = grid.validate();
        
        if(errors === undefined) {
            store.sync();
        } else {
            Ext.Msg.alert(errors);
        }
    },
    onButtonClikCancel: function(button, e, options) {
        button.up('staticdatagrid').getStore().reload();
    },
    onButtonClickClearFilter: function(button, e, options) {
        button.up('staticdatagrid').filters().clearFilters();
    },
    onStoreSync: function(store, operation, options){
        Packt.util.Util.showToast('Success! Your changes have been saved.');
    },
});