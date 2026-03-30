fetch('data.json')
    .then(response => response.json())
    .then(data => renderElements(data))
    .catch(error => console.error('Ошибка загрузки:', error));


function renderElements(data) {
    const weekDays = ["sun", "mon", "tue", "wed", "thu", "fri", "sat",]
    const todayIndex = new Date().getDay()
    const todayShort = weekDays[todayIndex]
    const week = document.querySelector(".week")
    const amounts = data.map(item => item.amount)
    const maxAmount = Math.max(...amounts)
    const maxBlock = 150
    let summa = 0
    amounts.forEach(num => summa += num);
    document.querySelector(".summa").textContent = "$" + summa

    data.forEach(card => {
        const cardDiv = document.createElement("div")
        cardDiv.className = "day-week"
        week.appendChild(cardDiv)

        const sumDay = document.createElement("div")
        sumDay.className = "sum-day"
        cardDiv.appendChild(sumDay)

        const textSumDay = document.createElement("span")
        textSumDay.className = "text-sum-day"
        sumDay.appendChild(textSumDay)
        textSumDay.textContent = "$" + card.amount

        const element = document.createElement("div") 
        element.className = "element"
        cardDiv.appendChild(element)

        element.addEventListener('mouseenter', () => {
            sumDay.style.display = "flex"
        });

        element.addEventListener('mouseleave', () => {
            sumDay.style.display = "none"
        });

        const blockHeight = (Number(card.amount) / maxAmount) * maxBlock
        element.style.height = blockHeight + "px"

        const span = document.createElement("span") 
        span.textContent = card.day
        cardDiv.appendChild(span)

        if (card.day === todayShort) {
            element.style.backgroundColor = "hsl(186, 34%, 65%)"
        }
        else {
            element.style.backgroundColor = ""
        }

})

}
