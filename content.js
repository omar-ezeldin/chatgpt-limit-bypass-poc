const ORIGINAL_SELECTOR =
	'button#composer-submit-button[data-testid="send-button"]';

document.addEventListener("DOMContentLoaded", () => {
	const observer = new MutationObserver((mutations) => {
		mutations.forEach((mutation) => {
			if (mutation.target.dataset?.buttonSwapperProcessed === "true") {
				if (mutation.target.style.display !== "none") {
					mutation.target.style.display = "none";
				}
			}
		});
	});

	const processed = document.querySelector(
		'[data-button-swapper-processed="true"]',
	);
	if (processed) {
		observer.observe(processed, {
			attributes: true,
			attributeFilter: ["style"],
		});
	}
});
