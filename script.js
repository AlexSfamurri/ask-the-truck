const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

const proxyUrl = "https://proxy-key-548m.onrender.com/chat";
const systemString = "You are a chef at a NYC themed pizza based food truck. Only answer in 2 sentences";

async function askTruck() {
    try{
        if(questionBox.value.trim()===""){
            statusText.textContent = "Type a question first.";
            return;
        }
        statusText.textContent = "";
        answer.textContent = "";

        const response = await fetch(proxyUrl, {
            method: "POST",
            headers: { "Content-Type" : "application/JSON"},
            body : JSON.stringify({
                system : systemString,
                message: questionBox.value
            })
        });

        statusText.textContent = "Thinking..." ;
        console.log("Thinking")
        
        const data = await response.json();
        console.log("Response's data:",data);
        if(!response.ok){
            statusText.textContent = data.error;
            return;
        }
        
        statusText.textContent = "";
        answer.textContent = data.reply;

        
    }catch(error){
        console.log("ERROR!ERROR!ERROR!");
        console.error(error);
        return;
    }
}

askButton.addEventListener("click", askTruck);