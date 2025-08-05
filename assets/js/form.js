// multi step functionality

function personalizedForm() {
  let formHolder = document.querySelector(".ms--multi--step--form--holder");
  let progressBars = document.querySelectorAll(".single--progress");
  let progressBarArray = Array.from(progressBars);

  let stepForms = document.querySelectorAll(".ms--single--multi--step");
  let confirmBtnArray = document.querySelectorAll(".ms--single--confirm--btn");

  console.log(stepForms.length);
  //   all index
  let currentIndex = 1;
  let currentFormIndex = 0;

  // increasing the progress bar
  function activeProgressBar() {
    // removing active class
    progressBarArray.forEach((item) => {
      item.classList.remove("active");
    });

    // adding active class
    progressBarArray.slice(0, currentIndex).forEach((item) => {
      item.classList.add("active");
    });
  }

  activeProgressBar();

  //   displaying the current form functionality
  function currentForm() {
    // adding hide class to all the forms
    stepForms.forEach((item) => {
      item.classList.add("d-none");
    });

    // showing the current form
    stepForms[currentFormIndex].classList.remove("d-none");
  }

  currentForm();

  //   step form forward functionality
  confirmBtnArray.forEach((singleButton) => {
    singleButton.addEventListener("click", (event) => {
      event.stopPropagation();
      // checking if this is the last step button
      let parent = singleButton.parentElement;

      if (parent.classList.contains("last--step--btn--wrapper")) {
        return (window.location = "personalization-form.html");
      }

      if (currentFormIndex < stepForms.length - 1) {
        // increasing the array index
        currentIndex++, currentFormIndex++;
        activeProgressBar();
        currentForm();
        console.log(event.target.innerText);
      }
    });
  });

  //  step form backward functionality
  document.querySelector(".back--btn").addEventListener("click", (e) => {
    if (currentIndex > 1 && currentFormIndex > 0) {
      e.preventDefault();
      currentIndex--;
      currentFormIndex--;
      activeProgressBar();
      currentForm();
    } else {
      console.log("no effect");
    }
  });

  //   select dropdown
  let selectButton = document.querySelector(
    ".ms--single--step--select .primary--select"
  );
  let selectHolder = document.querySelector(
    ".ms--single--step--select .select--item--holder"
  );
  selectButton.addEventListener("click", () => {
    selectHolder.classList.toggle("show--holder");
  });

  // closing select dropdown
  document.addEventListener("click", (event) => {
    if (
      !selectButton.contains(event.target) &&
      !selectHolder.contains(event.target)
    ) {
      selectHolder.classList.remove("show--holder");
    }
  });
}

personalizedForm();
