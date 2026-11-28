Ext.define('Packt.util.Util', {
    required: '<span style="color:red;font-weight:bold" dataqtip="Required"> *</span>',
    statics: {
        decodeJSON: function (text) {
            var result = Ext.JSON.decode(text, true);

            if (!result) {
                result = {};
                result.success = false;
                result.msg = text;
            }

            return result;
        },
        showErrorMsg: function (text) {
            Ext.Msg.show({
                title: 'Error!',
                msg: text,
                icon: Ext.Msg.ERORR,
                buttons: Ext.Msg.OK,
                height: 200,
                width: 400
            });
        },
        showToast: function (text) {
            Ext.toast({
                html: text,
                closable: false,
                align: 't',
                slideInDuration: 400,
                minWidth: 400
            });
        },
        handleFormFailure: function (action) {
            var result = Packt.util.Util.decodeJSON(action.response.responseText);

            switch (action.failureType) {
                case Ext.form.action.Action.CLIENT_INVALID:
                    Packt.util.Util.showErrorMsg('Form fields may not be submitted with invalid values');
                    break;
                case Ext.form.action.Action.CONNECT_FAILURE:
                    Packt.util.Util.showErrorMsg(action.response.responseText);
                    break;
                case Ext.form.action.Action.SERVER_INVALID:
                    Packt.util.Util.showErrorMsg(result.msg);
            }
        }
    }
})