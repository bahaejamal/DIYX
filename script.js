

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
 setTimeout(() => {
    loader.style.display = "none";
  
  }, 2000);
  
});

document.getElementById("year").textContent = new Date().getFullYear();

