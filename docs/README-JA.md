# anki-consistent-mcq
**Consistent shuffled multiple choice questions for [Anki](https://github.com/ankitects/anki)**  
**表面と裏面で選択肢の並び順が変わらない[Anki](https://github.com/ankitects/anki)用MCQ**
## 実行が確認できた環境
* Anki Desktop 25.09
* AnkiDroid 2.23.3

## 使用例
<img src="images/scn_card.webp" width="60%">

|実行環境|表面|裏面|
|---|---|---|
|Anki Desktop|![](images/scn_ankidesktop_0.webp)|![](images/scn_ankidesktop_1.webp)|
|AnkiDroid|<img src="images/scn_ankidroid_0.webp" width="60%">|<img src="images/scn_ankidroid_1.webp" width="60%">|

## 使い方
カードの入力フィールドは「Question」、「Corrects」、「Wrongs」、「Explanation」。  
「Corrects」と「Wrongs」は`/`で分割（`split`）します。.  
### 表面のテンプレート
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
	sessionStorage.removeItem("mcq_key");
	const corrects="{{Corrects}}".split(separator).map(str=>"<li class=\"correct\">"+str+"</li>");
	const wrongs="{{Wrongs}}".split(separator).map(str=>"<li class=\"wrong\">"+str+"</li>");
	const options="<ul>"+shuffle([...corrects,...wrongs]).join("")+"</ul>";
	sessionStorage.setItem(key, JSON.stringify(options));
}

RegisterOptions("mcq_key", "/");

document.getElementById("mcq").innerHTML=JSON.parse(sessionStorage.getItem("mcq_key"));
</script>
```

### 裏面のテンプレート
```html
{{Question}}

<div id="back-mcq"></div>

<hr>

{{Explanation}}

<script>
document.getElementById("back-mcq").innerHTML=JSON.parse(sessionStorage.getItem("mcq_key"));
</script>
```

### スタイル
```css
#back-mcq{
	& .correct{
		color: red;
	}
}
```

## 仕組み
詳しい内容や時期はわかりませんが、最近のAnkiは`sessionStorage`が利用できるらしいです。  
そこで`sessionStorage.setItem`を利用して選択肢の並びを保存して、`sessionStorage.getItem`で取り出すことで表裏での表示を同じにします。

表面のスクリプトの詳細
```javascript
function RegisterOptions(key, separator){
    // 前のデータが残っていると面倒なので削除
	sessionStorage.removeItem(key);

    // 選択肢を"/"で分割した後、要素全体を<li>で囲ってリスト要素にする
	const corrects="{{Corrects}}".split(separator).map(str=>"<li class=\"correct\">"+str+"</li>");
	const wrongs="{{Wrongs}}".split(separator).map(str=>"<li class=\"wrong\">"+str+"</li>");

    // 正答と誤答をひとまとめにしてシャッフル、その後<ul>で囲って箇条書きにする
	const options="<ul>"+shuffle([...corrects,...wrongs]).join("")+"</ul>";
    
    // sessionStorage に保存
	sessionStorage.setItem(key, JSON.stringify(options));
}

// key を"mcq_key"、separator を"/"としてメソッド呼び出し
RegisterOptions("mcq_key", "/");

// sessionStorage から読み込み
var storedData=sessionStorage.getItem("mcq_key");

// json を string に変換
var convertedData=JSON.parse(storedData);

// <div id="mcq">に挿入
document.getElementById("mcq").innerHTML=convertedData;
```

裏面はほとんど表面と同じです。
```javascript
// load from sessionStorage
var storedData=sessionStorage.getItem("mcq_key");
var convertedData=JSON.parse(storedData);
document.getElementById("back-mcq").innerHTML=convertedData;
```

## 謝辞・参考資料
このスクリプトは[anki-persistence](https://github.com/SimonLammer/anki-persistence)からアイデアを得て、また参考にして作成しました。