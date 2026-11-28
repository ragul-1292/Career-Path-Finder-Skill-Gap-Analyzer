const careerSkills = {

    "Frontend Developer":[
        "html",
        "css",
        "javascript",
        "react",
        "git"
    ],

    "Java Developer":[
        "java",
        "oops",
        "jdbc",
        "spring",
        "mysql"
    ],

    "Python Developer":[
        "python",
        "django",
        "flask",
        "sql",
        "git"
    ],

    "Data Analyst":[
        "excel",
        "sql",
        "power bi",
        "python",
        "statistics"
    ]
};

function analyzeSkills(){

    let name =
    document.getElementById("name").value;

    let career =
    document.getElementById("career").value;

    let skills =
    document.getElementById("skills")
    .value
    .toLowerCase()
    .split(",")
    .map(skill => skill.trim());

    let requiredSkills =
    careerSkills[career];

    let missingSkills =
    requiredSkills.filter(
        skill => !skills.includes(skill)
    );

    let matchedSkills =
    requiredSkills.length -
    missingSkills.length;

    let percentage =
    Math.round(
        (matchedSkills /
        requiredSkills.length)*100
    );

    let roadmap = "";

    missingSkills.forEach(skill=>{
        roadmap += `<li>Learn ${skill}</li>`;
    });

    document.getElementById("result")
    .innerHTML = `

    <div class="card">

        <h2>Hello ${name}</h2>

        <h3>Career Selected:
        ${career}</h3>

        <div class="progress">
            <div class="progress-bar"
            style="width:${percentage}%">
            ${percentage}%
            </div>
        </div>

        <h3 style="margin-top:20px;">
        Missing Skills
        </h3>

        <ul>
        ${missingSkills.length ?
        missingSkills.map(skill =>
        `<li>${skill}</li>`).join("")
        :
        "<li>No Missing Skills 🎉</li>"}
        </ul>

        <h3 style="margin-top:20px;">
        Learning Roadmap
        </h3>

        <ul>
        ${roadmap}
        </ul>

    </div>
    `;
}