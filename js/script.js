
/* =====================================================
   JAV INDUSTRIES
   SCRIPT.JS
   PARTE 3
===================================================== */

const terminal = document.getElementById("terminal");
const output = document.getElementById("terminal-output");

function print(text){

    const line = document.createElement("p");

    line.textContent = text;

    output.appendChild(line);

    output.scrollTop = output.scrollHeight;

}

function help(){

    print("");

    print("AVAILABLE COMMANDS");

    print("------------------------------");

    print("help");

    print("projects");

    print("videos");

    print("about");

    print("youtube");

    print("twitter");

    print("lab");

    print("status");

    print("clear");

    print("time");

    print("date");

    print("whoami");

    print("secret");

    print("");

}

function projects(){

    print("");

    print("PROJECT DATABASE");

    print("");

    print("[001] Cursor con Ansiedad");

    print("[002] Twitter Apology Bot");

    print("[003] IA Search Judge");

    print("[004] Robot Inutil");

    print("[005] ?????");

    print("");

}

function about(){

    print("");

    print("JAV INDUSTRIES");

    print("Experimental Software Laboratory");

    print("");

    print("Construyendo programas");

    print("y robots que nadie pidio.");

    print("");

}

function youtube(){

    print("");

    print("OPENING CHANNEL...");

    setTimeout(() => {

        window.open("https://youtube.com/@ElMundoDeJav","_blank");

    },700);

}

function twitter(){

    print("");

    print("OPENING X PROFILE...");

    // Cambia este enlace

    setTimeout(()=>{

        window.open("https://x.com/","_blank");

    },700);

}

function lab(){

    print("");

    print("LAB STATUS");

    print("");

    print("Robot Inutil");

    print("65%");

    print("");

    print("Cursor con Ansiedad");

    print("Completed");

    print("");

}

function whoami(){

    print("");

    print("USER : GUEST");

    print("CLEARANCE LEVEL : 0");

    print("");

}

function status(){

    print("");

    print("SYSTEM ONLINE");

    print("NETWORK STABLE");

    print("ALL MODULES READY");

    print("");

}

function secret(){

    print("");

    print("ACCESS DENIED.");

    print("");

}

function currentTime(){

    const d = new Date();

    print("");

    print(d.toLocaleTimeString());

    print("");

}

function currentDate(){

    const d = new Date();

    print("");

    print(d.toLocaleDateString());

    print("");

}

terminal.addEventListener("keydown",function(e){

    if(e.key!="Enter") return;

    const cmd = terminal.value.trim().toLowerCase();

    print("> "+cmd);

    switch(cmd){

        case "help":

            help();

        break;

        case "projects":

            projects();

        break;

        case "videos":

            print("");

            print("No videos loaded.");

            print("");

        break;

        case "about":

            about();

        break;

        case "youtube":

            youtube();

        break;

        case "twitter":

            twitter();

        break;

        case "lab":

            lab();

        break;

        case "status":

            status();

        break;

        case "whoami":

            whoami();

        break;

        case "secret":

            secret();

        break;

        case "time":

            currentTime();

        break;

        case "date":

            currentDate();

        break;

        case "clear":

            output.innerHTML="";

        break;

        case "":

        break;

        default:

            print("");

            print("UNKNOWN COMMAND");

            print("Type HELP");

            print("");

    }

    terminal.value="";

});

/*==========================
RANDOM STATUS BARS
==========================*/

function randomBar(className,min,max){

    const bar=document.querySelector(className);

    const value=Math.floor(Math.random()*(max-min)+min);

    bar.style.width=value+"%";

}

setInterval(()=>{

    randomBar(".cpu",55,95);

    randomBar(".memory",40,90);

    randomBar(".network",85,100);

    randomBar(".power",70,100);

},2000);

/*==========================
WELCOME
==========================*/

setTimeout(()=>{

    print("");

    print("Type HELP to begin.");

    print("");

},1000);

/*==========================
EASTER EGGS
==========================*/

const easter={

    "banana":[

        "",

        "Banana Protocol Loaded.",

        ""

    ],

    "coffee":[

        "",

        "Coffee reserves critical.",

        "Engineer required.",

        ""

    ],

    "42":[

        "",

        "Correct.",

        ""

    ],

    "marathon":[

        "",

        "UESC Marathon",

        "Connection Lost...",

        ""

    ],

    "doom":[

        "",

        "Rip And Tear.",

        ""

    ],

    "jav":[

        "",

        "Welcome back, creator.",

        ""

    ]

};

terminal.addEventListener("keydown",function(e){

    if(e.key!="Enter") return;

    const cmd=terminal.value.trim().toLowerCase();

    if(easter[cmd]){

        easter[cmd].forEach(line=>print(line));

    }

});

/*==========================
BLINK TITLE
==========================*/

let visible=true;

setInterval(()=>{

    document.title=visible?

    "JAV INDUSTRIES":

    "█ JAV INDUSTRIES";

    visible=!visible;

},900);
