let container = document.querySelector("#latestitems");
async function getitems () {
    try{
        const response =await fetch("https://6b0ac488ad1cde8121142f72.mockapi.io/items");
        let data = await response.json();
        let lastthreeitems = data.slice(-3);
        lastthreeitems.forEach(item=>{
        let card = document.createElement("div");
        card.className ="item_cards";

        let imagecontainer = document.createElement("div");
        imagecontainer.className ="card-img";

        let img = document.createElement("img");
        img.className ="item.image";
        img.src = item.image;

        let badge =document.createElement("span");
        badge.textContent = item.status;
        badge.className = item.status;

        let textcontainer =document.createElement("div");
        textcontainer.className ="card-text";

        let title =document.createElement("h3");
        title.textContent =item.title;

        let description = document.createElement("p");
        description.textContent =item.description;

        let category = document.createElement("p");
        category.textContent =item.category;

        let location = document.createElement("p");
        location.textContent =item.location ;

        let date = document.createElement("p");
        date.textContent =item.date;

        imagecontainer.append(img,badge);
        textcontainer.append(title,description,category,location,date);
        card.append(imagecontainer,textcontainer);
        container.append(card);
        });
    }catch(error){
        console.log(error);
    }
    }
getitems();




