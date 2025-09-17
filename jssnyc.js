function register() {
    console.log('register end');
}
function sendEmail() {
    setTimeout(()=>{
        console.log('login end')
    },2000)
}
function login() {
    console.log("logged in")
}
function getData() {
    console.log('get data end')
}
function displayData() {
    waitForFiveSecond()
    console.log('display Data End')
}
function waitForFiveSecond(){
    const ms = new Date().getTime()+5000;
    let ct = new Date().getTime();
    while(new Date().getTime()<ms){

    }
}
register(()=>{
    sendEmail(()=>{
        login(()=>{
            getData(()=>{
                displayData()

            })
        })
    })
})
sendEmail()
getData()
displayData()