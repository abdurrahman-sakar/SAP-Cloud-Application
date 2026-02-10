const cds = require('@sap/cds');
const { message } = require('@sap/cds/lib/log/cds-error');
const { SELECT, UPDATE } = require('@sap/cds/lib/ql/cds-ql');


module.exports = cds.service.impl(async function (srv) {

    const { Product } = srv.entities;
    let originaltock;
    let Id;

    srv.on('MyFunction', async (req) => {
        let result = 'Super Cool' + ' ' + req.data.name
        return result;
    })

    srv.on('MyAction', async (req) => {
        let result = 'Super Cool' + ' ' + req.data.name
        return result;
    })

    srv.before('orderProduct', async (req) => {
        console.log(req.data);
        console.log(req.params);
        Id = req.params[0].ID

        const result = await SELECT.from(Product).columns('stock').where({ ID: Id })

        originaltock = result[0].stock

        console.log("<<select query result", originaltock)

        if (result[0].stock > 1500) {
            return req.error({
                code: '400',
                message: 'Stock should not be greater than 1500'
            });

        }
    })

    srv.on('orderProduct', async(req) => {
        Id = req.params[0].ID
        let updatedstock = req.data.stock + originaltock
        console.log("<<updated stock", updatedstock)

        const result = await UPDATE(Product).with({stock:updatedstock}).where({ID:Id})

        console.log("<<updated query result", result)
        
    })

})