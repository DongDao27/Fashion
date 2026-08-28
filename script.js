var man = [
    { id: 1, name: "Áo sơ mi xanh nam", price: "250.000 đ", image: "images/anh1.jpg" },
    { id: 2, name: "Áo polo nam thanh lịch", price: "398.000 đ", image: "images/anh2.jpg" },
    { id: 3, name: "Sơ mi trắng nam", price: "300.000 đ", image: "images/anh3.jpg" },
    { id: 4, name: "Áo thun kẻ sọc nam", price: "300.000 đ", image: "images/anh4.jpg" }
];

var women = [
    { id: 1, name: "Váy hoa nữ tính", price: "350.000 đ", oldPrice: "470.000 đ", image: "images/nu4.jpg" },
    { id: 2, name: "Áo thun nữ hiện đại", price: "220.000 đ", oldPrice: "320.000 đ", image: "images/nu3.jpg" },
    { id: 3, name: "Áo khoác nữ", price: "450.000 đ", oldPrice: "590.000 đ", image: "images/nu2.jpg" },
    { id: 4, name: "Váy công sở", price: "390.000 đ", oldPrice: "520.000 đ", image: "images/nu1.jpg" }
];

function listProducts() {
    for (var i = 0; i <= women.length - 1; i++) {
        var demo = '<article class="product-card fashion-women">';
        demo += '<img src="' + women[i].image + '" alt="' + women[i].name + '">';
        demo += '<div class="product-info">';
        demo += '<h2 class="product-name">' + women[i].name + '</h2>';
        demo += '<p class="product-price">' + women[i].price + ' <span class="old-price">' + women[i].oldPrice + '</span></p>';
        demo += '<button class="buy-button" type="button" onclick="order()">Đặt mua</button>';
        demo += '</div>';
        demo += '</article>';
        document.getElementById("womenProducts").innerHTML += demo;
    }

    for (var j = 0; j <= man.length - 1; j++) {
        var demo2 = '<article class="product-card fashion-men">';
        demo2 += '<img src="' + man[j].image + '" alt="' + man[j].name + '">';
        demo2 += '<div class="product-info">';
        demo2 += '<h2 class="product-name">' + man[j].name + '</h2>';
        demo2 += '<p class="product-price">' + man[j].price + '</p>';
        demo2 += '<button class="buy-button" type="button" onclick="order()">Đặt mua</button>';
        demo2 += '</div>';
        demo2 += '</article>';
        document.getElementById("menProducts").innerHTML += demo2;
    }
}

function order() {
    alert("Cảm ơn quý khách đã mua hàng!");
}

function showProducts(type, button) {
    var cards = document.getElementsByClassName("product-card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].hidden = false;
    }

    document.getElementById("searchInput").value = "";
    document.getElementById("womenSection").hidden = type === "men";
    document.getElementById("menSection").hidden = type === "women";
    document.getElementById("emptyMessage").hidden = true;

    var menu = document.getElementsByClassName("nav-link");
    for (var i = 0; i < menu.length; i++) {
        menu[i].classList.remove("active");
    }
    button.classList.add("active");
}

function searchProducts() {
    var keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    var cards = document.getElementsByClassName("product-card");
    var count = 0;

    document.getElementById("womenSection").hidden = false;
    document.getElementById("menSection").hidden = false;
    for (var i = 0; i < cards.length; i++) {
        var productName = cards[i].getElementsByClassName("product-name")[0].innerText.toLowerCase();
        if (productName.indexOf(keyword) !== -1) {
            cards[i].hidden = false;
            count++;
        } else {
            cards[i].hidden = true;
        }
    }
    document.getElementById("emptyMessage").hidden = count !== 0;
}
