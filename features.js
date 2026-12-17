document.addEventListener("DOMContentLoaded", function () {
  const savedVideosKey = "faketube-saved-videos";
  const themeKey = "faketube-dark-theme";
  const navigation = document.querySelector(".navigation-icons");

  if (localStorage.getItem(themeKey) === "true") {
    document.body.classList.add("dark-theme");
  }

  if (navigation) {
    const themeButton = document.createElement("button");
    const darkThemeEnabled = document.body.classList.contains("dark-theme");
    themeButton.type = "button";
    themeButton.className = "theme-toggle";
    themeButton.setAttribute("aria-label", darkThemeEnabled ? "Switch to light theme" : "Switch to dark theme");
    themeButton.setAttribute("aria-pressed", String(darkThemeEnabled));
    themeButton.innerHTML = '<i class="material-icons" aria-hidden="true">' + (darkThemeEnabled ? "light_mode" : "dark_mode") + '</i>';
    navigation.prepend(themeButton);

    themeButton.addEventListener("click", function () {
      const darkThemeEnabled = document.body.classList.toggle("dark-theme");
      localStorage.setItem(themeKey, String(darkThemeEnabled));
      themeButton.setAttribute("aria-label", darkThemeEnabled ? "Switch to light theme" : "Switch to dark theme");
      themeButton.setAttribute("aria-pressed", String(darkThemeEnabled));
      themeButton.querySelector(".material-icons").textContent = darkThemeEnabled ? "light_mode" : "dark_mode";
    });
  }

  function getSavedVideos() {
    const savedVideos = JSON.parse(localStorage.getItem(savedVideosKey) || "[]");
    if (!Array.isArray(savedVideos)) {
      throw new TypeError("Saved videos data must be a list.");
    }
    return savedVideos;
  }

  function saveVideos(videos) {
    localStorage.setItem(savedVideosKey, JSON.stringify(videos));
  }

  document.querySelectorAll(".video").forEach(function (card) {
    const title = card.querySelector(".video-details p");
    const image = card.querySelector(".thumbnail img");
    const channel = card.querySelector(".posted-by > span");
    const views = card.querySelector(".views-date span");
    const saveButton = document.createElement("button");
    const video = {
      title: title.textContent,
      image: image.src,
      channel: channel.textContent,
      views: views.textContent
    };

    saveButton.type = "button";
    saveButton.className = "save-video";
    saveButton.innerHTML = '<i class="material-icons" aria-hidden="true">bookmark_add</i><span>Save for later</span>';
    saveButton.setAttribute("aria-label", "Save " + video.title + " for later");
    card.appendChild(saveButton);

    function updateSaveButton(isSaved) {
      saveButton.querySelector(".material-icons").textContent = isSaved ? "bookmark" : "bookmark_add";
      saveButton.querySelector("span").textContent = isSaved ? "Saved" : "Save for later";
      saveButton.setAttribute("aria-pressed", String(isSaved));
      saveButton.setAttribute("aria-label", isSaved ? "Remove " + video.title + " from Watch Later" : "Save " + video.title + " for later");
    }

    updateSaveButton(getSavedVideos().some(function (savedVideo) {
      return savedVideo.title === video.title;
    }));

    saveButton.addEventListener("click", function () {
      const savedVideos = getSavedVideos();
      const existingIndex = savedVideos.findIndex(function (savedVideo) {
        return savedVideo.title === video.title;
      });

      if (existingIndex === -1) {
        savedVideos.push(video);
        updateSaveButton(true);
      } else {
        savedVideos.splice(existingIndex, 1);
        updateSaveButton(false);
      }

      saveVideos(savedVideos);
    });
  });

  const savedVideoList = document.querySelector("#saved-videos");
  if (savedVideoList) {
    const emptyLibrary = document.querySelector("#empty-library");

    function renderSavedVideos() {
      const savedVideos = getSavedVideos();
      savedVideoList.replaceChildren();
      emptyLibrary.hidden = savedVideos.length > 0;

      savedVideos.forEach(function (video) {
        const card = document.createElement("article");
        card.className = "saved-video-card";

        const image = document.createElement("img");
        image.src = video.image;
        image.alt = video.title + " thumbnail";

        const info = document.createElement("div");
        info.className = "saved-video-info";

        const link = document.createElement("a");
        const query = new URLSearchParams({
          image: video.image,
          title: video.title,
          channel: video.channel,
          views: video.views
        });
        
        link.href = "watch.html?" + query.toString();
        link.textContent = video.title;

        const channel = document.createElement("p");
        channel.textContent = video.channel + " · " + video.views;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove from Watch Later";
        removeButton.addEventListener("click", function () {
          saveVideos(getSavedVideos().filter(function (savedVideo) {
            return savedVideo.title !== video.title;
          }));
          renderSavedVideos();
        });

        info.append(link, channel, removeButton);
        card.append(image, info);
        savedVideoList.appendChild(card);
      });
    }

    renderSavedVideos();
  }
});
