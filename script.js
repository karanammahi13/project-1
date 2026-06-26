let items = JSON.parse(localStorage.getItem("items")) || [];

displayItems();

function addItem(){

    const name = document.getElementById("itemName").value;
    const type = document.getElementById("itemType").value;
    const location = document.getElementById("location").value;
    const imageFile = document.getElementById("itemImage").files[0];

    if(name === "" || location === ""){
        alert("Please fill all fields");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e){

        const item = {
            name:name,
            type:type,
            location:location,
            image:e.target.result
        };

        items.push(item);

        localStorage.setItem(
            "items",
            JSON.stringify(items)
        );

        clearForm();
        displayItems();
    };

    if(imageFile){
        reader.readAsDataURL(imageFile);
    }
    else{

        const item = {
            name:name,
            type:type,
            location:location,
            image:""
        };

        items.push(item);

        localStorage.setItem(
            "items",
            JSON.stringify(items)
        );

        clearForm();
        displayItems();
    }
}

function clearForm(){

    document.getElementById("itemName").value = "";
    document.getElementById("location").value = "";
    document.getElementById("itemImage").value = "";
}

function displayItems(){

    const lostList =
        document.getElementById("lostList");

    const foundList =
        document.getElementById("foundList");

    const matchList =
        document.getElementById("matchList");

    lostList.innerHTML = "";
    foundList.innerHTML = "";
    matchList.innerHTML = "";

    const lostItems =
        items.filter(item => item.type === "Lost");

    const foundItems =
        items.filter(item => item.type === "Found");

    lostItems.forEach(item => {

        lostList.innerHTML += `
        <div class="card">
            ${item.image ?
            `<img src="${item.image}">` : ""}
            <p><strong>${item.name}</strong></p>
            <p>📍 ${item.location}</p>
        </div>`;
    });

    foundItems.forEach(item => {

        foundList.innerHTML += `
        <div class="card">
            ${item.image ?
            `<img src="${item.image}">` : ""}
            <p><strong>${item.name}</strong></p>
            <p>📍 ${item.location}</p>
        </div>`;
    });

    lostItems.forEach(lost => {

        foundItems.forEach(found => {

            if(
                lost.name.toLowerCase() ===
                found.name.toLowerCase()
            ){

                matchList.innerHTML += `
                <div class="match">
                    ✅ Match Found :
                    ${lost.name}
                </div>`;
            }
        });
    });
}

function searchItem(){

    const keyword =
    document.getElementById("searchInput")
    .value.toLowerCase();

    const result =
    document.getElementById("searchResult");

    const filtered =
    items.filter(item =>
        item.name.toLowerCase()
        .includes(keyword)
    );

    result.innerHTML = "";

    if(filtered.length === 0){

        result.innerHTML =
        "<p>No Items Found</p>";

        return;
    }

    filtered.forEach(item => {

        result.innerHTML += `
        <div class="card">
            ${item.image ?
            `<img src="${item.image}">` : ""}
            <p><strong>${item.name}</strong></p>
            <p>${item.type}</p>
            <p>📍 ${item.location}</p>
        </div>`;
    });
}