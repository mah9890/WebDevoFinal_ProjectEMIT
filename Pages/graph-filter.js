let graphWanted = document.querySelector('#graph-type');

let graph = document.querySelectorAll('.graph');

const message = document.getElementById('no-results');

function filterGraphs(){
	console.log("graph selected:", graphWanted.value);
	const selectedGraph = graphWanted.value;

	let graphDisplayed = 0 

	graph.forEach( graph => {
		const matchesGraph = (graph.classList.contains(selectedGraph));

		if (matchesGraph){
			graph.classList.remove('hidden');
			graphDisplayed ++;
		}

		else{
			graph.classList.add('hidden');
		}
	});

	console.log(graphDisplayed);

	if (graphDisplayed == 0){
		message.textContent ="No content found. Select a new theme or topic.";
	}

	else {
		message.textContent ="";
	}

}

graphWanted.addEventListener("change", filterGraphs);