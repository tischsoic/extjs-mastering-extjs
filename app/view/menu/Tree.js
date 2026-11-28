Ext.define('Packt.view.menu.Tree', {
    extend: 'Ext.tree.Panel',
    
    xtype: 'menutree',
    width: 250,
    border: 0,
    autoScroll: true,
    rootVisible: false,
    
    requires: [
        'Packt.overrides.tree.ColumnOverride'
    ]
});