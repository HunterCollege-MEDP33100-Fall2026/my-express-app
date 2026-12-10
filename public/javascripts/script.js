// ADD YOUR CODE BELOW 

// 1. Start with an array of strings (ex: "grapes", "bread", "tea")
let todoItems = [];

async function getItems() {
    const response = await fetch('/items');
    const items = await response.json();

    todoItems = items;
    updateList();
}

getItems();

async function createItem(item) {
    const body = {
        content: item.content,
        image_url: item.image_url,
        completed: false
    };
    console.log(JSON.stringify(body));
    const response = await fetch('/items', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body)
    });
    const data = await response.json();
    console.log(data);
}

async function updateItem(id, completed) {
    const body = {
        id: id,
        completed: completed,
    };
    console.log(JSON.stringify(body));
    const response = await fetch('/items', {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body)
    });
    const data = await response.json();
    console.log(data);
}

// 2. Create variables for each interactive DOM element
const addItemButton = document.getElementById('add-item-button');
// add more variables below
const list = document.getElementById('list');
const textInput = document.getElementById('text');
const sortBtn = document.getElementById('sort');
const clearBtn = document.getElementById('clear');



// 3. Write a function to display all items in the #list element
function updateList() {
    list.innerHTML = '';

    // add your code here
    for(let i = 0; i < todoItems.length; i++) {

        const liElement = document.createElement('li');
        liElement.setAttribute('id', todoItems[i]._id);
        liElement.setAttribute('completed', todoItems[i].completed || false);
        liElement.innerText = todoItems[i].content;
        liElement.addEventListener('click', function(event) {
            const id = event.currentTarget.id;
            updateItem(id, true);
            window.location.reload();
        })

        // create image element
        if (todoItems[i].image_url) {
            const imageEl = document.createElement('img');
            imageEl.src = todoItems[i].image_url;
            liElement.appendChild(imageEl);
        }
       

        list.appendChild(liElement);
    }
}

// 4. Handle adding a new item when the form is submitted
addItemButton.addEventListener('click', function () {
    // add your code here
    // 1. take the value of the text input
    const value = textInput.value;
   
    if (value.length > 0) {
        console.log(value)

        // 2. add it to the array
        // todoItems.push(value);
        // console.log(todoItems);

        // updateList();

        createItem({
            content: value,
            image_url: document.getElementById('image').src
        });

        textInput.value = '';
    }

    
});




// 5. Sort items alphabetically when sortBtn is clicked
sortBtn.addEventListener("click", () => {
    // add your code here
    // 1. sort the list
    todoItems.sort(function(a, b) {
        return a.localeCompare(b)
    });

    // 2. update the list
    updateList();
});




// 6. Clear all items when clearBtn is clicked
clearBtn.addEventListener("click", () => {
    // add your code here
    todoItems = [];
    updateList();
});