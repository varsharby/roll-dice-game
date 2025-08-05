const button = document.querySelector("button")
const diceOne = document.querySelector("#diceOne")
const diceTwo = document.querySelector("#diceTwo")

let icons = ["fa-solid fa-dice-one","fa-solid fa-dice-one","fa-solid fa-dice-two","fa-solid fa-dice-three","fa-solid fa-dice-four","fa-solid fa-dice-five","fa-solid fa-dice-six"]
const rollDice = () => {
    let randomNumber = (Math.random()*5+1).toFixed(0)
    return parseInt(randomNumber)
}

const playGame = () =>{
     
    let diceOneResult = rollDice()
    let diceTwoResult = rollDice()
    let result = diceOneResult + diceTwoResult

    diceOne.className = icons[diceOneResult]
    diceTwo.className = icons[diceTwoResult]
    
    if(result === 2 || result === 7 || result === 11){
        window.alert('you are winner!!!!')
    }else if(result === 5 || result === 10 || result === 12){
        window.alert('you are loser!!')
    }else{
        window.alert('try again!!')
    }
}

button.addEventListener("click", playGame)

