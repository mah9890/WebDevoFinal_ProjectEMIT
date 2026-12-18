let colorModeButton = document.querySelector('#color-mode-button');
let colorModeLabel = document.querySelector('#color-mode-label');
let pageBody = document.querySelector("body");


function toggleColorMode(){
  pageBody.classList.toggle("dark-mode");
  pageBody.classList.toggle("light-mode");

  if(pageBody.classList.contains("dark-mode")){
    colorModeLabel.textContent = "Light Mode";}

  else{
    colorModeLabel.textContent = "Dark Mode"
  }
}

colorModeButton.addEventListener("click", toggleColorMode);

/*Responsive logo by mode and mediaQuery*/