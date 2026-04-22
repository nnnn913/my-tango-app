<script>
let wordList = JSON.parse(localStorage.getItem('myWords')) || [];
let currentQuestion = null;

function addWord() {
    const word = document.getElementById('wordInput').value;
    const meaning = document.getElementById('meaningInput').value;
    if(word && meaning) {
        wordList.push({ word, meaning });
        localStorage.setItem('myWords', JSON.stringify(wordList));
        alert('保存しました！');
        document.getElementById('wordInput').value = '';
        document.getElementById('meaningInput').value = '';
    }
}

function startTest() {
    if (wordList.length === 0) return alert('単語を登録してください');
    const randomIndex = Math.floor(Math.random() * wordList.length);
    currentQuestion = wordList[randomIndex];
    document.getElementById('questionText').innerText = `「${currentQuestion.meaning}」を英語で？`;
    document.getElementById('resultText').innerText = '';
    document.getElementById('answerInput').value = '';
}

function checkAnswer() {
    const userAnswer = document.getElementById('answerInput').value;
    if (userAnswer === currentQuestion.word) {
        document.getElementById('resultText').innerText = "正解！⭕️";
    } else {
        document.getElementById('resultText').innerText = `残念。正解は ${currentQuestion.word} です。`;
    }
}
// キーボードの入力を見張る命令
document.getElementById('answerInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkAnswer(); // Enterが押されたら回答ボタンと同じ動きをする
    }
});
function showList() {
    const listView = document.getElementById('wordListView');
    const listButton = document.querySelector('button[onclick="showList()"]');

    // もしリストが表示されているなら、隠してボタンの文字を変える
    if (listView.innerHTML !== '') {
        listView.innerHTML = '';
        listButton.innerText = '登録リストを見る';
    } 
    // リストが空なら、中身を作って表示する
    else {
        listButton.innerText = 'リストを閉じる';
        wordList.forEach((item, index) => {
            const li = document.createElement('li');
            li.style.marginBottom = "5px";
            li.innerText = `${item.word} (${item.meaning}) `;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.innerText = '削除';
            deleteBtn.style.marginLeft = "10px";
            deleteBtn.onclick = function() {
                wordList.splice(index, 1);
                localStorage.setItem('myWords', JSON.stringify(wordList));
                listView.innerHTML = ''; // 一旦クリアして
                showList(); // 再描画（これで「閉じる」状態にならないようにする）
            };
            li.appendChild(deleteBtn);
            listView.appendChild(li);
        });
    }
}
let isStudyVisible = true;

function toggleStudyList() {
    const studyList = document.getElementById('studyListView');
    const btn = document.getElementById('toggleStudyBtn');
    
    isStudyVisible = !isStudyVisible; // 状態を反転
    
    if (isStudyVisible) {
        studyList.style.display = 'block';
        btn.innerText = '隠す';
    } else {
        studyList.style.display = 'none';
        btn.innerText = '表示';
    }
}
</script>