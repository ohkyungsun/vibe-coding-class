const quizData = [
    {
        question: "1. 다음 중 파이썬 조건식의 결과가 'True'인 것은?",
        code: "",
        options: ["5 > 10", "10 == '10'", "3 <= 5", "7 != 7"],
        correct: 2
    },
    {
        question: "2. 변수 x가 10일 때, 다음 코드의 실행 결과는?",
        code: `x = 10\nif x > 5:\n    print("A")`,
        options: ["A", "B", "아무것도 출력되지 않음", "에러 발생"],
        correct: 0
    },
    {
        question: "3. 변수 score가 80일 때, 다음 코드의 실행 결과는?",
        code: `score = 80\nif score >= 90:\n    print("Pass")\nelse:\n    print("Fail")`,
        options: ["Pass", "Fail", "에러 발생", "실행되지 않음"],
        correct: 1
    },
    {
        question: "4. 다중 조건 처리를 위한 파이썬의 올바른 키워드 순서는?",
        code: "",
        options: [
            "if - else - elif", 
            "if - elif - else", 
            "elif - if - else", 
            "else - elif - if"
        ],
        correct: 1
    },
    {
        question: "5. 변수 num이 0일 때, 다음 코드의 출력 결과는?",
        code: `num = 0\nif num > 0:\n    print("양수")\nelif num < 0:\n    print("음수")\nelse:\n    print("영")`,
        options: ["양수", "음수", "영", "에러 발생"],
        correct: 2
    }
];

const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const questionCode = document.getElementById('question-code');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const finalScore = document.getElementById('final-score');
const retryBtn = document.getElementById('retry-btn');

let currentQuestion = 0;
let score = 0;
let isAnswered = false;

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    quizScreen.classList.add('active');
    quizScreen.classList.remove('hidden');
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    loadQuestion();
}

function loadQuestion() {
    isAnswered = false;
    const currentQuiz = quizData[currentQuestion];
    
    // 진행률 업데이트
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.innerText = `${currentQuestion + 1} / ${quizData.length} 문제`;

    // 문제 텍스트 및 코드 설정
    questionText.innerText = currentQuiz.question;
    if (currentQuiz.code) {
        questionCode.innerText = currentQuiz.code;
        questionCode.classList.remove('hidden');
    } else {
        questionCode.classList.add('hidden');
    }

    // 옵션 버튼 생성
    optionsContainer.innerHTML = '';
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(button, index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(button, selectedIndex) {
    if (isAnswered) return;
    isAnswered = true;

    const currentQuiz = quizData[currentQuestion];
    const correctIndex = currentQuiz.correct;

    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        score += 20; // 5문제이므로 문제당 20점
    } else {
        button.classList.add('wrong');
        // 오답일 경우 정답도 초록색으로 표시해주기
        optionsContainer.children[correctIndex].classList.add('correct');
    }

    // 1.5초 후 다음 문제로 넘어감
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('active');
    resultScreen.classList.remove('hidden');
    
    finalScore.innerText = score;
}

retryBtn.addEventListener('click', initQuiz);

// 시작
initQuiz();
