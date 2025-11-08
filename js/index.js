console.log("This is my script")
let result = {
    "tag": "",
    "free": true,
    "role": false,
    "user": "pagluharry",
    "email": "pagluharry@email.com",
    "score": 0,
    "state": "undeliverable",
    "domain": "email.com",
    "reason": "invalid_mailbox",
    "mx_found": true,
    "catch_all": null,
    "disposable": false,
    "smtp_check": false,
    "did_you_mean": "pagluharry@mail.com",
    "format_valid": true
}

submitBtn.addEventListener("click", async (e) => {
    e.preventDefault()
    console.log("Clicked!")
resultCont.innerHTML = `<img width="123" src="img/loading.svg" alt="">`
let key = "ema_live_5OJaidsBgI7NTEVcDaofjYOWEum2HK0DACLGVwJA"
let email = document.getElementById("username").value
let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`
let res = await fetch(url)
let result = await res.json()
let str = ``
for (key of Object.keys(result)) {
    if (result[key] !== "" && result[key] !== " ") {
        str = str + `<div>${key}: ${result[key]}</div>`
    }
}
console.log(str)
resultCont.innerHTML = str
})