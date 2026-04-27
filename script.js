let array = [];
let steps = [];
let stepIndex = 0;
let interval;

function generateArray() {
    array = [];
    for (let i = 0; i < 8; i++) {
        array.push(Math.floor(Math.random() * 90) + 10);
    }
    renderArray();
}

function setUserArray() {
    let input = document.getElementById("userArray").value;
    if (input.trim() === "") return;
    array = input.split(",").map(Number).filter(num => !isNaN(num));
    renderArray();
}

function renderArray(arr = array) {
    const container = document.getElementById("array");
    container.innerHTML = "";

    arr.forEach(value => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value * 3 + "px";
        bar.innerText = value;
        container.appendChild(bar);
    });
}

function saveStep(arr) {
    steps.push([...arr]);
}

function bubbleSort(arr) {
    steps = [];
    let a = [...arr];
    saveStep(a);

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                saveStep(a);
            }
        }
    }
}

function selectionSort(arr) {
    steps = [];
    let a = [...arr];
    saveStep(a);

    for (let i = 0; i < a.length; i++) {
        let min = i;
        for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        [a[i], a[min]] = [a[min], a[i]];
        saveStep(a);
    }
}

function insertionSort(arr) {
    steps = [];
    let a = [...arr];
    saveStep(a);

    for (let i = 1; i < a.length; i++) {
        let key = a[i];
        let j = i - 1;

        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
            saveStep(a);
        }

        a[j + 1] = key;
        saveStep(a);
    }
}

function startSort() {
    clearInterval(interval);

    let algo = document.getElementById("algo").value;
    stepIndex = 0;

    if (algo === "bubble") bubbleSort(array);
    if (algo === "selection") selectionSort(array);
    if (algo === "insertion") insertionSort(array);

    updateComplexity();

    let speed = document.getElementById("speed").value;

    interval = setInterval(() => {
        if (stepIndex >= steps.length) {
            clearInterval(interval);
            return;
        }
        renderArray(steps[stepIndex]);
        stepIndex++;
    }, speed);
}

function nextStep() {
    if (stepIndex < steps.length) {
        renderArray(steps[stepIndex]);
        stepIndex++;
    }
}

function prevStep() {
    if (stepIndex > 0) {
        stepIndex--;
        renderArray(steps[stepIndex]);
    }
}

function updateComplexity() {
    let algo = document.getElementById("algo").value;
    let complexity = "";
    let code = "";

    if (algo === "bubble") {
        complexity = "Time Complexity: Best O(n), Average O(n²), Worst O(n²)";
        code = `for(i=0;i<n;i++){
  for(j=0;j<n-i-1;j++){
    if(arr[j]>arr[j+1]){
      swap(arr[j],arr[j+1]);
    }
  }
}`;
    }

    if (algo === "selection") {
        complexity = "Time Complexity: Best O(n²), Average O(n²), Worst O(n²)";
        code = `for(i=0;i<n;i++){
  min=i;
  for(j=i+1;j<n;j++){
    if(arr[j]<arr[min]){
      min=j;
    }
  }
  swap(arr[i],arr[min]);
}`;
    }

    if (algo === "insertion") {
        complexity = "Time Complexity: Best O(n), Average O(n²), Worst O(n²)";
        code = `for(i=1;i<n;i++){
  key=arr[i];
  j=i-1;
  while(j>=0 && arr[j]>key){
    arr[j+1]=arr[j];
    j--;
  }
  arr[j+1]=key;
}`;
    }

    document.getElementById("complexity").innerText = complexity;
    document.getElementById("algoCode").innerText = code;
}

generateArray();
updateComplexity();