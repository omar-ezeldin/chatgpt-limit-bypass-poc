const ORIGINAL_SELECTOR =
	'button#composer-submit-button[data-testid="send-button"]';
const REPLACEMENT_HTML =
	'<button aria-describedby="_r_dm_" interestfor="_r_dm_" aria-label="Send prompt (replacement)" class="composer-submit-btn composer-submit-button-color h-9 w-9" style="anchor-name: --anchor-_r_dm_;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" aria-hidden="true" class="icon"><use href="/cdn/assets/sprites-core-430d4e28.svg#01bab7" fill="currentColor"></use></svg></button>';

function createReplacementButton() {
	const template = document.createElement("template");
	template.innerHTML = REPLACEMENT_HTML.trim();
	const btn = template.content.firstElementChild;
	if (!(btn instanceof HTMLButtonElement)) return null;
	btn.dataset.buttonSwapperReplacement = "true";
	// delegate clicks to the real button when possible
	btn.addEventListener("click", (e) => {
		const orig = document.querySelector(ORIGINAL_SELECTOR);
		if (orig) {
			orig.click();
		}
	});
	return btn;
}

function ensureReplaced(original) {
	if (!original || original.dataset?.buttonSwapperProcessed === "true") return;

	original.dataset.buttonSwapperProcessed = "true";
	original.style.display = "none";
	original.setAttribute("aria-hidden", "true");

	// Insert replacement if one isn't already present next to it
	const existingReplacement = original.parentElement?.querySelector(
		'[data-button-swapper-replacement="true"]',
	);
	if (!existingReplacement) {
		const replacement = createReplacementButton();
		if (replacement) {
			original.parentNode?.insertBefore(replacement, original);
		}
	}

	// keep the original hidden even if the page tries to show it again
	new MutationObserver(() => {
		if (original.style.display !== "none") original.style.display = "none";
	}).observe(original, { attributes: true, attributeFilter: ["style"] });
}

// Observe the document for newly added/changed nodes and (re)apply replacement
const globalObserver = new MutationObserver((mutations) => {
	for (const m of mutations) {
		if (m.type === "childList") {
			m.addedNodes.forEach((node) => {
				if (!(node instanceof Element)) return;
				if (node.matches && node.matches(ORIGINAL_SELECTOR)) {
					ensureReplaced(node);
				}
				node.querySelectorAll &&
					node.querySelectorAll(ORIGINAL_SELECTOR).forEach(ensureReplaced);
			});
		} else if (m.type === "attributes") {
			const target = m.target;
			if (target instanceof Element && target.matches(ORIGINAL_SELECTOR)) {
				ensureReplaced(target);
			}
		}
	}
});

if (document.body) {
	globalObserver.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ["style"],
	});

	// Replace any existing matching buttons on load
	document.querySelectorAll(ORIGINAL_SELECTOR).forEach(ensureReplaced);
}

// Ensure Enter key triggers the replacement (or the original) when focused in the composer
document.addEventListener(
	"keydown",
	(e) => {
		if (e.key !== "Enter" || e.shiftKey) return;
		// Find the visible replacement first
		const replacement = document.querySelector(
			'[data-button-swapper-replacement="true"]',
		);
		if (replacement instanceof HTMLButtonElement) {
			replacement.click();
			e.preventDefault();
			return;
		}
		const orig = document.querySelector(ORIGINAL_SELECTOR);
		if (orig instanceof HTMLButtonElement) {
			orig.click();
			e.preventDefault();
		}
	},
	true,
);
