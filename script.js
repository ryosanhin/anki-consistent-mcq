// https://github.com/ryosanhin/anki-consistent-mcq
//---------------
// Front side
//---------------
function shuffle(array){
	for(let i=array.length-1;i>0;i--){
		var r=Math.floor(Math.random()*(i+1));
		[array[r], array[i]]=[array[i], array[r]];
	}
	return array;
}

function RegisterOptions(key, separator){
	sessionStorage.removeItem(key);
	const corrects="{{Corrects}}".split(separator).map(str=>"<li class=\"correct\">"+str+"</li>");
	const wrongs="{{Wrongs}}".split(separator).map(str=>"<li class=\"wrong\">"+str+"</li>");
	const options="<ul>"+shuffle([...corrects,...wrongs]).join("")+"</ul>";
	sessionStorage.setItem(key, JSON.stringify(options));
}

RegisterOptions("mcq_key", "/");
document.getElementById("mcq").innerHTML=JSON.parse(sessionStorage.getItem("mcq_key"));

//---------------
// Back side
//---------------
document.getElementById("back-mcq").innerHTML=JSON.parse(sessionStorage.getItem("mcq_key"));