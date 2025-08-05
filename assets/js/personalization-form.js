// multi step functionality

function personalizedForm() {
  let formHolder = document.querySelector(".personal--form--content--wrapper");

  let formStartingText = document.querySelector(
    ".personal--form--starting--text"
  );

  let progressBars = document.querySelectorAll(
    ".personal--form--progress--wrapper .single--progress"
  );

  let progressbarArray = Array.from(progressBars);

  let stepForms = document.querySelectorAll(".single--personal--form--step");

  let continueButtons = document.querySelectorAll(".continue--btn");

  let radioInputs = document.querySelectorAll(
    ".question--input--wrapper .single--input input[type='radio'] "
  );

  let previousBtn = document.querySelector(
    ".personal--form--bottom--content .back--btn"
  );

  //indexs for form functionality
  let progressIndex = 1;
  let formIndex = 0;

  //showing the current step of the form
  function showStep() {
    stepForms.forEach((item) => {
      item.classList.add("d-none");
    });

    // active step
    stepForms[formIndex].classList.remove("d-none");
  }
  showStep();

  //showing progress bar
  function showProgressBar() {
    // removing active classes
    progressbarArray.forEach((item) => {
      item.classList.remove("active");
    });
    // then adding classes
    progressbarArray.slice(0, progressIndex).forEach((item) => {
      item.classList.add("active");
    });
  }
  showProgressBar();

  // handling click events

  function IncreaseStep() {
    formIndex++;
    progressIndex++;
    showStep();
    showProgressBar();
    // removing the starting text
    if (formIndex >= 1) {
      formStartingText.classList.add("d-none");
    } else {
      formStartingText.classList.remove("d-none");
    }
  }
  function DecreaseStep() {
    formIndex--;
    progressIndex--;
    showStep();
    showProgressBar();
    // removing the starting text
    if (formIndex >= 1) {
      formStartingText.classList.add("d-none");
    } else {
      formStartingText.classList.remove("d-none");
    }
  }

  //   continue buttons
  continueButtons.forEach((item) => {
    item.addEventListener("click", (event) => {
      if (
        formIndex < stepForms.length &&
        progressIndex < progressbarArray.length
      ) {
        IncreaseStep();
      }
    });
  });

  // radio buttons
  radioInputs.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      IncreaseStep();
    });
  });

  //   go previous step
  previousBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (formIndex >= 1 && progressIndex >= 1) {
      DecreaseStep();
    } else if (formIndex < 1) {
      window.location = "guest.html";
    }
  });
}

personalizedForm();
