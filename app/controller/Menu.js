Ext.define('Packt.controller.Menu', {
    extend: 'Ext.app.Controller',
//    requires: [
//        'Packt.store.Menu'
//    ],

    requires: [
        'Packt.view.security.User'
    ],

    stores: [
        'Menu'
    ],
    refs: [
        {
            ref: 'mainPanel',
            selector: 'mainpanel'
        }
    ],
    init: function (application) {
        this.control({
            'menutree': {
                itemclick: this.onThreePanelItemClick
            },
            'mainmenu': {
                render: this.renderDynamicMenu
            }
        });
    },
    renderDynamicMenu: function (view, options) {
        var dynamicMenus = [];

        view.body.mask('Loading menus, please wait...');
        this.getMenuStore().load(function (records, op, success) {
            Ext.each(records, function (root) {
                var menu = Ext.create('Packt.view.menu.Tree',{
                    title: translations[root.get('text')],
                    iconCls: root.get('iconCls')
                });
                var treeNodeStore = root.items(),
                    nodes = [],
                    item;
                    
                for(var i = 0; i < treeNodeStore.getCount(); i++) {
                    item = treeNodeStore.getAt(i);
                    
                    nodes.push({
                        text: translations[item.get('text')],
                        leaf: true,
                        glyph: item.get('iconCls'),
                        id: item.get('id'),
                        className: item.get('className')
                    });
                }
                
                menu.getRootNode().appendChild(nodes);
                
                dynamicMenus.push(menu);
            });
            view.add(dynamicMenus);
            view.body.unmask();
        });
    },
    onThreePanelItemClick: function (view, record, item, index, event, options) {
        var mainPanel = this.getMainPanel();
        
        var newTab = mainPanel.items.findBy(function(tab) {
            return tab.title === record.get('text');
        });
        if(!newTab) {
            console.log(record.get('className'));
            newTab = mainPanel.add({
                xtype: record.get('className'),
                closable: true,
                glyph: record.get('glyph') + '@FontAwesome',
                title: record.get('text')
            });
        }
        
        mainPanel.setActiveTab(newTab);
    }
});