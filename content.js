const ORIGINAL_SELECTOR =
	'button#composer-submit-button[data-testid="send-button"]';
const REPLACEMENT_HTML =
	'<button aria-describedby="_r_dm_" interestfor="_r_dm_" aria-label="Send prompt (replacement)" class="composer-submit-btn composer-submit-button-color h-9 w-9" style="anchor-name: --anchor-_r_dm_;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" aria-hidden="true" class="icon"><use href="/cdn/assets/sprites-core-430d4e28.svg#01bab7" fill="currentColor"></use></svg></button>';

let globalObserver = null;
const originalObservers = new WeakMap();

function createReplacementButton() {
	const template = document.createElement("template");
	template.innerHTML = REPLACEMENT_HTML.trim();
	const btn = template.content.firstElementChild;
	if (!(btn instanceof HTMLButtonElement)) return null;
	btn.dataset.buttonSwapperReplacement = "true";
	btn.addEventListener("click", () => {
		const orig = document.querySelector(ORIGINAL_SELECTOR);
		if (orig) orig.click();
	});
	return btn;
}

function ensureReplaced(original) {
	if (!original || original.dataset?.buttonSwapperProcessed === "true") return;

	original.dataset.buttonSwapperProcessed = "true";
	original.style.display = "none";
	original.setAttribute("aria-hidden", "true");

	const existingReplacement = original.parentElement?.querySelector(
		'[data-button-swapper-replacement="true"]',
	);
	if (!existingReplacement) {
		const replacement = createReplacementButton();
		if (replacement) original.parentNode?.insertBefore(replacement, original);
	}

	const obs = new MutationObserver(() => {
		if (original.style.display !== "none") original.style.display = "none";
	});
	obs.observe(original, { attributes: true, attributeFilter: ["style"] });
	originalObservers.set(original, obs);
}

function start() {
	if (globalObserver) return;
	globalObserver = new MutationObserver((mutations) => {
		for (const m of mutations) {
			if (m.type === "childList") {
				m.addedNodes.forEach((node) => {
					if (!(node instanceof Element)) return;
					if (node.matches && node.matches(ORIGINAL_SELECTOR))
						ensureReplaced(node);
					node.querySelectorAll &&
						node.querySelectorAll(ORIGINAL_SELECTOR).forEach(ensureReplaced);
				});
			} else if (m.type === "attributes") {
				const target = m.target;
				if (target instanceof Element && target.matches(ORIGINAL_SELECTOR))
					ensureReplaced(target);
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
	}

	document.querySelectorAll(ORIGINAL_SELECTOR).forEach(ensureReplaced);
}

function stop() {
	if (globalObserver) {
		globalObserver.disconnect();
		globalObserver = null;
	}

	// Remove replacements and restore originals
	document
		.querySelectorAll('[data-button-swapper-replacement="true"]')
		.forEach((r) => r.remove());
	document
		.querySelectorAll('[data-button-swapper-processed="true"]')
		.forEach((orig) => {
			try {
				orig.style.display = "";
				orig.removeAttribute("aria-hidden");
				delete orig.dataset.buttonSwapperProcessed;
				const obs = originalObservers.get(orig);
				if (obs) obs.disconnect();
			} catch (e) {
				/* ignore */
			}
		});
}

function applyEnabledState(enabled) {
	if (enabled) start();
	else stop();
}

// Initialize: read persisted enabled flag and listen for changes
if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
	chrome.storage.local.get(["enabled"], (items) => {
		const enabled = items?.enabled === true;
		applyEnabledState(enabled);
	});

	chrome.storage.onChanged.addListener((changes, area) => {
		if (area !== "local") return;
		if (changes.enabled) applyEnabledState(changes.enabled.newValue === true);
	});
} else {
	// Fallback: if storage isn't available, enable by default
	applyEnabledState(true);
}

// Ensure Enter key triggers the replacement (or the original) when focused in the composer
document.addEventListener(
	"keydown",
	(e) => {
		if (e.key !== "Enter" || e.shiftKey) return;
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
