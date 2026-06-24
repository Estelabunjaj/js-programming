
console.log("Test started");
try{
    console.log(result);
}catch(e){//e isreference variable name
    console.log(`An error occurred: ==>${e}`);
}finally{
   console.log("Finally Block");
}
console.log("Test Ended");

throw new Error("An error occurred");