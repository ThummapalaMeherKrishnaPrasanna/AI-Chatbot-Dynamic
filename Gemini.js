
// By clicking enter this code will function runs 
document.getElementById('question').addEventListener
('keydown',function(e){
    if(e.key === 'Enter'){
     askGemini();
    }
});

// Ends

// Main Async function starts

async function askGemini() {
   
    const question = document.getElementById('question');
    const askedQuestion = document.getElementById('askedQuestion');
    const answer = document.getElementById('answer');
    const typing = document.getElementById('typing');
 
    const query = question.value; 
    question.value = "";

    
    askedQuestion.innerHTML += query +'<br> <br>';

    typing.innerHTML = "Bot is typing...✒️"

    // fetching the data from api from asked question 

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAsTiYQ90sldS077FXCz6BYtXU3hiogc4Q",{
        method:"post",
        headers:{"content-type" : "application/json"},
        body:JSON.stringify({
            contents:[{parts:[{text :`Give the answer in plain text only. 
                                       Do NOT use *, **, bullet points, markdown, headings, or formatting.
                                       My question: ${query}` }]}]
        })
    })
    
    // response is stored in json from formate in data variable

    let data = await response.json();

         typing.innerHTML = "";

         // Displaying the data in answer box
         answer.innerHTML +=  data.candidates[0].content.parts[0].text + '<br> <br>';
 
   
}

// Main Async function ends

// To clear all questions and answers ,existing data in page
document.querySelector('.New-Chat').addEventListener
('click',function(){
    answer.innerHTML = "";
    askedQuestion.innerHTML = "";
});

// input text box length reaches max then text starts from a new line
const textarea = document.querySelector(".question");

textarea.addEventListener("input", function () {
    this.style.height = "auto";  
   
});


