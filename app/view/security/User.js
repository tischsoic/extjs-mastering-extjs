Ext.define('Packt.view.security.User', {
    extend: 'Ext.panel.Panel',
    xtype: 'user',
    
    requires: [
        'Packt.view.security.UsersGrid',
        'Packt.view.security.UserModel',
        'Packt.view.security.UserController',
        'Packt.view.security.UserForm',
        
        'Packt.util.Util',
        'Packt.util.Glyphs'
    ],
    
    controller: 'user',
    session: true,
    
    viewModel: {
        type: 'user'
    },
    
    initComponent: function() {
        console.log(this);
        
        this.callParent(arguments);
    },
    
    frame: true,
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    
    items: [
        {
            xtype: 'users-grid',
            flex: 1
        }
    ],
    
//    initComponent: function() {
//        console.log(Packt.util.Util.showErrorMsg);
//        console.log(Packt.util.Glyphs.getGlyph);
//        
//        this.callParent(arguments);
//    },
    
    dockedItems: [
        {
            xtype: 'toolbar',
            dock: 'top',
            items: [
                {
                    xtype: 'button',
                    text: 'Add',
//                    glyph: Packt.util.Glyphs.getGlyph('add'),
                    listeners: {
                        click: 'onAdd'
                    }
                },
                {
                    xtype: 'button',
                    text: 'Edit',
//                    glyph: Packt.util.Glyphs.getGlyph('edit'),
                    bind: {
                        disabled: '{!usersGrid.selection}'
                    },
                    listeners: {
                        click: 'onEdit'
                    }
                },
                {
                    xtype: 'button',
                    text: 'Delete',
//                    glyph: Packt.util.Glyphs.getGlyph('destroy'),
                    bind: {
                        disabled: '{!usersGrid.selection}'
                    },
                    listeners: {
                        click: 'onDelete'
                    }
                }
            ]
        }
    ]
});