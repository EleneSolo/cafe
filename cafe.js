// cafe

console.log(" Corner Cafe is open");

const cafeName =" Corner Cafe"; 

const customer = "Nino";

let drink = "Latte";

let cupCount = 1 ;

let totalPrice = 6;

let isPaid = false;

console.log("customer: "+customer );

console.log("order: 1 x " +drink );

console.log("total: "+ totalPrice + " Gel");

console.log("Paid: "+ isPaid); 

console.log(typeof customer , typeof totalPrice, typeof isPaid);

console.log(`Customer: ${customer}
    Order: 1x  ${drink}
    Total: ${totalPrice} Gel
    Paid: ${isPaid}
    `);

cupCount = cupCount + 1 ;


 totalPrice = totalPrice + 6;

 isPaid = true;

 // თავიდანვე ლითერალით გავაკეთე და და აღარ შევცვლი (

 console.log("      --- after change ---    ");

 let orderline = `
                  Order: ${cupCount} x ${drink}
                  Total: ${totalPrice} Gel
                  Paid: ${isPaid}`;

 console.log(orderline);


    const receipt= `
    -----------------------------------------
                   ${cafeName}
                  Welcome  ${customer}!
     Order: ${cupCount} x ${drink}
     Total: ${totalPrice} Gel
     Paid: ${isPaid}
     Date: ${new Date().toLocaleString()}

    -----------------------------------------

     Thank you for your visit! 
    
    --------------

    `
    console.log(receipt);


