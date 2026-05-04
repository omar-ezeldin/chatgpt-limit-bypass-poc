chrome.commands.onCommand.addListener((command) => {
	if (command === "toggle-bypass") {
		chrome.storage.local.get(["enabled"], (items) => {
			const currentlyEnabled = items?.enabled === true;
			const next = !currentlyEnabled;

			chrome.storage.local.set({ enabled: next }, () => {
				chrome.tabs.query({}, (tabs) => {
					for (const t of tabs) {
						if (t.id) {
							chrome.tabs.sendMessage(
								t.id,
								{ type: "extension-enabled", enabled: next },
								() => {},
							);
						}
					}
				});
			});
		});
	}
});
