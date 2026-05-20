// function checkorder(){
//     return new Promise ((resolve,reject) => {
        
//         let orderid = document.querySelector("#orderid").value
//         if (orderid == "icecream")
//             resolve("Your Icecream is Ready")
//         else {
//             reject("Your Order is Not Placed")
//     }
//     }
// )}

async function checkorder() {

    let orderid = document.querySelector("#orderid").value

    if (orderid == "icecream"){
        return "Your icecream is Ready"
    }
    else{
        throw "Your Order is not Placed"
    }

}
document.querySelector('#checkbtn').addEventListener('click', async ()=> {
    // checkorder().then ((success) => {
    //     document.querySelector('#result').innerHTML = success
    // }).catch((failure) => {
    //     document.querySelector('#result').innerHTML = failure
    // })
    try{
    let success = await checkorder()
    document.querySelector('#result').innerHTML = success
    }  
    catch(error){
        document.querySelector('#result').innerHTML = error
    }
})
