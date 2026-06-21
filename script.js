// get all the elements we need from the DOM
const form = document.getElementById("checkInForm");
const attendeeName = document.getElementById("attendeeName");
const teamSelect = document.getElementById("teamSelect");

// update the progress bar
function updateProgressBar() {
    const percentage = Math.round((count / maxCount) * 100) + "%";
    console.log(`Progress: ${percentage}`);
    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = percentage; // update the width of the progress bar
}

// check if the attendee is already checked in
function isAttendeeCheckedIn(name) {
    for (let i = 1; i <= count; i++) {
        const attendeeData = localStorage.getItem(`attendee_${i}`);
        if (attendeeData) {
            const data = JSON.parse(attendeeData);
            if (data.name === name) {
                return true;
            }
        }
    }
    return false;
}

// track attendees in an array
let count = 0;
const maxCount = 50;

// initialize the app
document.addEventListener("DOMContentLoaded", function () {
    // load any existing attendee data from localStorage
    for (let i = 1; i <= 50; i++) {
        const attendeeData = localStorage.getItem(`attendee_${i}`);
        if (attendeeData) {
            const data = JSON.parse(attendeeData);
            count++;
            // update the UI with the loaded data
            const teamCounter = document.getElementById(data.team + "Count");
            // update the team's member list
            if (teamCounter) {
                const teamMembersList = document.getElementById(data.team + "MembersList");
                const memberItem = document.createElement("li");
                memberItem.textContent = data.name;
                teamMembersList.appendChild(memberItem);
                teamCounter.textContent = parseInt(teamCounter.textContent) + 1;
            }
        }
        else break; // stop if we encounter an empty slot
    }
    updateProgressBar();
    const attendeeCount = document.getElementById("attendeeCount");
    attendeeCount.textContent = count; // update the attendee count on the page
});

// add event listener to the form submit
form.addEventListener("submit", function (e){
    e.preventDefault(); // prevent the form from submitting

    // check if the attendee name already exists
    if (isAttendeeCheckedIn(attendeeName.value)) {
        alert("This attendee is already checked in.");
        return;
    }

    // get the values from the form
    const name = attendeeName.value;
    const team = teamSelect.value;
    const teamName = teamSelect.selectedOptions[0].text; // get the text of the selected option

    console.log(name, teamName);

    // increment the count
    count++;
    console.log(`Attendee Count: ${count}`);

    // update the progress bar
    updateProgressBar();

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

    // add the attendee to the team's member list
    const teamMembersList = document.getElementById(team + "MembersList");
    const memberItem = document.createElement("li");
    memberItem.textContent = name;
    memberItem.id = team + "Member" + (teamMembersList.children.length + 1); // set the ID of the new member item
    teamMembersList.appendChild(memberItem);

    // save the data to localStorage
    const attendeeData = {
        name: name,
        team: team,
        teamName: teamName
    };
    localStorage.setItem(`attendee_${count}`, JSON.stringify(attendeeData));

    // show a celebration message when the check-in goal is reached
    if (count === maxCount) {
        // check which team has the most members
        let maxMembers = 0;
        let winningTeam = "";

        // Iterate through each team's member count
        for (let i = 1; i <= 3; i++) {
            if (teamCounter) {
                const memberCount = parseInt(teamCounter.textContent);
                if (memberCount > maxMembers) {
                    maxMembers = memberCount;
                    winningTeam = teamName;
                }
            }
        }

        const celebrationMessage = document.getElementById("celebration");
        celebrationMessage.style.display = "block"; // make the celebration message visible
        celebrationMessage.textContent = `🎉 Congratulations! The check-in goal has been reached! The winning team is ${winningTeam} with ${maxMembers} members.`; // display the celebration message on the page
    }

    form.reset(); // reset the form for the next attendee
})