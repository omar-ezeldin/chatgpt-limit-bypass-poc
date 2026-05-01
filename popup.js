const replaceButton = document.getElementById("replace");
const status = document.getElementById("status");

const ORIGINAL_SELECTOR =
	'button#composer-submit-button[data-testid="send-button"]';
const REPLACEMENT_HTML =
	'<button aria-describedby="_r_dm_" interestfor="_r_dm_" id="composer-submit-button" aria-label="Send prompt" data-testid="send-button" class="composer-submit-btn composer-submit-button-color h-9 w-9" style="anchor-name: --anchor-_r_dm_;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" aria-hidden="true" class="icon"><use href="/cdn/assets/sprites-core-430d4e28.svg#01bab7" fill="currentColor"></use></svg></button>';

function setStatus(message) {
	status.textContent = message;
}

replaceButton.addEventListener("click", () => {
	chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		const [activeTab] = tabs;
		if (!activeTab?.id) {
			setStatus("No active tab found.");
			return;
		}

		chrome.scripting.executeScript(
			{
				target: { tabId: activeTab.id },
				func: (originalSelector, replacementHtml) => {
					const original = document.querySelector(originalSelector);
					if (!original) {
						return { replaced: false };
					}

					if (original.dataset.buttonSwapperProcessed === "true") {
						return { replaced: true };
					}

					const template = document.createElement("template");
					template.innerHTML = replacementHtml.trim();
					const replacement = template.content.firstElementChild;

					if (!replacement || !(replacement instanceof HTMLButtonElement)) {
						return { replaced: false };
					}

					replacement.dataset.buttonSwapperReplacement = "true";
					original.dataset.buttonSwapperProcessed = "true";
					original.style.display = "none";
					original.setAttribute("aria-hidden", "true");
					original.parentNode?.insertBefore(replacement, original);

					new MutationObserver(() => {
						if (original.style.display !== "none") {
							original.style.display = "none";
						}
					}).observe(original, {
						attributes: true,
						attributeFilter: ["style"],
					});

					return { replaced: true };
				},
				args: [ORIGINAL_SELECTOR, REPLACEMENT_HTML],
			},
			(results) => {
				if (chrome.runtime.lastError) {
					setStatus("Open a matching page first.");
					return;
				}

				const result = results?.[0]?.result;
				if (!result?.replaced) {
					setStatus("No matching button found.");
					return;
				}

				setStatus("Replaced.");
			},
		);
	});
});
