let formatWanted = document.querySelector('#format');
let themeWanted = document.querySelector('#theme');

let content = document.querySelectorAll('.content-box');

const message = document.getElementById('no-results');

function FilterContent(){
	
	console.log("format selected:", formatWanted.value);
	const selectedFormat = formatWanted.value;

	console.log("theme selected:", themeWanted.value);
	const selectedTheme = themeWanted.value;

	let contentDisplayed = 0

	content.forEach( content => {
		const matchesFormat = (selectedFormat == 'all' || content.classList.contains(selectedFormat));
		const matchesTheme = (selectedTheme == 'all' || content.classList.contains(selectedTheme));
		
		if (matchesFormat && matchesTheme) {
      		content.classList.remove('hidden');
      		contentDisplayed ++;
    	} 

    	else {
      		content.classList.add('hidden');
    	}

	});

	console.log(contentDisplayed);

	if (contentDisplayed == 0){
		message.textContent ="No content found. Select a new theme or topic.";
	}

	else {
		message.textContent ="";
	}
	
}


formatWanted.addEventListener("change", FilterContent);
themeWanted.addEventListener("change", FilterContent);

/* Used AI for this part, specifically to combine the filter property. 
Conversation linked here: https://gemini.google.com/share/d/1AMYUwxM6vZ8916BdGsqGzNvXZ-nl_AYZ?usp=sharing */