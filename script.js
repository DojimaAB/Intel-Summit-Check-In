// get all the elements we need from the DOM
const form = document.getElementById("checkInForm");
const attendeeName = document.getElementById("attendeeName");
const teamSelect = document.getElementById("teamSelect");

// track attendees in an array
let count = 0;
const maxCount = 50;

// add event listener to the form submit
form.addEventListener("submit", function (e){
    e.preventDefault(); // prevent the form from submitting

    // get the values from the form
    const name = attendeeName.value;
    const team = teamSelect.value;
    const teamName = teamSelect.selectedOptions[0].text; // get the text of the selected option
    
    console.log(name, teamName);

    // increment the count
    count++;
    console.log(`Attendee Count: ${count}`);

    // update the progress bar
    const percentage = Math.round((count / maxCount) * 100) + "%";
    console.log(`Progress: ${percentage}`);

    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = percentage; // update the width of the progress bar

    const attendeeCount = document.getElementById("attendeeCount");
    attendeeCount.textContent = count; // update the attendee count on the page

    // update the team counter
    const teamCounter = document.getElementById(team + "Count");
    teamCounter.textContent = parseInt(teamCounter.textContent) + 1;

    // show welcome message
    const message = `🎉 Welcome, ${name} from ${teamName}!`;
    console.log(message);
    
    const greetingMessage = document.getElementById("greeting");
    greetingMessage.style.display = "block"; // make the greeting message visible
    greetingMessage.textContent = message; // display the greeting message on the page

    form.reset(); // reset the form for the next attendee
})

/* 
to do:
- update the attendee count on the page
- update the progress bar visually
- display the greeting message on the page instead of console
*/