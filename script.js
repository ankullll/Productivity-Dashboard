function openFeature() {
  let allElems = document.querySelectorAll(".elem");
  let fullElemsPage = document.querySelectorAll(".fullElems");
  let fullElemsPageBack = document.querySelectorAll(".fullElems .back");
  allElems.forEach((elems) => {
    elems.addEventListener("click", () => {
      fullElemsPage[elems.id].style.display = "block";
    });
  });
  fullElemsPageBack.forEach((e) => {
    e.addEventListener("click", () => {
      fullElemsPage[e.id].style.display = "none";
    });
  });
}
openFeature();
function todoList() {
  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskInputDetails = document.querySelector(".addTask form textarea");
  let taskCheck = document.querySelector(".addTask form #check");

  // localStorage.clear()
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("task list is empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");
    let sum = "";

    currentTask.forEach((elem, idx) => {
      sum += `<div class="task">
                        <h5>${elem.task} <span class=${elem.imp}>Imp</span></h5>
                        <button id=${idx}>Mark as completed </button>
                    </div>`;
    });

    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    let markAsCompleteBtn = document.querySelectorAll(".task button");
    markAsCompleteBtn.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }

  renderTask();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskInputDetails.value,
      imp: taskCheck.checked,
    });

    renderTask();
    taskInput.value = "";
    taskInputDetails.value = "";
    taskCheck.checked = false;
  });
}
todoList();
