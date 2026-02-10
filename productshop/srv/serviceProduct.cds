using { sap.cap.productshop as pshop } from '../db/entity';
//@protocol: 'rest'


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


/*This block for access permission. If you are developer, you can access with passcode.

annotate productshop with @(requires: 'developer');

*/