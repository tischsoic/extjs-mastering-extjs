Ext.define('Packt.view.security.UserForm', {
    extend: 'Ext.window.Window',
    xtype: 'user-form',
    
    height: 270,
    width: 600,
    
    requires: [
        'Packt.util.Util',
        'Packt.util.Glyphs'
    ],
    
    layout: {
        type: 'fit'
    },
    
    bind: {
        title: '{title}'
    },
    
    closable: false,
    modal: true,
    
    items: [
        {
            xtype: 'form',
            reference: 'form',
            bodyPadding: 5,
            modelValidation: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'bottom',
                    ui: 'footer',
                    layout: {
                        pack: 'end',
                        type: 'hbox'
                    },
                    items: [
                        {
                            xtype: 'button',
                            text: 'Save',
//                            glyph: 
                            listeners: {
                                click: 'onSave'
                            }
                        },
                        {
                            xtype: 'button',
                            text: 'Cancel',
//                            glyph: 
                            listeners: {
                                click: 'onCancel'
                            }
                        }
                    ]
                }
            ],
            
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    title: 'User Information',
                    layout: 'anchor',
                    defaults: {
                        afterLabelTextTpl: Packt.util.Util.required,
                        anchor: '100%',
                        xtype: 'textfield',
                        msgTarget: 'side',
                        labelWidth: 75
                    },
                    items: [
                        {
                            xtype: 'hiddenfield',
                            name: 'id',
                            fieldLabel: 'Label',
                            bind: '{currentUser.id}'
                        },
                        {
                            fieldLabel: 'Username',
                            name: 'userName',
                            bind: '{currentUser.userName}'
                        },
                        {
                            fieldLabel: 'Name',
                            name: 'name',
                            bind: '{currentUser.name}'
                        },
                        {
                            fieldLabel: 'Email',
                            name: 'email',
                            bind: '{currentUser.email}'
                        },
                        {
                            xtype: 'combo',
                            fieldLabel: 'Group',
                            displayField: 'name',
                            valueField: 'id',
                            queryMode: 'local',
                            forceSelection: true,
                            editable: false,
                            name: 'groups_id',
                            bind: {
                                value: '{currentUser.groups_id}',
                                store: '{groups}',
                                selection: '{currentUser.group}'
                            }
                        },
                        {
                            xtype: 'filefield',
                            fieldLabel: 'Photo',
                            name: 'picture',
                            buttonText: 'Select photo...',
                            afterLabelTextTpl: '',
                            listeners: {
                                change: 'onFileFieldChange'
                            }
                        }
                    ]
                },
                {
                    xtype: 'fieldset',
                    title: 'Photo',
                    width: 170,
                    items: [
//                        {
//                            xtype: 'image',
//                            reference: 'userPicture',
//                            height: 150,
//                            width: 150,
//                            bind: {
//                                src: 'resources/profileImages/{currentUser.picture}'
//                            }
//                        }
                    ]
                }
            ]
        }
    ]
});