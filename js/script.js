const body  = document.querySelector("body"),
      nav   = document.querySelector("nav"),
      modeToogle  = document.querySelector(".dark-light"),
      searchToogle  = document.querySelector(".searchToggle"),
      siderbarOpen  = document.querySelector(".siderbarOpen"),
      siderbarClose  = document.querySelector(".siderbarClose");

      let getMode=localStorage.getItem("mode");
        if (getMode && getMode ==="dark-mode") {
          body.classList.add("dark");
        }
      
//js code to toggle dark and light mode
      modeToogle.addEventListener("click", () =>{
        modeToogle.classList.toggle("active");
        body.classList.toggle("dark");
        //js code to keep user selected mode even page refresh or file reopen
        if(!body.classList.contains("dark")){
          localStorage.setItem("mode" , "light-mode");
        }else
        {
          localStorage.setItem("mode" , "dark-mode");
        }
      });

//js code to toggle search box
      searchToogle.addEventListener("click", () =>{
        searchToogle.classList.toggle("active");
      });

//js code to toggle sidebar
siderbarOpen.addEventListener("click", () =>{
  nav.classList.add("active");
});

body.addEventListener("click", e=>{
  let clickedElm =e.target;

  if(!clickedElm.classList.contains("siderbarOpen") && !clickedElm.classList.contains("menu")){
    nav.classList.remove("active");
  }
});

