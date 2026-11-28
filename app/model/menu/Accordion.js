Ext.define('Packt.model.menu.Accordion', {
    extend: 'Ext.data.Model',
    requires: [
        'Packt.model.menu.TreeNode'
    ],
    fields: [
        {
            name: 'id'
        },
        {
            name: 'text'
        },
        {
            name: 'iconCls'
        }
    ],
    hasMany: {
        model: 'Packt.model.menu.TreeNode',
        foreignKey: 'menu_id',
//        associationKey: 'items',
        name: 'items'
    }
});