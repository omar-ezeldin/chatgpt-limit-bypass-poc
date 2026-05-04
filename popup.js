const toggleButton = document.getElementById("toggle");
const status = document.getElementById("status");
const badge = document.getElementById("badge");

function setStatus(message) {
	status.textContent = message;
}

function updateBadge(enabled) {
	if (enabled) {
		badge.classList.remove("off");
		badge.classList.add("on");
		badge.innerHTML = `<span class="dot"></span><span>Active</span>`;
	} else {
		badge.classList.remove("on");
		badge.classList.add("off");
		badge.innerHTML = `<span class="dot"></span><span>Disabled</span>`;
	}
}

function updateUI(enabled) {
	toggleButton.textContent = enabled ? "Disable Bypass" : "Enable Bypass";
	setStatus(enabled ? "Bypass is enabled." : "Bypass is disabled.");
	updateBadge(enabled);
}

// Initialize
chrome.storage.local.get(["enabled"], (items) => {
	const enabled = items?.enabled === true;
	updateUI(enabled);
});

// Toggle
toggleButton.addEventListener("click", () => {
	chrome.storage.local.get(["enabled"], (items) => {
		const currentlyEnabled = items?.enabled === true;
		const next = !currentlyEnabled;

		chrome.storage.local.set({ enabled: next }, () => {
			updateUI(next);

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
