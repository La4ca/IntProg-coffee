const promise = new Promise((resolve, reject)=>{
    let driver = true;

    if (driver){
        resolve("Driver has arrived")
    }
    else{
        reject("Driver Declined")
    }

});

    promise 
    .then((result) => {console.log(message)});
    .catch((error) => {console.log(error)});