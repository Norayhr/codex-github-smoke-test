const statusText = document.querySelector("#statusText");
const publishedAt = new Date().toLocaleString(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

statusText.textContent = `Generated locally at ${publishedAt}`;
