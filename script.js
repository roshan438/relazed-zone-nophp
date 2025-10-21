var navigationState = 0;

function navigationOpenClose(option) {
  if (option == "open") {
    navigationState = 1;
    document.getElementById("aside").style.height = "100vh";
    document.getElementById("aside").style.transition = "200ms";
    document.getElementById("open_btn").style.display = "none";
    document.getElementById("close_btn").style.display = "block";
  } else if (option == "close") {
    navigationState = 0;
    document.getElementById("aside").style.height = "64px";
    document.getElementById("open_btn").style.display = "block";
    document.getElementById("close_btn").style.display = "none";
  }
}

function increaseImageSize(link) {
  if (link !== "close") {
    document.getElementById("big_img").style.display = "block";
    document.getElementById("img_link").src = link;
  } else {
    document.getElementById("big_img").style.display = "none";
  }
}

function handleViewportChange() {
  const width = window.innerWidth;

  if (width > 768) {
    document.getElementById("close_btn").style.display = "none";
    document.getElementById("open_btn").style.display = "none";
  } else {
    if (navigationState == 0) {
      document.getElementById("open_btn").style.display = "block";
    } else {
      document.getElementById("close_btn").style.display = "block";
    }
  }
}

handleViewportChange();

window.addEventListener("resize", handleViewportChange);
