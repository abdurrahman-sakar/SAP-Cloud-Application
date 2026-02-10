🧩 Technologies
* SAP CAP (Node.js)
* SAP CDS
* SAP Fiori Elements
* OData v4
* SAP Business Application Studio
* SAP HANA Cloud (Cloud)
* SAP BTP Authorization (xs-security.json)

🗂️ Data Model
| Entity              | Statement                                                       |
| ------------------- | --------------------------------------------------------        |
| Product             | Product Information (price, stock, category, rating, emissions) |
| Supplier            | Tedarikçi bilgileri                                             |
| ProductConversation | Ürün ile ilgili hareket / kayıt tablosu                         |

db/data/

├── sap.cap.productshop-Product.csv

├── sap.cap.productshop-Supplier.csv

└── sap.cap.productshop-Product.conversation.csv

📊 Fiori Application

The application contain Fiori Elements List Report and Object Page. User can list their products, filters and also enter stock using the 'Product Order' button. When you click on a product, you can list general information(price, stock, category)
and information about dependent suppliers are displayed.

🔄 Business Scenario – Product Order
The Product Order button allows the user to increase stock directly from the UI.

User flow:
* User clicks Product Order
* Enters a number (e.g. 50)
* The value is sent to an OData Action
* Backend updates the stock
* UI refreshes automatically with the new stock value
* This is a real transactional flow between Fiori UI and CAP backend.

🔐 Security
The service is protected with SAP BTP roles. Only users with the developer role can access the service.

    annotate productshop with @(requires: 'developer');

⚙ Backend Service (OData) and Action Implementation (Node.js)

Defined in serviceProduct.cds:


using { sap.cap.productshop as pshop } from '../db/entity';

service productshop {

    @odata.draft.enabled
    
    entity Product as projection on pshop.Product actions{

        action orderProduct(@title: Stock stock:Integer);
        
        action createPurcOrd(name:String);

    };
    
    entity Supplier as projection on pshop.Supplier;

    function MyFunction(name: String) returns String;

    action MyAction(name:String) returns String;

}


srv/serviceProduct.js:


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











  
