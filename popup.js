const toggleButton = document.getElementById("toggle");
const status = document.getElementById("status");
const badge = document.getElementById("badge");

function setStatus(message, isError = false) {
	status.textContent = message;
	status.classList.toggle("error", isError);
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
	setStatus(enabled ? "Bypass is enabled." : "Bypass is disabled.", false);
	updateBadge(enabled);
	toggleButton.disabled = false;
}

// Initialize
chrome.storage.local.get(["enabled"], (items) => {
	if (chrome.runtime.lastError) {
		setStatus("Failed to load state.", true);
		return;
	}
	const enabled = items?.enabled === true;
	updateUI(enabled);
});

// Toggle
toggleButton.addEventListener("click", () => {
	toggleButton.disabled = true;
	setStatus("Updating...", false);

	chrome.storage.local.get(["enabled"], (items) => {
		if (chrome.runtime.lastError) {
			setStatus("Couldn't read state. Try again.", true);
			toggleButton.disabled = false;
			return;
		}

		const currentlyEnabled = items?.enabled === true;
		const next = !currentlyEnabled;

		chrome.storage.local.set({ enabled: next }, () => {
			if (chrome.runtime.lastError) {
				setStatus("Couldn't save state. Try again.", true);
				toggleButton.disabled = false;
				return;
			}

			updateUI(next);

			chrome.tabs.query({}, (tabs) => {
				let successCount = 0;
				let failureCount = 0;

				for (const t of tabs) {
					if (t.id) {
						chrome.tabs.sendMessage(
							t.id,
							{ type: "extension-enabled", enabled: next },
							(response) => {
								if (chrome.runtime.lastError) {
									failureCount++;
								} else {
									successCount++;
								}
							},
						);
					}
				}

				if (failureCount > 0) {
					setStatus(
						`Enabled on ${successCount} tab(s), ${failureCount} failed.`,
						true,
					);
				}
			});
		});
	});
});
