interface Paymemtmodel
{
    paymentprocess():void;
    
}
interface Statusmodel
{
    poststatus():void;
       
}
interface Voicecallmodel
{
    calling():void;
    receiving():void;
    }
interface Locationsharemodel
{
    Livelocation():void;
}
class Startapplication implements Paymemtmodel,Statusmodel,Voicecallmodel,Locationsharemodel {
    paymentprocess(): void {
        console.log("payment done");
    }

    poststatus(): void {
        console.log("high status");
    }

    calling(): void {
        console.log("calling");
    }

    receiving(): void {
        console.log("receiving");
    }

    Livelocation(): void {
        console.log("location tracked");
    }

    run(): void {
        console.log("Run the Application");
    }
}

let app = new Startapplication();

app.run();
app.paymentprocess();
app.poststatus();
app.calling();
app.receiving();
app.Livelocation();

