//prototypes
//every js has some hidden properties that properties known as
function Person(name){
    //object 
    this.name = name

}
//add prototpe methods
Person.prototype.greet = function(){
    console.log(`Hello, my name is ${this.name}`)
    p1.greet()
}