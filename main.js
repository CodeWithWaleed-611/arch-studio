const menuBtnOpen = document.getElementById("menu-btn-open");
const menuBtnClose = document.getElementById("menu-btn-close");

const toggleMenu=()=>{
    const menuList = document.getElementById("menu-list");
    menuBtnOpen.classList.toggle("hidden")
    menuBtnClose.classList.toggle("hidden");
    menuList.classList.toggle("hidden");

}
if(menuBtnOpen && menuBtnClose){
    menuBtnOpen.addEventListener("click", toggleMenu);
    menuBtnClose.addEventListener("click", toggleMenu)

}




