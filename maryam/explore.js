let itemContainer = document.querySelector("#itemContainer")
let all_item = [];                     /* البتاع دة هيتخزن فيه الحاجات الي جاية من ال api*/

function display_items(list) {
    itemContainer.innerHTML = "";
     list.forEach(item => {
        if(statusFilter.value == "all" || item.status == statusFilter.value){
            if(categoryFilter.value == "all" || item.category == categoryFilter.value){
                if(searchInput.value == "" || item.title == searchInput.value){


                    let img = document.createElement("img");
                    img.src = item.image;
                    img.className = "item-img";
            

                    let badge = document.createElement("span");
                    badge.className = "badge " + item.status.toLowerCase();
                    badge.textContent = item.status;

                    let imagebox = document.createElement("div");
                    imagebox.className = "item-image";
                    imagebox.append(img, badge);

                    let title = document.createElement("h3");
                    title.className = "card-title";
                    title.textContent = item.title;

                    let place = document.createElement("p");
                    place.innerHTML = '<i class="fa-solid fa-location-dot"></i> ' + item.location;

                    let date = document.createElement("p");
                    date.innerHTML = '<i class="fa-solid fa-calendar-days"></i> ' + item.date;

                    let body = document.createElement("div");
                    body.className = "card-body";
                    body.append(title , place, date);

                    let card = document.createElement("div");
                    card.className = "item-card";
                    card.append(imagebox,body);

                    itemContainer.append(card);
                }
            }
            
        }
            
        });
}

async function getItems() {
    try {
        const response = await fetch("https://6b0dc491895470b8a160e07f.mockapi.io/items");

        let items = await response.json();

        all_item = items;
        display_items(items);

    }catch(error){
        console.log(error);
    }
    
}

let searchInput = document.querySelector("#searchInput");
let categoryFilter = document.querySelector("#categoryFilter");
let statusFilter = document.querySelector("#statusFilter");
let searchBtn = document.querySelector("#searchBtn");

function filter_items(){
   display_items(all_item);
}

searchBtn.addEventListener("click", filter_items);

let add_item_form = document.querySelector("#addItemForm");

async function add_item(event) {
    event.preventDefault();               /* عشان تمنع ان الصفحة تعمل ريفريش لما تتبعت لل api*/


    let new_item = {
        title: document.querySelector("#title").value,
        description: document.querySelector("#description").value,
        category: document.querySelector("#category").value,
        status: document.querySelector("#status").value,
        location: document.querySelector("#location").value,
        date:document.querySelector("#date").value,
        ownerName: document.querySelector("#ownerName").value,

    };

    await fetch("https://6b0dc491895470b8a160e07f.mockapi.io/items",{
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(new_item)
    });

    getItems();

}

add_item_form.addEventListener("submit", add_item);


getItems()