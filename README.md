# anki-consistent-mcq
**Consistent shuffled multiple choice questions for [Anki](https://github.com/ankitects/anki)**  
I'm a Japanese. English is not my first language so there may be some mistakes. Suggestions or corrections are always welcome. Thank you for your understanding!  
日本語版は[こちら](docs/README-JA.md)です。Japanese version is [here](docs/README-JA.md).

## Tested environments
* Anki Desktop 25.09
* AnkiDroid 2.23.3

## Example
<img src="docs/images/scn_card.webp" width="60%">

|Environment|Front side|Back side|
|---|---|---|
|Anki Desktop|![](docs/images/scn_ankidesktop_0.webp)|![](docs/images/scn_ankidesktop_1.webp)|
|AnkiDroid|<img src="docs/images/scn_ankidroid_0.webp" width="60%">|<img src="docs/images/scn_ankidroid_1.webp" width="60%">|

## Usage
The cards have "Question", "Corrects", "Wrongs", "Explanation" as fields.  
"Corrects" and "Wrongs" are separated by `/`.  
### Front side
```html
{{Question}}

<div id="mcq"></div>

<script>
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
</script>
```

### Back side
```html
{{Question}}

<div id="back-mcq"></div>

<hr>

{{Explanation}}

<script>
document.getElementById("back-mcq").innerHTML=JSON.parse(sessionStorage.getItem("mcq_key"));
</script>
```

### Style
```css
#back-mcq{
	& .correct{
		color: red;
	}
}
```

## How it work?
I don't know in detail or when, but `sessionStorage` can available on recent Anki.  
Save options order with `sessionStorage.setItem` and load it `sessionStorage.getItem`.  

Front side important script.
```javascript
function RegisterOptions(key, separator){
    // delete former data
	sessionStorage.removeItem("mcq_key");

    // split fields as string array and convert to list item
	const corrects="{{Corrects}}".split(separator).map(str=>"<li class=\"correct\">"+str+"</li>");
	const wrongs="{{Wrongs}}".split(separator).map(str=>"<li class=\"wrong\">"+str+"</li>");

    // shuffle combined array and put unordered list
	const options="<ul>"+shuffle([...corrects,...wrongs]).join("")+"</ul>";
    
    // register sessionStorage
	sessionStorage.setItem(key, JSON.stringify(options));
}

// key is "mcq_key" and separator is "/"
RegisterOptions("mcq_key", "/");

// load from sessionStorage
var storedData=sessionStorage.getItem("mcq_key");

// json to string
var convertedData=JSON.parse(storedData);

// show mcq
document.getElementById("mcq").innerHTML=convertedData;
```

Back side script. Almost same as front.
```javascript
// load from sessionStorage
var storedData=sessionStorage.getItem("mcq_key");
var convertedData=JSON.parse(storedData);
document.getElementById("back-mcq").innerHTML=convertedData;
```

## Acknowledgements
This script was inspired by [anki-persistence](https://github.com/SimonLammer/anki-persistence) and used it as a reference.