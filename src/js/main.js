document.addEventListener("DOMContentLoaded", function () {
  const exercice1 = document.querySelector("#exercice-1");
  const exercice2 = document.querySelector("#exercice-2");
  const exercice3 = document.querySelector("#exercice-3");

  if (exercice1) {
    document.querySelector(".broccoli").remove();
    document.querySelector("#green-veggie").remove();
    document.querySelector("article.broccoli").remove();
    document.querySelector(".broccoli.steamed").remove();
    document.querySelector("#last-broccoli").remove();
  }

  if (exercice2) {
    document.querySelector("#pizza-to-cook").classList.add("cooked");
    document.querySelector(".pizza.hot").classList.remove("burned");
    document.querySelector("#pizza-special").classList.toggle("highlighted");
    document.querySelector(".pizza.basic").classList.add("premium", "deluxe");
    document.querySelector("#leftover-pizza").classList.remove("cold");
    document.querySelector("#leftover-pizza").classList.add("hot");
  }

  if (exercice3) {
    const first = document.querySelector("#exercice-3-1");
    const second = document.querySelector("#exercice-3-2");
    const secondButton = document.querySelector("#exercice-3-2 button");
    const third = document.querySelector("#exercice-3-3");
    const fourth = document.querySelector("#exercice-3-4");
    const fifth = document.querySelector("#exercice-3-5");
    const sixth = document.querySelector("#exercice-3-6");
    const seventh = document.querySelector("#exercice-3-7");
    const eighth = document.querySelector("#exercice-3-8");
    const ninth = document.querySelector("#exercice-3-9");
    const ninthInput = document.querySelector("#exercice-3-9 input");
    const tenth = document.querySelector("#exercice-3-10");
    const tenthInput = document.querySelector("#exercice-3-10 input");
    const eleventh = document.querySelector("#exercice-3-11");
    const eleventhInput = document.querySelector("#exercice-3-11 input");
    const twelfth = document.querySelector("#exercice-3-12");
    const twelfthInput = document.querySelector("#exercice-3-12 input");

    first.addEventListener("click", function () {
      first.classList.add("highlight");
    });
    secondButton.addEventListener("click", function () {
      second.classList.toggle("highlight");
    });
    third.addEventListener("mouseenter", function () {
      third.classList.add("highlight");
    });
    fourth.addEventListener("mousemove", function () {
      fourth.classList.add("highlight");
    });
    document.addEventListener("scroll", function () {
      fifth.classList.add("highlight");
    });
    document.addEventListener("keydown", function () {
      sixth.classList.add("highlight");
    });
    window.addEventListener("resize", function () {
      seventh.classList.add("highlight");
    });
    //optionel
    document.addEventListener("keydown", function (event) {
      if (event.key === "f") {
        eighth.classList.add("highlight");
      }
    });
    ninthInput.addEventListener("focus", function () {
      ninth.classList.add("highlight");
    });
    ninthInput.addEventListener("blur", function () {
      ninth.classList.remove("highlight");
    });
    tenthInput.addEventListener("focus", function () {
      tenth.classList.add("highlight");
    });

    eleventhInput.addEventListener("focus", function () {
      eleventh.classList.add("highlight");
    });

    twelfthInput.addEventListener("input", () => {
      if (twelfthInput.value === "#ff0000") {
        twelfth.classList.add("highlight");
      } else {
      }
    });
  }
});
