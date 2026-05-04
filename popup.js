const toggleButton = document.getElementById("toggle");
const status = document.getElementById("status");

function setStatus(message) {
	status.textContent = message;
}

function updateUI(enabled) {
	toggleButton.textContent = enabled ? "Disable Bypass" : "Enable Bypass";
	setStatus(enabled ? "Bypass is enabled." : "Bypass is disabled.");
}

// Initialize popup by reading persisted state
chrome.storage.local.get(["enabled"], (items) => {
	const enabled = items?.enabled === true;
	updateUI(enabled);
});

toggleButton.addEventListener("click", () => {
	chrome.storage.local.get(["enabled"], (items) => {
		const currentlyEnabled = items?.enabled === true;
		const next = !currentlyEnabled;
		chrome.storage.local.set({ enabled: next }, () => {
			updateUI(next);
			// inform active tab(s) immediately via runtime message (optional)
			chrome.tabs.query({}, (tabs) => {
				for (const t of tabs) {
					if (t.id)
						chrome.tabs.sendMessage(
							t.id,
							{ type: "extension-enabled", enabled: next },
							() => {},
						);
				}
			});
		});
	});
});
