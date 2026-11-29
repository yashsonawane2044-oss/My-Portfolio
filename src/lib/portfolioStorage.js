const API_URL = "http://127.0.0.1:5000/api";

export const PORTFOLIO_SECTIONS = [
  "portfolioProfile",
  "portfolioAbout",
  "portfolioAboutEducation",
  "portfolioCertifications",
  "portfolioSkills",
  "portfolioProjects",
  "portfolioExperience",
  "portfolioContact"
];

if (!window.__sqliteStorageSync) {
  const originalSetItem = Storage.prototype.setItem;

  Storage.prototype.setItem = function (key, value) {
    originalSetItem.call(this, key, value);

    if (this === window.localStorage && PORTFOLIO_SECTIONS.includes(key)) {
      try {
        const content = JSON.parse(value);

        fetch(`${API_URL}/portfolio/${key}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content })
        }).then(response => {
          if (!response.ok) {
            console.error(`SQLite save failed for ${key}`);
          }
        }).catch(error => {
          console.error(`SQLite connection error for ${key}:`, error);
        });
      } catch (error) {
        console.error(`Invalid portfolio data for ${key}:`, error);
      }
    }
  };

  window.__sqliteStorageSync = true;
}
