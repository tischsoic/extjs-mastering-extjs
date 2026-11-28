Ext.define('Packt.model.security.Group', {
    extend: 'Packt.model.security.Base',
    
    entityName: 'Group',
    
    requires: [
        'Packt.model.security.Base'
    ],
    
    fields: [
        {
            name: 'name'
        }
    ]
});