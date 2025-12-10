// Header - Notify
const itemHasNotify = document.querySelector(".header__navbar-item--has-notify");
const notify = document.querySelector(".header__notify");
itemHasNotify.addEventListener("mouseenter", function () {
    notify.classList.remove("hide");
    notify.classList.add("show");
});
itemHasNotify.addEventListener("mouseleave", function () {
    notify.classList.remove("show");
    notify.classList.add("hide");
});

// Header - Language
const itemHasLanguage = document.querySelector(".header__navbar-item--has-language");
const language = document.querySelector(".header__language");
itemHasLanguage.addEventListener("mouseenter", function () {
    language.classList.remove("hide");
    language.classList.add("show");
});
itemHasLanguage.addEventListener("mouseleave", function () {
    language.classList.remove("show");
    language.classList.add("hide");
});

// Header - Search - Cart
const searchIconCart = document.querySelector(".header__search-cart-wrap");
const cartList = document.querySelector(".header__search-cart");
searchIconCart.addEventListener("mouseenter", function () {
    cartList.classList.remove("hide");
    cartList.classList.add("show");
});
searchIconCart.addEventListener("mouseleave", function () {
    cartList.classList.remove("show");
    cartList.classList.add("hide");
});
