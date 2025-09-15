// This is the start of the to-do app

const readline = require('readline-sync'); // Need this to read user imputs

const toDoList = []; //First this array is created to hold the to-do tasks

// This is a list of motivational quotes for the user to access randomly when they need some extra motivation
const motivationList = ["Perfection is not attainable. But if we chase perfection we can catch excellence. - Vince Lombardi", 
     "Success consists of going from failure to failure without loss of enthusiasm - Winston Churchill.", 
     "Great things are done by a series of small things brought together - Vincent van Gogh",
     "It always seems impossible until it's done - Nelson Mandela",
     "Believe you can and you're halfway there - Theodore Roosevelt",
     "You can't cross the sea merely by standing and staring at the water - Rabindranath Tagore",
     "The secret of getting ahead is getting started -Mark Twain" 
];


let userChoice = "";

//This is the example of building the array
//An empty array is created to store the tasks from the to do list
//As the user adds items, the array holds the tasks
function addTask() {
    const name = readline.question("What is the new to do?");
    const difficulty = readline.question("How difficult is it? (easy, medium, hard)");
    //using object for all task related data
    const newTask = {
        name: name,
        difficulty: difficulty,
        completed: false
    };
    //buliding array with to-do tasks and adding it with the push method 
    toDoList.push(newTask);

    showMenu()
}

//function to view all items
function viewTasks() {
    //This is the working with loops example
    //This function is using the array with the for each method
    //It is looping over every to-do list item, and displaying each task
    toDoList.forEach((task, index) => {
        //This is the stringing characters example
        //it displays the task and the its corresponding property while adressing the user with the log
        console.log("Task "+index+": "+task.name+" with Difficulty: "+task.difficulty);
    });

    showMenu();
}

function markCompleted() {
    //Did not write code for this function
    //Code would need to have the user mark their to-do item as completed
    //The code would be written in a way to respond to the difficulty of the to-do list task with a positive message or quote for completing it

    showMenu();
}

// This function was created if the user wanted to see a motivational quote for inspiration or motivation
function motivationPlease() {
    //show random motivation by finding random index
    let index = Math.floor(Math.random() * motivationList.length);
    //show the corresponding motivational quote from the list
    console.log(motivationList[index]);

    showMenu();
}

// This function is the menu, it askes the user what the user wants to do
function showMenu() {

    console.log(`\u{1F44B} Welcome to your Motivational To-Do App!

    Would you like to:
    1. View pending tasks
    2. Write down a new task
    3. Mark a task as complete
    4. Motivation please
    `);

    userChoice = readline.question("Enter option ");

    //The menu options is the example for control structure and logic code
    //It takes an interget input based on what the user wants to do
    //The corresponding function is called
    if (userChoice === "1") {
        console.log("Let's view pending tasks.");
        // Needs a function to be able to view all tasks
        viewTasks();
    } else if (userChoice === "2") {
        console.log("Let's add a new task.");
        // Needs a function to be able to add a new task
        addTask();
    } else if (userChoice === "3") {
        console.log("Let's mark a task as complete.");
        // A function needs be to called 
        markCompleted();
    } else if (userChoice === "4") {
        console.log("Let's provide some motivation");
        // Provide motivation
        motivationPlease();
    } else {
        console.log("Invalid choice. Please refresh and try again.");
    }

}
// this shows the user the menu
showMenu();


// With the 4 menu options, all of them can be selected, but only 1,2 and 4 work fully.
// I would need to create a function to handle the completion and respond back with a motivational quote.
// I would also need to possibly use pop() in order to remove the item from the to-do list
