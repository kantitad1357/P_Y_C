const randomButton = document.getElementById("random");
const imageChange = document.getElementById("image-change");
const textChange = document.getElementById("text-change");
const resetButton = document.getElementById("reset");

const choice = ['korn.jpeg', 'kankai.jpeg', 'kadad.jpeg'];

const choiceTranslate = {
    'korn.jpeg': 'ค้อน',
    'kankai.jpeg': 'กรรไกร',
    'kadad.jpeg': 'กระดาษ'
};

function getRandomChoice(){
    const randomIndex = Math.floor(Math.random() * choice.length);
    return choice[randomIndex];
}


randomButton.addEventListener('click', function() {
    const selectedChoice = getRandomChoice();

    imageChange.src = "images/" + selectedChoice;
    textChange.textContent = "สุ่มได้ : " + choiceTranslate[selectedChoice];

    randomButton.style.display = 'none';
    resetButton.style.display = 'inline';
});


resetButton.addEventListener('click', function() {
    resetButton.style.display = 'none';     
    randomButton.style.display = 'inline';    
    imageChange.src = 'images/start.jpg';     
    textChange.textContent = 'รอลุ้นผล...';    
});