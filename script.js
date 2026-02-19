function showSection(sectionId) {
    let sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        section.style.display = 'none';
    });

    document.getElementById(sectionId).style.display = 'block';
}

window.onload = function() {
    showSection("home"); // Show home first
};

function whistle() {
    alert("Whistle Podu! 💛🔥");
}

let votes = {
    Dhoni: 0,
    Ruturaj: 0,
    Jadeja: 0,
    Dube:0,
    Chahar:0,
    Bravo:0,
    Watson:0,
    Raina:0,
    Rayudu:0,
    Faf:0,
    Tahir:0,
    Pathirana:0,
    Gopal:0,
    Anshul:0,
    Noor:0,
    Brewis:0,
    Ayush:0,
    Thakur:0,
    Urvil:0,
    Robby:0
};

function vote(player, element) {

    votes[player]++;

    // remove active from all cards
    document.querySelectorAll(".poll-card").forEach(card=>{
        card.classList.remove("active");
    });

    // highlight selected
    element.classList.add("active");

    document.getElementById("result").innerText =
        "Votes - Dhoni: " + votes.Dhoni +
        " | Ruturaj: " + votes.Ruturaj +
        " | Jadeja: " + votes.Jadeja +
        " | Dube: " + votes.Dube+
        " | Chahar: " + votes.Chahar +
        " | Bravo: " + votes.Bravo +
        " | Watson: " + votes.Watson +
        " | Raina: " + votes.Raina +
        " | Rayudu: " + votes.Rayudu +
        " | Faf: " + votes.Faf +
        " | Tahir: " + votes.Tahir +
        " | Pathirana: " + votes.Pathirana +
        " | Gopal: " + votes.Gopal +
        " | Anshul: " + votes.Anshul +
        " | Noor: " + votes.Noor +
        " | Brewis: " + votes.Brewis +
        " | Ayush: " + votes.Ayush +
        " | Thakur: " + votes.Thakur +
        " | Urvil: " + votes.Urvil +
        " | Robby: " + votes.Robby;
}

const playerStatsData = {
    "Dhoni": {
        title: "MS Dhoni (Captain Cool)",
        stats: "Matches: 250+ | Runs: 5000+ | Sixes: 239 | Strike Rate:150+"
    },
    "Raina": {
        title: "Suresh Raina (Mr. IPL)",
        stats: "Matches: 205 | Runs: 5528 | Fifties: 39 | Strike Rate:140+"
    },
    "Jadeja": {
        title: "Ravindra Jadeja (Sir Jadeja)",
        stats: "Matches: 226 | Runs: 2000+ | Wickets: 152 | Strike Rate: 128.5 | Economy:6.5"
    },
    "Dube": {
        title: "Shivam Dube",
        stats: "Matches: 120+ | Runs: 1500+ | Strike Rate: 138.5 "
    },
    "Chahar": {
        title: "Dipak Chahar",
        stats: "Matches: 220 | Wickets: 156+ | Runs:500+ | Strike Rate: 128.5 | Economy:7.5"
    },
    "Bravo": {
        title: "Dwayne Bravo",
        stats: "Matches: 226 | Wickets: 252 | Runs:1000+ | Strike Rate: 138.5 | Economy:6.5"
    },
    "Watson": {
        title: "Shane Watson",
        stats: "Matches: 228 | Wickets: 100 | Runs:3000 | Strike Rate: 128.5 | Economy:8.5"
    },
    "Ruturaj": {
        title: "Ruturaj Gaikwad",
        stats: "Matches: 226 | Runs: 3052 | Strike Rate: 138.5"
    },
    "Rayudu": {
        title: "Ambati Rayudu",
        stats: "Matches: 150 | Runs: 2525 | Strike Rate: 128.5"
    },
    "Faf": {
        title: "Faf Du Plesis",
        stats: "Matches: 250 | Runs: 2506 | Strike Rate: 128.5"
    },
    "Tahir": {
        title: "Imran Tahir",
        stats: "Matches: 126 | Wickets: 152 | Economy:6.5"
    },
    "Pathirana": {
        title: "Matheesha Pathirana",
        stats: "Matches: 125 | Wickets: 130 | Economy:6.5"
    },
    "Gopal": {
        title: "Shreyas Gopal",
        stats: "Matches: 56 | Wickets: 100 | Economy:6.5"
    },
    "Anshul": {
        title: "Anshul Kamboj",
        stats: "Matches: 40 | Wickets: 60  | Economy:6.5"
    },
    "Noor": {
        title: "Noor Ahmad",
        stats: "Matches: 100 | Wickets: 152 | Economy:6.5"
    },
    "Brewis": {
        title: "Dewald Brewis",
        stats: "Matches: 76 | Runs: 800 | Strike Rate: 158.5 "
    },
    "Ayush": {
        title: "Ayush Mhatre",
        stats: "Matches: 10 | Runs: 250 | Strike Rate: 138.5 "
    },
    "Thakur": {
        title: "Shardul Thakur",
        stats: "Matches: 206 | Wickets: 152 | Runs:1023 | Strike Rate: 128.5 | Economy:6.5"
    },
    "Urvil": {
        title: "Urvil Patel",
        stats: "Matches: 6 | Runs: 152 | Strike Rate: 148.5 "
    },
    "Robby": {
        title: "Robbin Uthappa",
        stats: "Matches: 216 | Runs: 2252 | Strike Rate: 138.5 "
    }

};

function showPlayerStat(playerName) {
    const display = document.getElementById("stat-display");
    const data = playerStatsData[playerName];

    display.innerHTML = `
        <h3>${data.title}</h3>
        <p style="font-size: 1.2rem; line-height: 1.6;">${data.stats}</p>
    `;
    
    // Smooth scroll to the stat display
    display.scrollIntoView({ behavior: 'smooth', block: 'center' });
}             

