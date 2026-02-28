const cds = require('@sap/cds');
const { Books } = cds.entities;

module.exports = srv => {

    const db = cds.db;

    //READ
    // srv.on('READ','Booksset',async (req,resp) => {
    //     results = [];

    //     results = await db.run([
    //         SELECT.from(Books).where({ID : req.data.ID})
    //     ]);

    //     return results;
    // });
// -----------------------------------------------




    srv.before('CREATE','Booksset',req=>{
        if(req.data.price < 0) 
            {
                req.error(400,'Price cannot be negative');
            }
    })



    // CREATE
    srv.on('CREATE','Booksset',async (req,resp) => {
    results = [];

    results = await db.run([
        INSERT.into(Books).entries(req.data)
    ])

    .then((resolve, reject) => {
        if(resolve)
            return req.data;
        else
            return req.error(400, 'Failed to create');
    })
    .catch(error => {
        req.error(500, 'Server down, Try again'+error.toString());
    })

    return results;

    });

    // -----------------------------------

    // UPDATE
     srv.on('UPDATE','Booksset',async (req,resp) => {
    results = [];

    results = await db.run([
        UPDATE(Books).set(req.data).where({ID : req.data.ID})
    ])

    .then((resolve, reject) => {
        if(resolve)
            return req.data;
        else
            return req.error(400, 'Failed to update');
    })
    .catch(error => {
        req.error(500, 'Server down, Try again'+error.toString());
    })

    return results;

    });

    // =================================


    srv.after('UPDATE','Booksset',(data) => {
        console.log(`Books Update: ${data.ID}`);
    });




    // DELETE

    srv.on('DELETE', 'Booksset', async (req,resp) => {
        results = [];
        return results = await db.run([
            DELETE.from(Books).where({ID : req.data.ID})
        ])
    } );


}

