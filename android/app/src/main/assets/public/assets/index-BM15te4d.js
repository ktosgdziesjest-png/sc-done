const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-CGuO5XdW.js","assets/vendor-BfugKVD8.css"])))=>i.map(i=>d[i]);
import { A as BluetoothOff, C as LoaderCircle, D as ChevronDown, E as ChevronLeft, M as ArrowBigUp, N as require_client, O as Check, P as require_react, S as Lock, T as ChevronRight, _ as RotateCcw, a as X, b as Pause, c as Users, d as Trophy, f as Star, g as Settings, h as Skull, i as require_jsx_runtime, j as BluetoothConnected, k as Bluetooth, l as User, m as Smartphone, n as Capacitor, o as VolumeX, p as Sparkles, r as registerPlugin, s as Volume2, u as Unplug, v as RefreshCw, w as Gamepad2, x as Music, y as Play } from "./vendor-CGuO5XdW.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts).catch(() => {});
	}
})();
// \0vite/preload-helper.js
var import_client = require_client();
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./vendor-CGuO5XdW.js").then((n) => n.t);
				return { Workbox };
			}, __vite__mapDeps([0,1])).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			wb.addEventListener("activated", (event) => {
				if (event.isUpdate || event.isExternal) {
					if (onNeedReload) onNeedReload();
					else window.location.reload();
				}
			});
			wb.addEventListener("installed", (event) => {
				if (!event.isUpdate) onOfflineReady?.();
			});
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/game/i18n.ts
var import_react = require_react();
var STORAGE_LANG_KEY = "super_capibara_lang_v1";
function loadLanguage() {
	if (typeof window === "undefined") return "pl";
	try {
		const raw = window.localStorage.getItem(STORAGE_LANG_KEY);
		if (raw === "en" || raw === "pl") return raw;
	} catch {}
	return "pl";
}
function saveLanguage(lang) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_LANG_KEY, lang);
	} catch {}
}
var UI_TEXT = {
	pl: {
		languageSwitchAria: "Wybór języka",
		switchToPolish: "Polski",
		switchToEnglish: "English (Angielski)",
		title: {
			best: "Najlepszy",
			bestAria: "Najlepszy wynik",
			gameMode: "Tryb gry",
			play: "Graj!",
			prevSkin: "Poprzednia skórka",
			nextSkin: "Następna skórka",
			prevSkinP1: "Poprzednia skórka 1G",
			nextSkinP1: "Następna skórka 1G",
			prevSkinP2: "Poprzednia skórka 2G",
			nextSkinP2: "Następna skórka 2G",
			unlockLevel: (label) => `Odblokuj: poziom ${label}`
		},
		playerTag: (id) => `${id}G`,
		worldMap: {
			worldTitle: (id, name) => `Świat ${id}: ${name}`,
			levelsProgress: (unlocked, total) => `${unlocked}/${total} poziomów`,
			prevWorld: "Poprzedni świat",
			nextWorld: "Następny świat",
			nextWorldLocked: "Następny świat zablokowany",
			nextWorldLockedHint: "Przejdź wszystkie poziomy tego świata, aby odblokować kolejny",
			levelAria: (code, name) => `Poziom ${code}: ${name}`,
			levelLockedAria: (code) => `Poziom ${code} zablokowany`,
			mapAlt: (name) => `Mapa świata ${name}`
		},
		hud: {
			level: "Poziom",
			score: "Wynik",
			inBubble: "W bańce!",
			ready: "Gotowy",
			carryTurnip: (k) => `Niesiesz rzepę [${k}]`,
			hatTooltip: (hatName, left) => `${hatName} (zostało poziomów: ${left})`,
			showTouch: "Pokaż przyciski dotykowe",
			hideTouch: "Ukryj przyciski dotykowe",
			musicOn: "Wyłącz muzykę",
			musicOff: "Włącz muzykę",
			mute: "Wycisz dźwięk",
			unmute: "Włącz dźwięk",
			restartLevel: "Restart poziomu",
			pause: "Pauza",
			bossFallback: "Boss"
		},
		mobile: {
			left: "W lewo",
			down: "W dół",
			right: "W prawo",
			action: "xD - akcja i strzał ananasem",
			jump: "Skok"
		},
		status: {
			pause: "Pauza",
			victory: "Poziom ukończony!",
			defeat: "Koniec przygody",
			score: "Wynik",
			time: "Czas",
			progress: "Postęp",
			record: "Rekord",
			newSkinUnlocked: "Nowa skórka odblokowana!",
			equipped: "Założona!",
			equip: "Ubierz!",
			cheatActive: "Tryb kodu aktywny — wyniki nie są zapisywane",
			namePlaceholder: "Twoje imię na tablicę...",
			nameAria: "Twoje imię do tablicy wyników",
			defaultName: "Kapibara",
			save: "Zapisz",
			scoreSaved: "Wynik zapisany na tablicy wyników!",
			resume: "Wznów grę",
			musicStatusOn: "Muzyka: Włączona",
			musicStatusOff: "Muzyka: Wyłączona",
			codePlaceholder: "Wpisz kod...",
			codeAria: "Kod odblokowujący",
			codeOk: "Odblokowano wszystkie awatary i poziomy!",
			codeError: "Nieprawidłowy kod",
			nextLevel: "Następny poziom",
			tryAgain: "Spróbuj ponownie",
			scores: "Wyniki",
			restart: "Restart",
			menu: "Menu"
		},
		highScores: {
			title: "Tablica wyników",
			subtitle: "Najlepsze 10 przygód kapibar",
			closeAria: "Zamknij tablicę wyników",
			empty: "Brak zapisanych wyników. Zagraj i ustanów pierwszy rekord!",
			solo: "1G",
			coop: "2G Co-op",
			back: "Wróć"
		},
		pwa: {
			install: "Zainstaluj",
			iosBtn: "Na iPhone",
			androidBtn: "Android",
			dialogAria: "Instalacja gry na telefonie",
			iosTitle: "Zainstaluj na iPhone / iPad",
			androidTitle: "Zainstaluj na Androidzie",
			close: "Zamknij",
			iosStep1Before: "Stuknij przycisk ",
			iosStep1Strong: "Udostępnij",
			iosStep1After: " w pasku Safari.",
			iosStep2Before: "Wybierz opcję ",
			iosStep2Strong: "Do ekranu początkowego",
			iosStep2After: ".",
			iosStep3Before: "Uruchom grę ikonką ",
			iosStep3Strong: "Capibara",
			iosStep3After: " na pełnym ekranie!",
			androidStep1Before: "Otwórz menu przeglądarki Chrome (",
			androidStep1After: " w prawym górnym rogu).",
			androidStep2Before: "Wybierz ",
			androidStep2Strong1: "Zainstaluj aplikację",
			androidStep2Mid: " lub ",
			androidStep2Strong2: "Dodaj do ekranu głównego",
			androidStep2After: ".",
			androidStep3Mobile: "Obróć telefon poziomo — gra uruchomi się na pełnym ekranie i działa też offline!",
			androidStep3Desktop: "Po instalacji na Androidzie gra działa na pełnym ekranie z przyciskami dotykowymi i offline!",
			understood: "Rozumiem"
		},
		engine: {
			defeatBossToOpen: (bossName) => `Pokonaj ${bossName}, aby otworzyć bramę!`,
			zyzioWaiting: "Zyzio czeka — zbierz ptaka!",
			bricksCount: (broken) => `Cegły: ${broken}/3`,
			hatDropped: (hatName) => `Wypadła czapka: ${hatName}!`,
			hatExpired: "Czapka zniknęła po 3 poziomach!",
			cheatActivated: "Kod aktywny! Odblokowano wszystko (bez zapisu wyników).",
			saved: "Uratowany!",
			turnip: "Rzepa!",
			coins5: "+5 Monet",
			heart1: "+1 Serce",
			zyzioFlies: "Zyzio leci!",
			hatPicked: (hatName) => `${hatName}! (3 poz.)`,
			shieldBroke: "Tarcza pękła!",
			bubbleHelp: "Bańka! Dotknij mnie!"
		},
		bt: {
			title: "Bluetooth 2G",
			hostBtn: "Hostuj (1G)",
			joinBtn: "Dołącz (2G)",
			webJoinBtn: "Połącz (Web BT)",
			refreshBtn: "Odśwież",
			settingsBtn: "Ustawienia BT",
			disconnectBtn: "Rozłącz",
			waitingHost: "Czekam na drugiego gracza…",
			connecting: "Łączenie przez Bluetooth…",
			connectedHost: (peer) => `Połączono z: ${peer} (jesteś 1G)`,
			connectedGuest: (peer) => `Połączono z: ${peer} (jesteś 2G)`,
			guestWaitStart: "Czekam, aż Host uruchomi grę…",
			connectToPlay: "Połącz przez Bluetooth",
			pairedDevices: "Sparowane urządzenia",
			noPairedDevices: "Brak sparowanych urządzeń. Sparuj telefony w ustawieniach Androida.",
			browserNotice: "Tworzenie hosta Bluetooth wymaga zainstalowanej aplikacji na Androidzie. W przeglądarce możesz dołączyć przez Web Bluetooth (jeśli jest obsługiwany).",
			unsupportedNotice: "Ta przeglądarka nie obsługuje Bluetooth. Aby grać we dwoje przez Bluetooth, zainstaluj aplikację na obu telefonach z Androidem i sparuj je.",
			peerDisconnected: "Rozłączono połączenie Bluetooth.",
			errHostAndroid: "Hostowanie gry Bluetooth wymaga aplikacji Android.",
			errPermission: "Brak uprawnień do Bluetooth. Zezwól w ustawieniach.",
			errDisabled: "Bluetooth jest wyłączony. Włącz go na telefonie.",
			errUnsupported: "To urządzenie lub przeglądarka nie obsługuje Bluetooth.",
			errConnectFailed: "Nie udało się połączyć. Sprawdź, czy host czeka i telefony są sparowane.",
			errHostFailed: "Nie udało się uruchomić hosta Bluetooth.",
			hostTag: "Host 1G",
			guestTag: "Gość 2G",
			guestControlsNote: "Host steruje poziomem i pauzą."
		}
	},
	en: {
		languageSwitchAria: "Language selector",
		switchToPolish: "Polski (Polish)",
		switchToEnglish: "English",
		title: {
			best: "Best",
			bestAria: "Best score",
			gameMode: "Game mode",
			play: "Play!",
			prevSkin: "Previous skin",
			nextSkin: "Next skin",
			prevSkinP1: "Previous 1P skin",
			nextSkinP1: "Next 1P skin",
			prevSkinP2: "Previous 2P skin",
			nextSkinP2: "Next 2P skin",
			unlockLevel: (label) => `Unlock: stage ${label}`
		},
		playerTag: (id) => `${id}P`,
		worldMap: {
			worldTitle: (id, name) => `World ${id}: ${name}`,
			levelsProgress: (unlocked, total) => `${unlocked}/${total} levels`,
			prevWorld: "Previous world",
			nextWorld: "Next world",
			nextWorldLocked: "Next world locked",
			nextWorldLockedHint: "Complete all levels in this world to unlock the next one",
			levelAria: (code, name) => `Level ${code}: ${name}`,
			levelLockedAria: (code) => `Level ${code} locked`,
			mapAlt: (name) => `World map: ${name}`
		},
		hud: {
			level: "Level",
			score: "Score",
			inBubble: "Bubbled!",
			ready: "Ready",
			carryTurnip: (k) => `Holding turnip [${k}]`,
			hatTooltip: (hatName, left) => `${hatName} (levels left: ${left})`,
			showTouch: "Show touch controls",
			hideTouch: "Hide touch controls",
			musicOn: "Disable music",
			musicOff: "Enable music",
			mute: "Mute sound",
			unmute: "Unmute sound",
			restartLevel: "Restart level",
			pause: "Pause",
			bossFallback: "Boss"
		},
		mobile: {
			left: "Left",
			down: "Down",
			right: "Right",
			action: "xD - action & pineapple shot",
			jump: "Jump"
		},
		status: {
			pause: "Pause",
			victory: "Level Complete!",
			defeat: "Adventure Over",
			score: "Score",
			time: "Time",
			progress: "Progress",
			record: "Best",
			newSkinUnlocked: "New skin unlocked!",
			equipped: "Equipped!",
			equip: "Equip!",
			cheatActive: "Cheat code active — scores are not saved",
			namePlaceholder: "Your name for the board...",
			nameAria: "Your name for the leaderboard",
			defaultName: "Capybara",
			save: "Save",
			scoreSaved: "Score saved to the leaderboard!",
			resume: "Resume",
			musicStatusOn: "Music: On",
			musicStatusOff: "Music: Off",
			codePlaceholder: "Enter code...",
			codeAria: "Unlock code",
			codeOk: "All avatars and levels unlocked!",
			codeError: "Invalid code",
			nextLevel: "Next level",
			tryAgain: "Try again",
			scores: "Scores",
			restart: "Restart",
			menu: "Menu"
		},
		highScores: {
			title: "Leaderboard",
			subtitle: "Top 10 capybara adventures",
			closeAria: "Close leaderboard",
			empty: "No saved scores yet. Play and set the first record!",
			solo: "1P",
			coop: "2P Co-op",
			back: "Back"
		},
		pwa: {
			install: "Install",
			iosBtn: "iPhone",
			androidBtn: "Android",
			dialogAria: "Install the game on your phone",
			iosTitle: "Install on iPhone / iPad",
			androidTitle: "Install on Android",
			close: "Close",
			iosStep1Before: "Tap the ",
			iosStep1Strong: "Share",
			iosStep1After: " button in Safari.",
			iosStep2Before: "Choose ",
			iosStep2Strong: "Add to Home Screen",
			iosStep2After: ".",
			iosStep3Before: "Launch the game using the ",
			iosStep3Strong: "Capibara",
			iosStep3After: " icon in fullscreen!",
			androidStep1Before: "Open the Chrome menu (",
			androidStep1After: " in the top-right corner).",
			androidStep2Before: "Tap ",
			androidStep2Strong1: "Install app",
			androidStep2Mid: " or ",
			androidStep2Strong2: "Add to Home screen",
			androidStep2After: ".",
			androidStep3Mobile: "Rotate your phone horizontally — the game launches fullscreen and works offline too!",
			androidStep3Desktop: "Once installed on Android, the game runs fullscreen with touch controls and offline!",
			understood: "Got it"
		},
		engine: {
			defeatBossToOpen: (bossName) => `Defeat ${bossName} to open the gate!`,
			zyzioWaiting: "Zyzio is waiting — grab the bird!",
			bricksCount: (broken) => `Bricks: ${broken}/3`,
			hatDropped: (hatName) => `Hat dropped: ${hatName}!`,
			hatExpired: "Your hat vanished after 3 levels!",
			cheatActivated: "Code active! Everything unlocked (scores disabled).",
			saved: "Saved!",
			turnip: "Turnip!",
			coins5: "+5 Coins",
			heart1: "+1 Heart",
			zyzioFlies: "Zyzio away!",
			hatPicked: (hatName) => `${hatName}! (3 lvls)`,
			shieldBroke: "Shield broke!",
			bubbleHelp: "Bubbled! Touch me!"
		},
		bt: {
			title: "Bluetooth 2P",
			hostBtn: "Host (1P)",
			joinBtn: "Join (2P)",
			webJoinBtn: "Connect (Web BT)",
			refreshBtn: "Refresh",
			settingsBtn: "BT Settings",
			disconnectBtn: "Disconnect",
			waitingHost: "Waiting for player 2…",
			connecting: "Connecting via Bluetooth…",
			connectedHost: (peer) => `Connected to: ${peer} (you are 1P)`,
			connectedGuest: (peer) => `Connected to: ${peer} (you are 2P)`,
			guestWaitStart: "Waiting for Host to start…",
			connectToPlay: "Connect via Bluetooth",
			pairedDevices: "Paired devices",
			noPairedDevices: "No paired devices. Pair both phones in Android Bluetooth settings.",
			browserNotice: "Hosting a Bluetooth game requires the installed Android app. In a browser you can only join via Web Bluetooth (when supported).",
			unsupportedNotice: "This browser does not support Bluetooth. To play 2P over Bluetooth, install the app on two Android phones and pair them.",
			peerDisconnected: "Bluetooth peer disconnected.",
			errHostAndroid: "Hosting a Bluetooth game requires the Android app.",
			errPermission: "Bluetooth permission denied. Allow it in settings.",
			errDisabled: "Bluetooth is turned off. Please enable it.",
			errUnsupported: "This device or browser does not support Bluetooth.",
			errConnectFailed: "Could not connect. Ensure host is waiting and phones are paired.",
			errHostFailed: "Failed to start Bluetooth host.",
			hostTag: "Host 1P",
			guestTag: "Guest 2P",
			guestControlsNote: "Host controls the level and pause."
		}
	}
};
var THEME_LABELS = {
	pl: {
		meadow: "Łąka",
		forest: "Las",
		desert: "Pustynia",
		volcano: "Wulkan",
		sky: "Chmury",
		fortress: "Twierdza",
		night: "Noc",
		ice: "Lodowiec",
		ocean: "Głębia",
		factory: "Fabryka",
		crystal: "Kryształy",
		space: "Kosmos"
	},
	en: {
		meadow: "Meadow",
		forest: "Forest",
		desert: "Desert",
		volcano: "Volcano",
		sky: "Clouds",
		fortress: "Fortress",
		night: "Night",
		ice: "Glacier",
		ocean: "Ocean",
		factory: "Factory",
		crystal: "Crystals",
		space: "Space"
	}
};
var WORLD_NAMES_EN = {
	1: "Sunny Meadow",
	2: "Golden Dunes",
	3: "Volcanic Ember",
	4: "Sky Citadel",
	5: "Shadow Night",
	6: "Frozen Realm",
	7: "Coral Depths",
	8: "Gearwork Factory",
	9: "Crystal Caverns",
	10: "Space Station"
};
var LEVEL_NAMES_EN = {
	"Słoneczna Łąka": "Sunny Meadow",
	"Cytrusowa Pustynia": "Citrus Desert",
	"Wulkaniczne Termy": "Volcanic Springs",
	"Zamek Ananasowego Króla": "Pineapple King's Castle",
	"Błękitne Chmury": "Azure Clouds",
	"Bambusowy Las": "Bamboo Forest",
	"Kaktusowy Kanion": "Cactus Canyon",
	"Gorące Źródła": "Hot Springs",
	"Podniebna Cytadela": "Sky Citadel",
	"Tron Cytrusowego Króla": "Citrus King's Throne",
	"Zielony Zagajnik": "Green Grove",
	"Poranna Polana": "Morning Glade",
	"Oaza Cieni": "Oasis of Shadows",
	"Wydmy Skorpiona": "Scorpion Dunes",
	"Grobowiec Faraona": "Pharaoh's Tomb",
	"Most nad Magmą": "Bridge over Magma",
	"Krater Dyni": "Pumpkin Crater",
	"Twierdza Popiołów": "Fortress of Ash",
	"Burzowe Tarasy": "Storm Terraces",
	"Wieża Nietoperzy": "Bat Tower",
	"Nocna Polana": "Moonlit Glade",
	"Las Cieni": "Forest of Shadows",
	"Stary Cmentarz": "Old Graveyard",
	"Krucza Wieża": "Raven Tower",
	"Zamek Północy": "Midnight Castle",
	"Śnieżna Dolina": "Snowy Valley",
	"Zamarznięta Rzeka": "Frozen River",
	"Szronowe Mosty": "Frost Bridges",
	"Jaskinia Sopli": "Icicle Cavern",
	"Lodowy Pałac": "Ice Palace",
	"Słoneczna Rafa": "Sunlit Reef",
	"Las Wodorostów": "Kelp Forest",
	"Wrak Żaglowca": "Sunken Galleon",
	"Perłowy Rów": "Pearl Trench",
	"Legowisko Krakena": "Kraken's Lair",
	"Hala Zębatek": "Gear Hall",
	"Taśmociąg Pary": "Steam Conveyor",
	"Odlewnia Miedzi": "Copper Foundry",
	"Wieża Zegarowa": "Clock Tower",
	"Główny Reaktor": "Main Reactor",
	"Ametystowy Próg": "Amethyst Threshold",
	"Grota Świetlików": "Firefly Grotto",
	"Podziemny Kanion": "Underground Canyon",
	"Sala Luster": "Hall of Mirrors",
	"Serce Geody": "Heart of the Geode",
	"Księżycowy Pokład": "Lunar Deck",
	"Pas Asteroid": "Asteroid Belt",
	"Laboratorium Gwiazd": "Star Lab",
	"Obserwatorium Orbite": "Orbital Observatory",
	"Mostek Imperatora": "Emperor's Bridge"
};
var SKIN_TEXT_EN = {
	scarf: {
		name: "Dalia",
		perkLabel: "Quick trot"
	},
	papi: {
		name: "Papi",
		perkLabel: "Classic feel"
	},
	leon: {
		name: "Leon",
		perkLabel: "Classic feel"
	},
	dj: {
		name: "Dawid",
		perkLabel: "Bouncy jump"
	},
	bell: {
		name: "Oli",
		perkLabel: "Balanced"
	},
	sleepy: {
		name: "Nadia",
		perkLabel: "Soft landing"
	},
	yuzu: {
		name: "Kuba",
		perkLabel: "Hot-spring pro"
	},
	sky: {
		name: "Pola",
		perkLabel: "Sky glider"
	},
	bamboo: {
		name: "Tosia",
		perkLabel: "Agile runner"
	},
	cactus: {
		name: "Milo",
		perkLabel: "Sturdy leap"
	},
	lava: {
		name: "Koko",
		perkLabel: "Volcano heat"
	},
	knight: {
		name: "Borys",
		perkLabel: "Brave leap"
	},
	king: {
		name: "Luna",
		perkLabel: "Master's crown"
	},
	kajtek: {
		name: "Kajtek",
		perkLabel: "Classic feel"
	},
	unicorn: {
		name: "Rainbow",
		perkLabel: "Rainbow jump"
	},
	pirate: {
		name: "Captain",
		perkLabel: "Treasure hunter"
	},
	ninja: {
		name: "Shadow",
		perkLabel: "Swift ninja"
	},
	wizard: {
		name: "Merlin",
		perkLabel: "Magic flight"
	},
	astronaut: {
		name: "Apollo",
		perkLabel: "Zero-G bounce"
	},
	chef: {
		name: "Bubble",
		perkLabel: "Kitchen master"
	}
};
var HAT_NAMES_EN = {
	party: "Party hat",
	propeller: "Propeller cap",
	viking: "Viking helmet",
	ducky: "Rubber ducky",
	sombrero: "Sombrero",
	tophat: "Magician's top hat"
};
var BOSS_TEXT_EN = {
	patchwork: {
		name: "Patchwork",
		defeatText: "Patchwork defeated! Enter the gate!"
	},
	pharaoh: {
		name: "Pharaoh Wrap",
		defeatText: "Pharaoh Wrap defeated! Enter the gate!"
	},
	pumpkin: {
		name: "Pumpkin Fiend",
		defeatText: "Pumpkin Fiend defeated! Enter the gate!"
	},
	gargoyle: {
		name: "Storm Gargoyle",
		defeatText: "Storm Gargoyle defeated! Enter the gate!"
	},
	vampire: {
		name: "Count Vampire",
		defeatText: "Count Vampire defeated! Enter the gate!"
	},
	frostKing: {
		name: "Frost King",
		defeatText: "Frost King defeated! Enter the ice gate!"
	},
	kraken: {
		name: "Abyss Kraken",
		defeatText: "Abyss Kraken defeated! Enter the coral gate!"
	},
	megaBot: {
		name: "Mega-Mechanic",
		defeatText: "Mega-Mechanic defeated! Enter the airlock!"
	},
	crystalQueen: {
		name: "Prism Queen",
		defeatText: "Prism Queen defeated! Enter the portal!"
	},
	starLord: {
		name: "Star Emperor",
		defeatText: "Star Emperor defeated! Enter the gateway!"
	}
};
var CITRUS_SHORT_EN = {
	lava: "Lava swim",
	pineapple: "Pineapple shot",
	jump: "Double jump",
	shield: "Citrus shield"
};
function getWorldName(worldId, fallbackPl, lang) {
	return lang === "en" ? WORLD_NAMES_EN[worldId] ?? fallbackPl : fallbackPl;
}
function getLevelName(namePl, lang) {
	return lang === "en" ? LEVEL_NAMES_EN[namePl] ?? namePl : namePl;
}
function getSkinName(id, fallbackPl, lang) {
	return lang === "en" ? SKIN_TEXT_EN[id]?.name ?? fallbackPl : fallbackPl;
}
function getSkinPerk(id, fallbackPl, lang) {
	return lang === "en" ? SKIN_TEXT_EN[id]?.perkLabel ?? fallbackPl : fallbackPl;
}
function getHatName(id, fallbackPl, lang) {
	return lang === "en" ? HAT_NAMES_EN[id] ?? fallbackPl : fallbackPl;
}
function getBossName(id, fallbackPl, lang) {
	return lang === "en" ? BOSS_TEXT_EN[id]?.name ?? fallbackPl : fallbackPl;
}
function getBossDefeatText(id, fallbackPl, lang) {
	return lang === "en" ? BOSS_TEXT_EN[id]?.defeatText ?? fallbackPl : fallbackPl;
}
function getCitrusShortLabel(id, fallbackPl, lang) {
	return lang === "en" ? CITRUS_SHORT_EN[id] ?? fallbackPl : fallbackPl;
}
// src/components/Icons.tsx
var import_jsx_runtime = require_jsx_runtime();
function TitleEmblem() {
	const [imgFailed, setImgFailed] = import_react.useState(false);
	if (!imgFailed) return /* @__PURE__ */ import_jsx_runtime.jsx("img", {
		src: "/src/assets/images/logo_super_capibara.png",
		alt: "Super Capibara",
		referrerPolicy: "no-referrer",
		draggable: false,
		onError: () => setImgFailed(true),
		className: "w-full max-w-[460px] h-auto select-none block mx-auto drop-shadow-[0_10px_20px_rgba(12,6,2,0.58)]"
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 560 124",
		className: "w-full max-w-[490px] h-auto select-none drop-shadow-[0_7px_14px_rgba(20,10,4,0.62)]",
		role: "img",
		"aria-label": "Super Capibara",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: "emblemSuperGrad",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#FFF5A6"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "52%",
						stopColor: "#FFD242"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#F08B1D"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: "emblemMainGrad",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#FFFDF5"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "68%",
						stopColor: "#FFEFC2"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#F5C773"
					})
				]
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "78",
				cy: "30",
				rx: "14",
				ry: "15",
				fill: "#7D543A",
				stroke: "#2C1A12",
				strokeWidth: "5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "102",
				cy: "26",
				rx: "12",
				ry: "12",
				fill: "#F48C25",
				stroke: "#2C1A12",
				strokeWidth: "4.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "108",
				cy: "14",
				rx: "8",
				ry: "4",
				transform: "rotate(-25 108 14)",
				fill: "#58A84D",
				stroke: "#2C1A12",
				strokeWidth: "3.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M462 34 L452 14 L468 24 L478 8 L484 26 L500 16 L490 36 Z",
				fill: "#4E9C45",
				stroke: "#2C1A12",
				strokeWidth: "4.5",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "477",
				cy: "42",
				r: "14",
				fill: "#F8D947",
				stroke: "#2C1A12",
				strokeWidth: "4.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: "280",
				y: "50",
				textAnchor: "middle",
				fontFamily: "Fredoka, system-ui, sans-serif",
				fontSize: "38",
				fontWeight: "700",
				fill: "url(#emblemSuperGrad)",
				stroke: "#2C1A12",
				strokeWidth: "8.5",
				paintOrder: "stroke fill",
				letterSpacing: "3",
				children: "SUPER"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: "280",
				y: "102",
				textAnchor: "middle",
				fontFamily: "Fredoka, system-ui, sans-serif",
				fontSize: "54",
				fontWeight: "700",
				fill: "url(#emblemMainGrad)",
				stroke: "#2C1A12",
				strokeWidth: "11",
				paintOrder: "stroke fill",
				letterSpacing: "1.5",
				children: "CAPIBARA"
			})
		]
	});
}
function CapybaraAvatar({ skin, size = 44 }) {
	if (skin === "papi") return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 64 64",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M13 28 Q9 6 24 14 L26 26 Z",
				fill: "#899199",
				stroke: "#2C1A12",
				strokeWidth: "3.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M15.5 24 Q14 12 22 17 L23 24 Z",
				fill: "#EBB0B7"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M51 28 Q55 6 40 14 L38 26 Z",
				fill: "#899199",
				stroke: "#2C1A12",
				strokeWidth: "3.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M48.5 24 Q50 12 42 17 L41 24 Z",
				fill: "#EBB0B7"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "36",
				rx: "20",
				ry: "17",
				fill: "#899199",
				stroke: "#2C1A12",
				strokeWidth: "3.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M24 25 Q32 21 40 25",
				fill: "none",
				stroke: "#3F4851",
				strokeWidth: "2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M27 28.5 Q32 26 37 28.5",
				fill: "none",
				stroke: "#3F4851",
				strokeWidth: "1.8",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M16 49 Q32 56 48 49 L47 55 Q32 61 17 55 Z",
				fill: "#82BFA8",
				stroke: "#2C1A12",
				strokeWidth: "2.8",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "32",
				cy: "56",
				r: "4.5",
				fill: "#F7D560",
				stroke: "#2C1A12",
				strokeWidth: "2.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "41.5",
				rx: "11.5",
				ry: "8.5",
				fill: "#3F4851",
				stroke: "#2C1A12",
				strokeWidth: "2.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "48.5",
				rx: "3.4",
				ry: "3",
				fill: "#F28B99",
				stroke: "#2C1A12",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "38",
				rx: "4.2",
				ry: "3",
				fill: "#1E1B1D"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "30.6",
				cy: "37",
				rx: "1.2",
				ry: "0.8",
				fill: "#FFFFFF",
				opacity: "0.7"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M26 44 Q32 47.5 38 44",
				fill: "none",
				stroke: "#1E1B1D",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22",
				cy: "32",
				r: "3.8",
				fill: "#FFFFFF",
				stroke: "#2C1A12",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22.4",
				cy: "32.2",
				r: "2.3",
				fill: "#2C1A12"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "21.4",
				cy: "31",
				r: "1",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "42",
				cy: "32",
				r: "3.8",
				fill: "#FFFFFF",
				stroke: "#2C1A12",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "41.6",
				cy: "32.2",
				r: "2.3",
				fill: "#2C1A12"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "40.8",
				cy: "31",
				r: "1",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "16.5",
				cy: "38.5",
				rx: "3.5",
				ry: "2",
				fill: "#F09A9E",
				opacity: "0.45"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "47.5",
				cy: "38.5",
				rx: "3.5",
				ry: "2",
				fill: "#F09A9E",
				opacity: "0.45"
			})
		]
	});
	if (skin === "leon") return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 64 64",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M13 30 L15 9 L28 21 Z",
				fill: "#F28A2E",
				stroke: "#2C1A12",
				strokeWidth: "3.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M16.5 25 L17.5 14 L24.5 21 Z",
				fill: "#F6B8BA"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M51 30 L49 9 L36 21 Z",
				fill: "#F28A2E",
				stroke: "#2C1A12",
				strokeWidth: "3.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M47.5 25 L46.5 14 L39.5 21 Z",
				fill: "#F6B8BA"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "36",
				rx: "20",
				ry: "17",
				fill: "#F28A2E",
				stroke: "#2C1A12",
				strokeWidth: "3.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M27 21 L28.5 26 M32 20 L32 26 M37 21 L35.5 26",
				stroke: "#B85A23",
				strokeWidth: "2.8",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M14 35 L19 36 M15 40 L19.5 40 M50 35 L45 36 M49 40 L44.5 40",
				stroke: "#B85A23",
				strokeWidth: "2.3",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M16 49 Q32 56 48 49 L47 55 Q32 61 17 55 Z",
				fill: "#D44E49",
				stroke: "#2C1A12",
				strokeWidth: "2.8",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "32",
				cy: "56",
				r: "4.8",
				fill: "#F3C95E",
				stroke: "#2C1A12",
				strokeWidth: "2.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "32",
				cy: "57",
				r: "1.2",
				fill: "#2C1A12"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "42.5",
				rx: "9.5",
				ry: "6.2",
				fill: "#FFF8E8",
				stroke: "#2C1A12",
				strokeWidth: "2.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M29 39 L35 39 L32 42.5 Z",
				fill: "#F09A9E",
				stroke: "#2C1A12",
				strokeWidth: "1.8",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M32 42.5 Q29.5 46.5 26.5 44.5 M32 42.5 Q34.5 46.5 37.5 44.5",
				fill: "none",
				stroke: "#2C1A12",
				strokeWidth: "2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M23 41 L9 38.5 M23 44 L10 46 M41 41 L55 38.5 M41 44 L54 46",
				stroke: "#2C1A12",
				strokeWidth: "1.7",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "22.5",
				cy: "32.5",
				rx: "3.8",
				ry: "4.2",
				fill: "#9FE070",
				stroke: "#2C1A12",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "22.5",
				cy: "32.5",
				rx: "1.6",
				ry: "3.2",
				fill: "#2C1A12"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "21.4",
				cy: "31",
				r: "1.1",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "41.5",
				cy: "32.5",
				rx: "3.8",
				ry: "4.2",
				fill: "#9FE070",
				stroke: "#2C1A12",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "41.5",
				cy: "32.5",
				rx: "1.6",
				ry: "3.2",
				fill: "#2C1A12"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "40.4",
				cy: "31",
				r: "1.1",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "17.5",
				cy: "38.5",
				rx: "3.4",
				ry: "2",
				fill: "#F09A9E",
				opacity: "0.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "46.5",
				cy: "38.5",
				rx: "3.4",
				ry: "2",
				fill: "#F09A9E",
				opacity: "0.5"
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 64 64",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "20",
				cy: "20",
				rx: "6",
				ry: "7",
				fill: "#7D543A",
				stroke: "#2C1A12",
				strokeWidth: "3.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "44",
				cy: "20",
				rx: "6",
				ry: "7",
				fill: "#7D543A",
				stroke: "#2C1A12",
				strokeWidth: "3.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "32",
				cy: "36",
				rx: "20",
				ry: "17",
				fill: "#C69567",
				stroke: "#2C1A12",
				strokeWidth: "3.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "23",
				y: "33",
				width: "18",
				height: "14",
				rx: "7",
				fill: "#7D543A",
				stroke: "#2C1A12",
				strokeWidth: "2.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M29 37 L32 40 L35 37 M32 40 L32 44",
				stroke: "#2C1A12",
				strokeWidth: "2.4",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "18",
				cy: "39",
				rx: "4.5",
				ry: "2.8",
				fill: "#E57E77"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "46",
				cy: "39",
				rx: "4.5",
				ry: "2.8",
				fill: "#E57E77"
			}),
			skin === "dj" || skin === "sleepy" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M20 31 L26 32",
				stroke: "#2C1A12",
				strokeWidth: "2.8",
				strokeLinecap: "round"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M38 32 L44 31",
				stroke: "#2C1A12",
				strokeWidth: "2.8",
				strokeLinecap: "round"
			})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22.5",
				cy: "31",
				r: "2.6",
				fill: "#2C1A12"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "41.5",
				cy: "31",
				r: "2.6",
				fill: "#2C1A12"
			})] }),
			skin === "scarf" && /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M15 48 Q32 56 49 48 L49 55 Q32 62 15 55 Z",
				fill: "#82BFA8",
				stroke: "#2C1A12",
				strokeWidth: "3",
				strokeLinejoin: "round"
			}),
			skin === "dj" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 33 Q12 12 32 12 Q52 12 52 33",
					fill: "none",
					stroke: "#2C1A12",
					strokeWidth: "5.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 33 Q12 12 32 12 Q52 12 52 33",
					fill: "none",
					stroke: "#8AC7E5",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "7",
					y: "28",
					width: "9",
					height: "16",
					rx: "4.5",
					fill: "#8AC7E5",
					stroke: "#2C1A12",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "48",
					y: "28",
					width: "9",
					height: "16",
					rx: "4.5",
					fill: "#8AC7E5",
					stroke: "#2C1A12",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "11",
					r: "5.5",
					fill: "#F07D6C",
					stroke: "#2C1A12",
					strokeWidth: "3"
				})
			] }),
			skin === "bell" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M16 48 Q32 55 48 48 L47 54 Q32 60 17 54 Z",
					fill: "#D44E49",
					stroke: "#2C1A12",
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "55",
					r: "6",
					fill: "#F7D560",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "56",
					r: "1.5",
					fill: "#2C1A12"
				})
			] }),
			skin === "yuzu" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "21",
					y: "16",
					width: "22",
					height: "7",
					rx: "3.5",
					fill: "#FFFFFF",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "11",
					r: "7",
					fill: "#F48C25",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "38",
					cy: "5",
					rx: "5",
					ry: "2.5",
					transform: "rotate(-25 38 5)",
					fill: "#58A84D",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				})
			] }),
			skin === "sky" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M13 28 Q13 13 32 13 Q51 13 51 28 Z",
					fill: "#5C94FC",
					stroke: "#2C1A12",
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "10",
					y: "25",
					width: "7",
					height: "12",
					rx: "3",
					fill: "#3B6FD4",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "47",
					y: "25",
					width: "7",
					height: "12",
					rx: "3",
					fill: "#3B6FD4",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "24",
					cy: "21",
					r: "6",
					fill: "#FFE76B",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "40",
					cy: "21",
					r: "6",
					fill: "#FFE76B",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "24",
					cy: "21",
					r: "3.4",
					fill: "#C9F0FF"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "40",
					cy: "21",
					r: "3.4",
					fill: "#C9F0FF"
				})
			] }),
			skin === "bamboo" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 24 L4 18 L6 28 L13 28 Z",
					fill: "#4F9E54",
					stroke: "#2C1A12",
					strokeWidth: "2.6",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "13",
					y: "20",
					width: "38",
					height: "7",
					rx: "3.5",
					fill: "#4F9E54",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "32",
					cy: "17",
					rx: "6",
					ry: "3",
					transform: "rotate(-20 32 17)",
					fill: "#9CE077",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				})
			] }),
			skin === "cactus" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 49 L42 49 L32 60 Z",
					fill: "#E55A4E",
					stroke: "#2C1A12",
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "9",
					y: "18",
					width: "46",
					height: "6.5",
					rx: "3.2",
					fill: "#D98C45",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "19",
					y: "6",
					width: "26",
					height: "14",
					rx: "5",
					fill: "#D98C45",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "20",
					y: "14",
					width: "24",
					height: "4",
					fill: "#5C3C2D"
				})
			] }),
			skin === "lava" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "15",
				y: "17",
				width: "34",
				height: "7",
				rx: "3.5",
				fill: "#FF622E",
				stroke: "#2C1A12",
				strokeWidth: "2.8"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M19 18 L22 7 L28 14 L32 4 L36 14 L42 7 L45 18 Z",
				fill: "#FFD15C",
				stroke: "#2C1A12",
				strokeWidth: "2.6",
				strokeLinejoin: "round"
			})] }),
			skin === "knight" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M28 16 Q16 3 34 5 Q40 9 36 17 Z",
					fill: "#5C94FC",
					stroke: "#2C1A12",
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M13 28 Q13 13 32 13 Q51 13 51 28 Z",
					fill: "#A9C2D9",
					stroke: "#2C1A12",
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "18",
					y: "21",
					width: "28",
					height: "5.5",
					rx: "2.5",
					fill: "#6B88A3",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				})
			] }),
			skin === "king" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M15 48 Q32 55 49 48 L48 55 Q32 61 16 55 Z",
					fill: "#D44E49",
					stroke: "#2C1A12",
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "54",
					r: "4",
					fill: "#F8D947",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 20 L19 7 L26 14 L32 4 L38 14 L45 7 L46 20 Z",
					fill: "#F8D947",
					stroke: "#2C1A12",
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "15",
					r: "3",
					fill: "#D44E49",
					stroke: "#2C1A12",
					strokeWidth: "2"
				})
			] }),
			skin === "unicorn" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 24 Q14 14 25 18",
					fill: "none",
					stroke: "#FF70A6",
					strokeWidth: "5.5",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M39 18 Q50 14 52 24",
					fill: "none",
					stroke: "#70E4EF",
					strokeWidth: "5.5",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M26 20 L32 2 L38 20 Z",
					fill: "#FFD166",
					stroke: "#2C1A12",
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M28.5 14 L35.5 12 M30 9 L34 8",
					stroke: "#FF70A6",
					strokeWidth: "2",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "22",
					cy: "10",
					r: "2.2",
					fill: "#FFFFFF",
					stroke: "#FF70A6",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "42",
					cy: "11",
					r: "2",
					fill: "#FFFFFF",
					stroke: "#70E4EF",
					strokeWidth: "1.2"
				})
			] }),
			skin === "pirate" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M10 24 Q32 4 54 24 Q32 16 10 24 Z",
					fill: "#2B2129",
					stroke: "#2C1A12",
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M15 20 Q32 9 49 20",
					fill: "none",
					stroke: "#F7D560",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "15",
					r: "2.8",
					fill: "#FFF5DC"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 49 Q32 56 46 49 L45 55 Q32 61 19 55 Z",
					fill: "#D63E3A",
					stroke: "#2C1A12",
					strokeWidth: "2.6",
					strokeLinejoin: "round"
				})
			] }),
			skin === "ninja" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "12",
					y: "21",
					width: "40",
					height: "7",
					rx: "3",
					fill: "#E53E3E",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "24",
					y: "20",
					width: "16",
					height: "9",
					rx: "2.5",
					fill: "#CBD5E1",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "14",
					y: "38",
					width: "36",
					height: "12",
					rx: "6",
					fill: "#2B2D42",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				})
			] }),
			skin === "wizard" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "32",
					cy: "23",
					rx: "22",
					ry: "5",
					fill: "#5B39A8",
					stroke: "#2C1A12",
					strokeWidth: "2.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M19 22 L32 3 L45 22 Z",
					fill: "#7B52D6",
					stroke: "#2C1A12",
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "14",
					r: "2.6",
					fill: "#FFE066"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "26",
					cy: "18",
					r: "1.6",
					fill: "#FFE066"
				})
			] }),
			skin === "astronaut" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "34",
					r: "24",
					fill: "rgba(160,232,255,0.28)",
					stroke: "#E2EFF7",
					strokeWidth: "3.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "34",
					r: "25",
					fill: "none",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M15 22 Q20 14 29 14",
					fill: "none",
					stroke: "#FFFFFF",
					strokeWidth: "3",
					strokeLinecap: "round",
					opacity: "0.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "16",
					y: "51",
					width: "32",
					height: "7",
					rx: "3.5",
					fill: "#F2F6FA",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				})
			] }),
			skin === "chef" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "18",
					y: "15",
					width: "28",
					height: "10",
					rx: "3",
					fill: "#FFFFFF",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "22",
					cy: "12",
					r: "7",
					fill: "#FFFFFF",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "32",
					cy: "9",
					r: "8",
					fill: "#FFFFFF",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "42",
					cy: "12",
					r: "7",
					fill: "#FFFFFF",
					stroke: "#2C1A12",
					strokeWidth: "2.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 14 Q32 18 46 14",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 50 L42 50 L32 59 Z",
					fill: "#D9413A",
					stroke: "#2C1A12",
					strokeWidth: "2.4",
					strokeLinejoin: "round"
				})
			] })
		]
	});
}
function FunnyHatSvg({ hatId, size = 18 }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 32 32",
		"aria-hidden": "true",
		children: [
			hatId === "party" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M7 27 L16 5 L25 27 Z",
				fill: "#FF5E99",
				stroke: "#2C1A12",
				strokeWidth: "2.4",
				strokeLinejoin: "round"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "16",
				cy: "5",
				r: "3.4",
				fill: "#FFE45E",
				stroke: "#2C1A12",
				strokeWidth: "2"
			})] }),
			hatId === "propeller" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M6 24 A10 10 0 0 1 26 24 Z",
					fill: "#4E9AF1",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "4",
					y: "22",
					width: "24",
					height: "5",
					rx: "2.5",
					fill: "#FF6B6B",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "7",
					y: "8",
					width: "18",
					height: "4",
					rx: "2",
					fill: "#FFE066",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "16",
					cy: "10",
					r: "2.8",
					fill: "#FF4D4D",
					stroke: "#2C1A12",
					strokeWidth: "1.8"
				})
			] }),
			hatId === "viking" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M9 17 Q2 13 5 4 Q9 11 12 13 Z",
					fill: "#FFF5D6",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M23 17 Q30 13 27 4 Q23 11 20 13 Z",
					fill: "#FFF5D6",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M6 24 A10 10 0 0 1 26 24 Z",
					fill: "#94A3B8",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "5",
					y: "21",
					width: "22",
					height: "5",
					rx: "2",
					fill: "#F7C948",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				})
			] }),
			hatId === "ducky" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "14",
					cy: "20",
					rx: "9",
					ry: "6",
					fill: "#FFE047",
					stroke: "#2C1A12",
					strokeWidth: "2.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "20",
					cy: "12",
					r: "5.5",
					fill: "#FFE047",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "26.5",
					cy: "13",
					rx: "3.8",
					ry: "2.2",
					fill: "#FF7B25",
					stroke: "#2C1A12",
					strokeWidth: "1.8"
				})
			] }),
			hatId === "sombrero" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "16",
				cy: "22",
				rx: "13",
				ry: "5",
				fill: "#F4C760",
				stroke: "#2C1A12",
				strokeWidth: "2.2"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M9 21 Q11 8 16 8 Q21 8 23 21 Z",
				fill: "#F7D560",
				stroke: "#2C1A12",
				strokeWidth: "2.2"
			})] }),
			hatId === "tophat" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "8",
					y: "6",
					width: "16",
					height: "17",
					rx: "2",
					fill: "#2B283C",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "8",
					y: "17",
					width: "16",
					height: "4",
					fill: "#E03E4E"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "4",
					y: "22",
					width: "24",
					height: "5",
					rx: "2.5",
					fill: "#2B283C",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				})
			] })
		]
	});
}
function CitrusSvg({ kind, size = 26 }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 32 32",
		"aria-hidden": "true",
		children: [
			kind === "lava" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "16",
					cy: "18",
					r: "10.5",
					fill: "#FF622E",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M12 9 Q16 1 20 9 Z",
					fill: "#FFD15C",
					stroke: "#2C1A12",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "22",
					cy: "9",
					rx: "4.5",
					ry: "2.4",
					transform: "rotate(-25 22 9)",
					fill: "#58A84D",
					stroke: "#2C1A12",
					strokeWidth: "2"
				})
			] }),
			kind === "pineapple" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M10 12 L7 5 L13 9 L16 3 L19 9 L25 5 L22 12 Z",
					fill: "#4E9C45",
					stroke: "#2C1A12",
					strokeWidth: "2.2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "16",
					cy: "20",
					rx: "10",
					ry: "9",
					fill: "#F8D947",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M11 16 L21 24 M21 16 L11 24",
					stroke: "#C4800C",
					strokeWidth: "1.6"
				})
			] }),
			kind === "jump" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "5",
					cy: "17",
					rx: "4.5",
					ry: "2.6",
					transform: "rotate(-20 5 17)",
					fill: "#FFF9E5",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "27",
					cy: "17",
					rx: "4.5",
					ry: "2.6",
					transform: "rotate(20 27 17)",
					fill: "#FFF9E5",
					stroke: "#2C1A12",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "16",
					cy: "17",
					r: "9.5",
					fill: "#F48C25",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				})
			] }),
			kind === "shield" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "16",
					cy: "16",
					r: "11",
					fill: "#FFF4DA",
					stroke: "#2C1A12",
					strokeWidth: "2.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "16",
					cy: "16",
					r: "8.2",
					fill: "#F4728C"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M16 8 L16 24 M8 16 L24 16 M10.5 10.5 L21.5 21.5 M21.5 10.5 L10.5 21.5",
					stroke: "#FFF4DA",
					strokeWidth: "1.6"
				})
			] })
		]
	});
}
function HeartIcon({ filled }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: "22",
		height: "22",
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M12 20.5 C4.5 15 3 9 7.2 6.2 C9.6 4.6 11.4 6 12 7.5 C12.6 6 14.4 4.6 16.8 6.2 C21 9 19.5 15 12 20.5 Z",
			fill: filled ? "#F06A78" : "#E7D8B4",
			stroke: "#2C1A12",
			strokeWidth: "2.4",
			strokeLinejoin: "round"
		}), filled && /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
			cx: "8.6",
			cy: "9.2",
			r: "1.5",
			fill: "#FFD6DC"
		})]
	});
}
function CoinIcon() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: "22",
		height: "22",
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
			cx: "12",
			cy: "12",
			r: "9",
			fill: "#F7D560",
			stroke: "#2C1A12",
			strokeWidth: "2.5"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
			cx: "9.5",
			cy: "9.5",
			r: "2.2",
			fill: "#FFF6C4"
		})]
	});
}
// src/components/HighScoreModal.tsx
function HighScoreModal({ lang, entries, onClose }) {
	const t = UI_TEXT[lang];
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			if (e.code === "Escape") {
				e.preventDefault();
				onClose();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [onClose]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#2C1A12]/50",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "hs-title",
			className: "card-ink rounded-3xl w-full max-w-[560px] max-h-[86vh] p-5 flex flex-col gap-3",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-9 h-9 rounded-xl bg-[#F7D560] border-2 border-[#2C1A12] flex items-center justify-center text-[#2C1A12]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { size: 20 })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							id: "hs-title",
							className: "font-display text-2xl font-bold text-[#2C1A12] leading-tight",
							children: t.highScores.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold text-[#5C3C2D]",
							children: t.highScores.subtitle
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onClose,
						"aria-label": t.highScores.closeAria,
						className: "btn-ink w-9 h-9 rounded-xl bg-[#FBF3D5] flex items-center justify-center text-[#2C1A12] cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "overflow-y-auto pr-1 flex flex-col gap-1.5",
					children: entries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-center py-8 font-display text-sm font-semibold text-[#5C3C2D]",
						children: t.highScores.empty
					}) : entries.map((entry, idx) => {
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] px-2.5 py-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-7 h-7 shrink-0 rounded-lg border-2 border-[#2C1A12] font-display text-sm font-bold text-[#2C1A12] flex items-center justify-center tabular-nums",
									style: { backgroundColor: idx === 0 ? "#F7D560" : idx === 1 ? "#E5E7EB" : idx === 2 ? "#E6A972" : "#FFF9E6" },
									children: idx + 1
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(CapybaraAvatar, {
									skin: entry.skin,
									size: 32
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-display text-sm font-bold text-[#2C1A12] truncate",
										children: entry.name
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-[11px] font-bold text-[#5C3C2D] flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: entry.levelCode }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: entry.mode === "2p" ? t.highScores.coop : t.highScores.solo }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: entry.date })
										]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1 text-xs font-bold text-[#5C3C2D] tabular-nums",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinIcon, {}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: entry.coins })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "font-display text-base font-bold text-[#2C1A12] tabular-nums min-w-[58px] text-right",
									children: entry.score
								})
							]
						}, entry.id);
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					className: "btn-ink w-full rounded-xl bg-[#82BFA8] hover:bg-[#93CEB8] py-2 font-display text-base font-bold text-[#2C1A12] cursor-pointer",
					children: t.highScores.back
				})
			]
		})
	});
}
// src/game/constants.ts
var GRAVITY = 1520;
var BASE_ACCEL = 2200;
var BASE_AIR_ACCEL = 1550;
var BASE_FRICTION = 2100;
var BASE_JUMP_VY = -725;
var JUMP_CUT_FACTOR = .45;
var COYOTE_TIME = .11;
var JUMP_BUFFER_TIME = .12;
var ACTION_BUFFER_TIME = .12;
var HITSTOP_HEAVY = .055;
var HITSTOP_KO = .04;
var POWER_FLASH_DURATION = 1.2;
var LAVA_DRAG = 7.2;
var LAVA_ESCAPE_STROKE_DURATION = 1.25;
var LAVA_ESCAPE_KICK = -470;
var STORAGE_BEST_KEY = "super_capibara_best_v1";
var STORAGE_UNLOCK_KEY = "super_capibara_unlock_v2";
var STORAGE_HIGHSCORES_KEY = "super_capibara_highscores_v1";
var STORAGE_UNLOCKED_SKINS_KEY = "super_capibara_unlocked_skins_v1";
var STORAGE_HAT_KEY = "super_capibara_hat_v1";
var STORAGE_CHEAT_KEY = "super_capibara_cheat_v1";
var CHEAT_CODE_UNLOCK_ALL = "wujek";
var BRICK_HAT_DROP_CHANCE = .45;
var STARTER_SKINS = [
	"scarf",
	"dj",
	"bell",
	"sky",
	"sleepy",
	"kajtek",
	"papi",
	"leon",
	"unicorn"
];
var FUNNY_HAT_LIST = [
	{
		id: "party",
		name: "Czapka imprezowa",
		color: "#FF5E99"
	},
	{
		id: "propeller",
		name: "Czapka ze śmigłem",
		color: "#4E9AF1"
	},
	{
		id: "viking",
		name: "Hełm wikinga",
		color: "#94A3B8"
	},
	{
		id: "ducky",
		name: "Kaczuszka",
		color: "#FFE047"
	},
	{
		id: "sombrero",
		name: "Sombrero",
		color: "#F4C760"
	},
	{
		id: "tophat",
		name: "Cylinder magika",
		color: "#2B283C"
	}
];
var FUNNY_HATS = FUNNY_HAT_LIST.reduce((acc, hat) => {
	acc[hat.id] = hat;
	return acc;
}, {});
var PALETTE = {
	ink: "#2C1A12",
	inkSoft: "#5C3C2D",
	cream: "#FBF3D5",
	creamWarm: "#F5E7B8",
	fur: "#C69567",
	furDark: "#7D543A",
	furLight: "#DDB287",
	blush: "#E57E77",
	mint: "#82BFA8",
	sky: "#8AC7E5",
	coral: "#F07D6C",
	collar: "#D44E49",
	bell: "#F7D560",
	grass: "#73B35C",
	grassDark: "#4E823C",
	dirt: "#9B6B43",
	dirtDark: "#764D2D",
	lavaBright: "#FFBE3B",
	lavaMid: "#FF6A21",
	lavaDeep: "#C93018"
};
var SKIN_LIST = [
	{
		id: "scarf",
		species: "capybara",
		name: "Dalia",
		tagline: "Miętowy szalik z rysunku",
		fur: "#D4975E",
		furDark: "#85512F",
		accent: "#4FB89D",
		accentSecondary: "#2C7F6B",
		speedBonus: 1.04,
		jumpBonus: 1,
		perkLabel: "Szybki trucht",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "papi",
		species: "frenchBulldog",
		name: "Papi",
		tagline: "Szary buldog francuski",
		fur: "#899199",
		furDark: "#3F4851",
		accent: "#82BFA8",
		accentSecondary: "#5A9B83",
		speedBonus: 1,
		jumpBonus: 1,
		perkLabel: "Bez zmiany mechaniki",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "leon",
		species: "cat",
		name: "Leon",
		tagline: "Rudy kot",
		fur: "#F28A2E",
		furDark: "#B85A23",
		accent: "#F3C95E",
		accentSecondary: "#B95C2B",
		speedBonus: 1,
		jumpBonus: 1,
		perkLabel: "Bez zmiany mechaniki",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "dj",
		species: "capybara",
		name: "Dawid",
		tagline: "Błękitne słuchawki i pompon",
		fur: "#7D5B49",
		furDark: "#422E24",
		accent: "#59C3F0",
		accentSecondary: "#FF6E5E",
		speedBonus: 1,
		jumpBonus: 1.04,
		perkLabel: "Sprężysty skok",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "bell",
		species: "capybara",
		name: "Oli",
		tagline: "Czerwona obróżka ze złotym dzwonkiem",
		fur: "#EBBF6E",
		furDark: "#A8762E",
		accent: "#D93B36",
		accentSecondary: "#FFD94D",
		speedBonus: 1.02,
		jumpBonus: 1.02,
		perkLabel: "Zbalansowana",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "sleepy",
		species: "capybara",
		name: "Nadia",
		tagline: "Klasyczna zrelaksowana kapibara",
		fur: "#F1DFC6",
		furDark: "#B59472",
		accent: "#8F7AE6",
		accentSecondary: "#F7A8B8",
		speedBonus: .98,
		jumpBonus: 1.06,
		perkLabel: "Miękkie lądowanie",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "yuzu",
		species: "capybara",
		name: "Kuba",
		tagline: "Kąpielowa z mandarynką na głowie",
		fur: "#DF8549",
		furDark: "#92451F",
		accent: "#FF9E1F",
		accentSecondary: "#4BB4C9",
		speedBonus: 1.02,
		jumpBonus: 1.03,
		perkLabel: "Mistrz term",
		unlockLevelIndex: 3,
		unlockLabel: "1-4"
	},
	{
		id: "sky",
		species: "capybara",
		name: "Pola",
		tagline: "Błękitna czapka pilota i gogle",
		fur: "#B8CEE0",
		furDark: "#607B93",
		accent: "#3B7DF5",
		accentSecondary: "#FFE366",
		speedBonus: 1.02,
		jumpBonus: 1.06,
		perkLabel: "Podniebny lot",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "bamboo",
		species: "capybara",
		name: "Tosia",
		tagline: "Bambusowa opaska i leśny liść",
		fur: "#9BB57A",
		furDark: "#4D6634",
		accent: "#3F9E4A",
		accentSecondary: "#B8F27E",
		speedBonus: 1.06,
		jumpBonus: 1.02,
		perkLabel: "Zwinny bieg",
		unlockLevelIndex: 5,
		unlockLabel: "2-1"
	},
	{
		id: "cactus",
		species: "capybara",
		name: "Milo",
		tagline: "Pustynny kapelusz i chusta",
		fur: "#DC9E6C",
		furDark: "#91522B",
		accent: "#D98C45",
		accentSecondary: "#E6463B",
		speedBonus: 1.03,
		jumpBonus: 1.03,
		perkLabel: "Twardy skok",
		unlockLevelIndex: 6,
		unlockLabel: "2-2"
	},
	{
		id: "lava",
		species: "capybara",
		name: "Koko",
		tagline: "Rozgrzana korona z płomykiem",
		fur: "#594240",
		furDark: "#2B1C1B",
		accent: "#FF541C",
		accentSecondary: "#FFD652",
		speedBonus: 1.04,
		jumpBonus: 1.04,
		perkLabel: "Żar wulkanu",
		unlockLevelIndex: 7,
		unlockLabel: "2-3"
	},
	{
		id: "knight",
		species: "capybara",
		name: "Borys",
		tagline: "Srebrny hełm z niebieską kitą",
		fur: "#B3BAC4",
		furDark: "#5F6875",
		accent: "#B8CFE3",
		accentSecondary: "#3B7DF5",
		speedBonus: 1.02,
		jumpBonus: 1.05,
		perkLabel: "Odważny skok",
		unlockLevelIndex: 8,
		unlockLabel: "2-4"
	},
	{
		id: "king",
		species: "capybara",
		name: "Luna",
		tagline: "Złota korona i królewska peleryna",
		fur: "#F2CA5A",
		furDark: "#A6751E",
		accent: "#FFD94D",
		accentSecondary: "#D93532",
		speedBonus: 1.05,
		jumpBonus: 1.06,
		perkLabel: "Korona mistrza",
		unlockLevelIndex: 9,
		unlockLabel: "2-5"
	},
	{
		id: "kajtek",
		species: "capybara",
		name: "Kajtek",
		tagline: "Miodowa sierść i zielona muszka",
		fur: "#B5643A",
		furDark: "#692F17",
		accent: "#49A844",
		accentSecondary: "#F7D560",
		speedBonus: 1,
		jumpBonus: 1,
		perkLabel: "Bez zmiany mechaniki",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "unicorn",
		species: "capybara",
		name: "Tęcza",
		tagline: "Jednorożec z tęczową grzywą i rogiem",
		fur: "#FFF2FA",
		furDark: "#CA8EBA",
		accent: "#FF6DA6",
		accentSecondary: "#66E3EF",
		speedBonus: 1.04,
		jumpBonus: 1.09,
		perkLabel: "Tęczowy skok",
		unlockLevelIndex: null,
		unlockLabel: "Start"
	},
	{
		id: "pirate",
		species: "capybara",
		name: "Kapitan",
		tagline: "Trikorn z piórem i chusta pirata",
		fur: "#8C553A",
		furDark: "#492818",
		accent: "#D93632",
		accentSecondary: "#F7D560",
		speedBonus: 1.05,
		jumpBonus: 1.03,
		perkLabel: "Łowca skarbów",
		unlockLevelIndex: 10,
		unlockLabel: "3-1"
	},
	{
		id: "ninja",
		species: "capybara",
		name: "Cień",
		tagline: "Czerwona opaska i ciemna maska",
		fur: "#424A66",
		furDark: "#1D2234",
		accent: "#EC3B3B",
		accentSecondary: "#CBD5E1",
		speedBonus: 1.08,
		jumpBonus: 1.06,
		perkLabel: "Szybki ninja",
		unlockLevelIndex: 15,
		unlockLabel: "4-1"
	},
	{
		id: "wizard",
		species: "capybara",
		name: "Merlin",
		tagline: "Gwiaździsta czapka i peleryna maga",
		fur: "#9D8EC7",
		furDark: "#50427A",
		accent: "#7B52D6",
		accentSecondary: "#FFE066",
		speedBonus: 1.02,
		jumpBonus: 1.07,
		perkLabel: "Magiczny lot",
		unlockLevelIndex: 20,
		unlockLabel: "5-1"
	},
	{
		id: "astronaut",
		species: "capybara",
		name: "Apollo",
		tagline: "Kosmiczny skafander i szklany hełm",
		fur: "#E8EDF4",
		furDark: "#7C8B9E",
		accent: "#4CC9F0",
		accentSecondary: "#FF8547",
		speedBonus: 1.02,
		jumpBonus: 1.08,
		perkLabel: "Kosmiczna lekkość",
		unlockLevelIndex: 25,
		unlockLabel: "6-1"
	},
	{
		id: "chef",
		species: "capybara",
		name: "Bąbel",
		tagline: "Wysoka czapka kucharska i apaszka",
		fur: "#EAC0A4",
		furDark: "#A46F52",
		accent: "#FFFFFF",
		accentSecondary: "#DC3B34",
		speedBonus: 1.04,
		jumpBonus: 1.04,
		perkLabel: "Mistrz kuchni",
		unlockLevelIndex: 30,
		unlockLabel: "7-1"
	}
];
var SKINS = SKIN_LIST.reduce((acc, skin) => {
	acc[skin.id] = skin;
	return acc;
}, {});
var BOSS_DEFS = {
	patchwork: {
		name: "Zszywaniec",
		attack: "szarża potwora",
		defeatText: "Zszywaniec pokonany! Wejdź do bramy!"
	},
	pharaoh: {
		name: "Faraon Bandażnik",
		attack: "salwa bandaży",
		defeatText: "Faraon Bandażnik pokonany! Wejdź do bramy!"
	},
	pumpkin: {
		name: "Dyniowy Demon",
		attack: "ognisty wachlarz",
		defeatText: "Dyniowy Demon pokonany! Wejdź do bramy!"
	},
	gargoyle: {
		name: "Gargulec Burzowy",
		attack: "pioruny z nieba",
		defeatText: "Gargulec Burzowy pokonany! Wejdź do bramy!"
	},
	vampire: {
		name: "Hrabia Wampir",
		attack: "krwista kula",
		defeatText: "Hrabia Wampir pokonany! Wejdź do bramy!"
	},
	frostKing: {
		name: "Mroźny Król",
		attack: "salwa sopli",
		defeatText: "Mroźny Król pokonany! Wejdź do lodowej bramy!"
	},
	kraken: {
		name: "Kraken Głębin",
		attack: "atramentowe bańki",
		defeatText: "Kraken Głębin pokonany! Wejdź do koralowej bramy!"
	},
	megaBot: {
		name: "Mega-Mechanik",
		attack: "kule plazmy",
		defeatText: "Mega-Mechanik pokonany! Wejdź do śluzy!"
	},
	crystalQueen: {
		name: "Królowa Pryzmatów",
		attack: "deszcz kryształów",
		defeatText: "Królowa Pryzmatów pokonana! Wejdź do portalu!"
	},
	starLord: {
		name: "Gwiezdny Imperator",
		attack: "wiązki laserów",
		defeatText: "Gwiezdny Imperator pokonany! Wejdź do wrót!"
	}
};
var CITRUS_DEFS = {
	lava: {
		id: "lava",
		name: "Mandarynka Lawy",
		shortLabel: "Pływanie w lawie",
		effectLabel: "Nurkuj i pływaj w lawie bez obrażeń",
		color: "#FF622E",
		highlight: "#FFD15C",
		leafColor: "#56A34B",
		duration: 28
	},
	pineapple: {
		id: "pineapple",
		name: "Cytryna Ananasowa",
		shortLabel: "Strzelanie ananasami",
		effectLabel: "Wystrzeliwuj wirujące ananasy [Akcja]",
		color: "#F8D947",
		highlight: "#FFF6B0",
		leafColor: "#4E9C45",
		duration: 26
	},
	jump: {
		id: "jump",
		name: "Pomarańcza Skoku",
		shortLabel: "Podwójny skok",
		effectLabel: "Podwójny skok i szybowanie w powietrzu",
		color: "#F48C25",
		highlight: "#FFD08A",
		leafColor: "#58A84D",
		duration: 25
	},
	shield: {
		id: "shield",
		name: "Grejpfrut Tarczy",
		shortLabel: "Tarcza cytrusowa",
		effectLabel: "Chroni przed 1 ciosem i przyspiesza bieg",
		color: "#F4728C",
		highlight: "#FFC4D0",
		leafColor: "#56A34B",
		duration: 30
	}
};
// src/components/Hud.tsx
function PlayerCluster({ lang, player, isCoop }) {
	const t = UI_TEXT[lang];
	const pct = player.activePower && player.powerMaxDuration > 0 && player.activePower !== "shield" ? Math.max(0, Math.min(100, player.powerTimer / player.powerMaxDuration * 100)) : 0;
	const tagColor = player.id === 1 ? "#82BFA8" : "#F07D6C";
	const actionKeyLabel = player.id === 2 ? "Enter" : "E";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-center gap-2 bg-transparent px-1 py-0.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative shrink-0 drop-shadow-[0_2px_0_rgba(44,26,18,0.65)]",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(CapybaraAvatar, {
				skin: player.skin,
				size: 36
			}), isCoop && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "absolute -bottom-1 -right-1 text-[10px] font-display font-bold px-1 rounded border border-[#2C1A12] leading-tight text-[#2C1A12]",
				style: { backgroundColor: tagColor },
				children: t.playerTag(player.id)
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col gap-0.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center gap-0.5 drop-shadow-[0_2px_0_rgba(44,26,18,0.55)]",
				children: Array.from({ length: player.maxHp }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx(HeartIcon, { filled: i < player.hp }, i))
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1.5 min-h-[20px]",
				children: [
					player.bubble ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-display text-xs font-bold text-[#8AC7E5] ink-stroke-sm",
						children: t.hud.inBubble
					}) : player.activePower ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CitrusSvg, {
						kind: player.activePower,
						size: 20
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-display text-[11px] font-bold text-[#FFFDF5] ink-stroke-sm leading-none",
							children: getCitrusShortLabel(player.activePower, CITRUS_DEFS[player.activePower].shortLabel, lang)
						}), player.activePower !== "shield" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-20 h-1.5 rounded-full bg-[#2C1A12]/45 border border-[#2C1A12] overflow-hidden mt-0.5",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full transition-all duration-300",
								style: {
									width: `${pct}%`,
									backgroundColor: CITRUS_DEFS[player.activePower].color
								}
							})
						})]
					})] }) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-display text-[11px] font-bold text-[#FFFDF5] ink-stroke-sm leading-none",
						children: player.carrying ? t.hud.carryTurnip(actionKeyLabel) : t.hud.ready
					}),
					player.shieldActive && player.activePower !== "shield" && /* @__PURE__ */ import_jsx_runtime.jsx(CitrusSvg, {
						kind: "shield",
						size: 18
					}),
					player.hatId && player.hatLevelsLeft > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						title: t.hud.hatTooltip(getHatName(player.hatId, FUNNY_HATS[player.hatId].name, lang), player.hatLevelsLeft),
						className: "inline-flex items-center gap-0.5 rounded-lg bg-[#2C1A12]/80 border border-[#FFD84D] px-1.5 py-0.5 font-display text-[10px] font-bold text-[#FFD84D] leading-none",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(FunnyHatSvg, {
							hatId: player.hatId,
							size: 14
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "tabular-nums",
							children: player.hatLevelsLeft
						})]
					})
				]
			})]
		})]
	});
}
var Hud = import_react.memo(function Hud({ lang, hud, showTouchControls, onToggleTouchControls, onToggleMusic, onToggleMute, onPause, onRestart }) {
	const t = UI_TEXT[lang];
	const p1 = hud.players[0];
	const p2 = hud.players[1];
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-10 pointer-events-none p-2 sm:p-3 md:p-4 flex flex-col justify-between",
		style: {
			paddingTop: "max(8px, env(safe-area-inset-top))",
			paddingLeft: "max(8px, env(safe-area-inset-left))",
			paddingRight: "max(8px, env(safe-area-inset-right))"
		},
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-start justify-between gap-1.5 sm:gap-2 flex-wrap sm:flex-nowrap",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pointer-events-auto",
					children: p1 && /* @__PURE__ */ import_jsx_runtime.jsx(PlayerCluster, {
						lang,
						player: p1,
						isCoop: hud.mode === "2p"
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col items-center gap-1 order-3 sm:order-2 w-full sm:w-auto -mt-1 sm:mt-0",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-transparent px-1.5 sm:px-3 py-0.5 flex items-center gap-3 sm:gap-5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col items-center leading-tight",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-[9px] sm:text-[10px] font-bold text-[#FFE59E] ink-stroke-sm uppercase",
										children: t.hud.level
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-base sm:text-xl font-bold text-[#FFFDF5] ink-stroke-sm tabular-nums",
										children: hud.levelCode
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1 sm:gap-1.5 drop-shadow-[0_2px_0_rgba(44,26,18,0.55)]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinIcon, {}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-base sm:text-xl font-bold text-[#FFFDF5] ink-stroke-sm tabular-nums",
										"data-testid": "hud-coins",
										children: hud.totalCoins
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col items-center leading-tight",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-[9px] sm:text-[10px] font-bold text-[#FFE59E] ink-stroke-sm uppercase",
										children: t.hud.score
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-base sm:text-xl font-bold text-[#FFFDF5] ink-stroke-sm tabular-nums",
										"data-testid": "hud-score",
										children: hud.totalScore
									})]
								})
							]
						}),
						hud.bossMaxHp > 0 && hud.bossHp > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-transparent px-2 py-0.5 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-display text-xs font-bold text-[#FFD15C] ink-stroke-sm",
								children: hud.bossName ?? t.hud.bossFallback
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-32 h-2.5 rounded-full bg-[#2C1A12]/45 border-2 border-[#2C1A12] overflow-hidden",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full bg-[#E0648B] transition-all duration-150",
									style: { width: `${hud.bossHp / hud.bossMaxHp * 100}%` }
								})
							})]
						}),
						hud.toastText && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-xl bg-[#2C1A12] text-[#FBF3D5] px-4 py-1 font-display text-sm font-semibold shadow-md",
							children: hud.toastText
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pointer-events-auto flex items-start gap-1.5 sm:gap-2 order-2 sm:order-3",
					children: [p2 && /* @__PURE__ */ import_jsx_runtime.jsx(PlayerCluster, {
						lang,
						player: p2,
						isCoop: true
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 sm:gap-1.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": showTouchControls ? t.hud.hideTouch : t.hud.showTouch,
								"aria-pressed": showTouchControls,
								onClick: (e) => {
									e.currentTarget.blur();
									onToggleTouchControls();
								},
								className: `btn-ink w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-[#2C1A12] cursor-pointer ${showTouchControls ? "bg-[#82BFA8]" : "bg-[#FBF3D5]"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Gamepad2, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": hud.musicEnabled ? t.hud.musicOn : t.hud.musicOff,
								"aria-pressed": hud.musicEnabled,
								onClick: (e) => {
									e.currentTarget.blur();
									onToggleMusic();
								},
								className: `btn-ink w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-[#2C1A12] cursor-pointer ${hud.musicEnabled && !hud.muted ? "bg-[#FBF3D5]" : "bg-[#E7D8B4] opacity-75"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Music, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": hud.muted ? t.hud.unmute : t.hud.mute,
								onClick: (e) => {
									e.currentTarget.blur();
									onToggleMute();
								},
								className: "btn-ink w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FBF3D5] flex items-center justify-center text-[#2C1A12] cursor-pointer",
								children: hud.muted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								}) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": t.hud.restartLevel,
								onClick: (e) => {
									e.currentTarget.blur();
									onRestart();
								},
								className: "btn-ink w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FBF3D5] flex items-center justify-center text-[#2C1A12] cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": t.hud.pause,
								onClick: (e) => {
									e.currentTarget.blur();
									onPause();
								},
								className: "btn-ink w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FBF3D5] flex items-center justify-center text-[#2C1A12] cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Pause, {
									size: 16,
									className: "sm:w-[18px] sm:h-[18px]"
								})
							})
						]
					})]
				})
			]
		})
	});
});
// src/components/MobileControls.tsx
function TouchBtn({ control, label, onInput, className, haptic = false, children }) {
	const [active, setActive] = import_react.useState(false);
	const activeRef = import_react.useRef(false);
	const onInputRef = import_react.useRef(onInput);
	import_react.useEffect(() => {
		activeRef.current = active;
	}, [active]);
	import_react.useEffect(() => {
		onInputRef.current = onInput;
	}, [onInput]);
	import_react.useEffect(() => {
		return () => {
			if (activeRef.current) onInputRef.current(control, false);
		};
	}, [control]);
	const press = (e) => {
		e.preventDefault();
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
		if (!active) {
			setActive(true);
			onInput(control, true);
			if (haptic && typeof navigator !== "undefined" && "vibrate" in navigator) try {
				navigator.vibrate(10);
			} catch {}
		}
	};
	const release = (e) => {
		e.preventDefault();
		if (active) {
			setActive(false);
			onInput(control, false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		"aria-label": label,
		"data-touch-control": control,
		onPointerDown: press,
		onPointerUp: release,
		onPointerCancel: release,
		onLostPointerCapture: release,
		onContextMenu: (e) => e.preventDefault(),
		style: { touchAction: "none" },
		className: `${className} transition-transform select-none ${active ? "scale-95 translate-y-1 brightness-95" : "opacity-85"}`,
		children
	});
}
var MobileControls = import_react.memo(function MobileControls({ lang, onInput }) {
	const t = UI_TEXT[lang];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed inset-x-0 bottom-0 z-10 pointer-events-none flex items-end justify-between",
		style: {
			paddingLeft: "max(14px, env(safe-area-inset-left))",
			paddingRight: "max(14px, env(safe-area-inset-right))",
			paddingBottom: "max(14px, env(safe-area-inset-bottom))"
		},
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "pointer-events-auto flex items-end gap-2",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(TouchBtn, {
					control: "left",
					label: t.mobile.left,
					onInput,
					className: "w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl bg-[#FBF3D5] border-[3px] border-[#2C1A12] shadow-[0_4px_0_#2C1A12] flex items-center justify-center text-[#2C1A12]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, {
						size: 34,
						strokeWidth: 3
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(TouchBtn, {
					control: "down",
					label: t.mobile.down,
					onInput,
					className: "w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#F2E4B3] border-[3px] border-[#2C1A12] shadow-[0_4px_0_#2C1A12] flex items-center justify-center text-[#2C1A12]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, {
						size: 28,
						strokeWidth: 3
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(TouchBtn, {
					control: "right",
					label: t.mobile.right,
					onInput,
					className: "w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl bg-[#FBF3D5] border-[3px] border-[#2C1A12] shadow-[0_4px_0_#2C1A12] flex items-center justify-center text-[#2C1A12]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, {
						size: 34,
						strokeWidth: 3
					})
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "pointer-events-auto flex items-end gap-2.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs(TouchBtn, {
				control: "action",
				label: t.mobile.action,
				haptic: true,
				onInput,
				className: "w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#F48C25] border-[3px] border-[#2C1A12] shadow-[0_4px_0_#2C1A12] flex flex-col items-center justify-center text-[#2C1A12]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CitrusSvg, {
					kind: "pineapple",
					size: 28
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "font-display text-xs font-bold leading-none mt-0.5",
					children: "xD"
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs(TouchBtn, {
				control: "jump",
				label: t.mobile.jump,
				haptic: true,
				onInput,
				className: "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-full bg-[#82BFA8] border-[3px] border-[#2C1A12] shadow-[0_4px_0_#2C1A12] flex flex-col items-center justify-center text-[#2C1A12]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowBigUp, {
					size: 30,
					strokeWidth: 2.8
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "font-display text-[11px] font-bold leading-none",
					children: t.mobile.jump
				})]
			})]
		})]
	});
});
// src/components/LanguageToggle.tsx
function PolandFlagSvg() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 24 16",
		className: "w-6 h-4 rounded-[3px] block shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				width: "24",
				height: "8",
				y: "0",
				fill: "#FFFFFF"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				width: "24",
				height: "8",
				y: "8",
				fill: "#DC143C"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "0.35",
				y: "0.35",
				width: "23.3",
				height: "15.3",
				rx: "2.2",
				fill: "none",
				stroke: "rgba(44,26,18,0.35)",
				strokeWidth: "0.7"
			})
		]
	});
}
function UkFlagSvg() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 24 16",
		className: "w-6 h-4 rounded-[3px] block shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				width: "24",
				height: "16",
				fill: "#012169"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M0,0 L24,16 M24,0 L0,16",
				stroke: "#FFFFFF",
				strokeWidth: "3.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M0,0 L24,16 M24,0 L0,16",
				stroke: "#C8102E",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M12,0 L12,16 M0,8 L24,8",
				stroke: "#FFFFFF",
				strokeWidth: "4.6"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M12,0 L12,16 M0,8 L24,8",
				stroke: "#C8102E",
				strokeWidth: "2.6"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "0.35",
				y: "0.35",
				width: "23.3",
				height: "15.3",
				rx: "2.2",
				fill: "none",
				stroke: "rgba(44,26,18,0.35)",
				strokeWidth: "0.7"
			})
		]
	});
}
function LanguageToggle({ lang, onChange, variant = "floating" }) {
	const t = UI_TEXT[lang];
	const containerClass = variant === "card" ? "inline-flex items-center gap-1 p-1 rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12]" : "flex items-center gap-1 p-1 rounded-2xl bg-[#1F1510]/78 border border-[#FFF3C4]/35 shadow-[0_4px_14px_rgba(0,0,0,0.38)]";
	const btnClass = (active) => variant === "card" ? `p-1 rounded-lg cursor-pointer transition-all flex items-center justify-center ${active ? "bg-[#FFD84D] ring-2 ring-[#2C1A12] scale-105" : "opacity-55 hover:opacity-100"}` : `p-1.5 [@media(max-height:520px)]:p-1 rounded-xl cursor-pointer transition-all flex items-center justify-center ${active ? "bg-[#FFD84D] shadow-[0_0_0_1.5px_#2C1A12] scale-105" : "opacity-65 hover:opacity-100 hover:bg-white/10"}`;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: containerClass,
		role: "group",
		"aria-label": t.languageSwitchAria,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			onClick: () => onChange("pl"),
			"aria-label": t.switchToPolish,
			"aria-pressed": lang === "pl",
			"data-lang": "pl",
			className: btnClass(lang === "pl"),
			children: /* @__PURE__ */ import_jsx_runtime.jsx(PolandFlagSvg, {})
		}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			onClick: () => onChange("en"),
			"aria-label": t.switchToEnglish,
			"aria-pressed": lang === "en",
			"data-lang": "en",
			className: btnClass(lang === "en"),
			children: /* @__PURE__ */ import_jsx_runtime.jsx(UkFlagSvg, {})
		})]
	});
}
// src/components/StatusModal.tsx
function StatusModal({ lang, onLanguageChange, hud, canSaveScore, scoreSaved, onSaveScore, onOpenHighScores, onEquipSkin, onToggleMusic, onRedeemCode, onResume, onRestart, onNextLevel, onTitle, isBtGuest = false }) {
	const t = UI_TEXT[lang];
	const [nameInput, setNameInput] = import_react.useState("");
	const [codeInput, setCodeInput] = import_react.useState("");
	const [codeStatus, setCodeStatus] = import_react.useState("idle");
	const [equipped, setEquipped] = import_react.useState(false);
	const isPause = hud.phase === "paused";
	const isVictory = hud.phase === "victory";
	const mainSkin = hud.players[0]?.skin ?? "scarf";
	const unlockedSkinDef = isVictory && hud.newlyUnlockedSkin ? SKINS[hud.newlyUnlockedSkin] : null;
	import_react.useEffect(() => {
		setEquipped(false);
		setCodeStatus("idle");
	}, [hud.newlyUnlockedSkin, hud.phase]);
	const handleCodeSubmit = (e) => {
		e.preventDefault();
		if (!onRedeemCode || !codeInput.trim()) return;
		if (onRedeemCode(codeInput)) {
			setCodeInput("");
			setCodeStatus("ok");
		} else setCodeStatus("error");
	};
	const handleSave = (e) => {
		e.preventDefault();
		onSaveScore(nameInput.trim() || t.status.defaultName);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-20 flex items-center justify-center p-2 sm:p-4 bg-[#2C1A12]/45",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "dialog",
			"aria-modal": "true",
			className: "card-ink relative rounded-3xl w-full max-w-[420px] max-h-[94dvh] overflow-y-auto p-4 sm:p-6 [@media(max-height:520px)]:p-3 flex flex-col items-center gap-2.5 sm:gap-3.5 [@media(max-height:520px)]:gap-1.5 text-center",
			children: [
				isPause && onLanguageChange && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "absolute top-3 right-3 [@media(max-height:520px)]:top-2 [@media(max-height:520px)]:right-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(LanguageToggle, {
						lang,
						onChange: onLanguageChange,
						variant: "card"
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "[@media(max-height:520px)]:scale-75 [@media(max-height:520px)]:-my-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(CapybaraAvatar, {
						skin: mainSkin,
						size: 60
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "font-display text-2xl sm:text-3xl [@media(max-height:520px)]:text-xl font-bold text-[#2C1A12]",
					children: isPause ? t.status.pause : isVictory ? t.status.victory : t.status.defeat
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs sm:text-sm font-semibold text-[#5C3C2D] mt-0.5 [@media(max-height:520px)]:mt-0",
					children: [
						hud.levelCode,
						" · ",
						getLevelName(hud.levelName, lang)
					]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] font-bold text-[#5C3C2D] uppercase",
								children: t.status.score
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-display text-lg font-bold text-[#2C1A12] tabular-nums",
								children: hud.totalScore
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] font-bold text-[#5C3C2D] uppercase",
								children: isVictory ? t.status.time : t.status.progress
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-display text-lg font-bold text-[#2C1A12] tabular-nums",
								children: isVictory ? `${Math.round(hud.elapsed)}s` : `${hud.progressPct}%`
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] font-bold text-[#5C3C2D] uppercase",
								children: t.status.record
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-display text-lg font-bold text-[#2C1A12] tabular-nums",
								children: hud.bestScore
							})]
						})
					]
				}),
				unlockedSkinDef && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full rounded-2xl bg-[#FFE99E] border-2 border-[#2C1A12] px-3 py-2 flex items-center justify-between gap-2 text-left",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] p-0.5",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(CapybaraAvatar, {
								skin: unlockedSkinDef.id,
								size: 40
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1 text-[10px] font-bold uppercase text-[#8A4A12]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { size: 11 }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.status.newSkinUnlocked })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "font-display text-sm font-bold text-[#2C1A12] truncate",
									children: getSkinName(unlockedSkinDef.id, unlockedSkinDef.name, lang)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] font-semibold text-[#5C3C2D] truncate",
									children: getSkinPerk(unlockedSkinDef.id, unlockedSkinDef.perkLabel, lang)
								})
							]
						})]
					}), onEquipSkin && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						disabled: equipped,
						onClick: () => {
							onEquipSkin(unlockedSkinDef.id);
							setEquipped(true);
						},
						className: `btn-ink shrink-0 rounded-xl px-3 py-1.5 font-display text-xs font-bold text-[#2C1A12] whitespace-nowrap ${equipped ? "bg-[#82BFA8] cursor-default" : "bg-[#F48C25] hover:bg-[#FF9C38] cursor-pointer"}`,
						children: equipped ? t.status.equipped : t.status.equip
					})]
				}),
				hud.cheatMode && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "w-full rounded-xl bg-[#FFF3CD] border-2 border-[#B37313] px-3 py-1.5 text-xs font-display font-bold text-[#6E450A]",
					children: t.status.cheatActive
				}),
				!isPause && !hud.cheatMode && canSaveScore && !scoreSaved && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSave,
					className: "w-full flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						value: nameInput,
						onChange: (e) => setNameInput(e.target.value),
						maxLength: 16,
						placeholder: t.status.namePlaceholder,
						"aria-label": t.status.nameAria,
						className: "flex-1 min-w-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] px-3 py-1.5 font-display text-sm font-semibold text-[#2C1A12] outline-none focus:border-[#F48C25]"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						className: "btn-ink rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] px-3.5 py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer whitespace-nowrap",
						children: t.status.save
					})]
				}),
				!isPause && !hud.cheatMode && scoreSaved && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs font-display font-bold text-[#2F7A4D]",
					children: t.status.scoreSaved
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full flex flex-col gap-2 [@media(max-height:520px)]:gap-1.5 pt-1 [@media(max-height:520px)]:pt-0",
					children: [
						isBtGuest && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-full rounded-xl bg-[#1B2B40]/90 border-2 border-[#62B6FF]/60 px-3 py-1.5 text-xs font-display font-bold text-[#CFEAFF]",
							children: t.bt.guestControlsNote
						}),
						isPause ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
							!isBtGuest && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onResume,
								className: "btn-ink w-full rounded-xl bg-[#82BFA8] hover:bg-[#93CEB8] py-2.5 [@media(max-height:520px)]:py-1.5 font-display text-lg [@media(max-height:520px)]:text-base font-bold text-[#2C1A12] cursor-pointer",
								children: t.status.resume
							}),
							onToggleMusic && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onToggleMusic,
								"aria-pressed": hud.musicEnabled,
								className: `btn-ink w-full rounded-xl py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer flex items-center justify-center gap-1.5 ${hud.musicEnabled ? "bg-[#FFE59E]" : "bg-[#E7D8B4]"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Music, { size: 15 }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: hud.musicEnabled ? t.status.musicStatusOn : t.status.musicStatusOff })]
							}),
							!isBtGuest && onRedeemCode && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "w-full flex flex-col gap-1 pt-0.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
										onSubmit: handleCodeSubmit,
										className: "w-full flex items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "text",
											value: codeInput,
											onChange: (e) => {
												setCodeInput(e.target.value);
												if (codeStatus !== "idle") setCodeStatus("idle");
											},
											maxLength: 24,
											placeholder: t.status.codePlaceholder,
											"aria-label": t.status.codeAria,
											autoComplete: "off",
											className: "flex-1 min-w-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] px-3 py-1.5 font-display text-sm font-semibold text-[#2C1A12] outline-none focus:border-[#F48C25]"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "submit",
											className: "btn-ink shrink-0 rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] px-3.5 py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer whitespace-nowrap",
											children: "OK"
										})]
									}),
									codeStatus === "ok" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[11px] font-display font-bold text-[#2F7A4D]",
										children: t.status.codeOk
									}),
									codeStatus === "error" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[11px] font-display font-bold text-[#B83227]",
										children: t.status.codeError
									})
								]
							})
						] }) : isBtGuest ? null : isVictory ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"data-start": "true",
							onClick: onNextLevel,
							className: "btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2.5 font-display text-lg font-bold text-[#2C1A12] cursor-pointer",
							children: t.status.nextLevel
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"data-start": "true",
							onClick: onRestart,
							className: "btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2.5 font-display text-lg font-bold text-[#2C1A12] cursor-pointer",
							children: t.status.tryAgain
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `grid ${isBtGuest ? "grid-cols-2" : "grid-cols-3"} gap-2`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: onOpenHighScores,
									className: "btn-ink rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer flex items-center justify-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { size: 14 }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.status.scores })]
								}),
								!isBtGuest && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: onRestart,
									className: "btn-ink rounded-xl bg-[#FBF3D5] hover:bg-[#F5E7B8] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer",
									children: t.status.restart
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: onTitle,
									className: "btn-ink rounded-xl bg-[#FBF3D5] hover:bg-[#F5E7B8] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer",
									children: t.status.menu
								})
							]
						})
					]
				})
			]
		})
	});
}
// src/game/levels.ts
function makeGrid(cols, rows) {
	return Array.from({ length: rows }, () => Array.from({ length: cols }, () => "empty"));
}
function fillRect(tiles, c1, r1, c2, r2, tile) {
	for (let r = Math.max(0, r1); r <= Math.min(tiles.length - 1, r2); r++) for (let c = Math.max(0, c1); c <= Math.min(tiles[0].length - 1, c2); c++) tiles[r][c] = tile;
}
function buildMeadowLevel() {
	const cols = 96;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 24, 12, "ground");
	fillRect(tiles, 0, 13, 24, 15, "dirt");
	fillRect(tiles, 27, 12, 46, 12, "ground");
	fillRect(tiles, 27, 13, 46, 15, "dirt");
	fillRect(tiles, 40, 10, 46, 10, "ground");
	fillRect(tiles, 40, 11, 46, 11, "dirt");
	fillRect(tiles, 47, 13, 51, 15, "water");
	fillRect(tiles, 47, 12, 51, 12, "empty");
	fillRect(tiles, 48, 10, 50, 10, "platform");
	fillRect(tiles, 52, 12, 72, 12, "ground");
	fillRect(tiles, 52, 13, 72, 15, "dirt");
	fillRect(tiles, 79, 12, 95, 12, "ground");
	fillRect(tiles, 79, 13, 95, 15, "dirt");
	tiles[8][9] = "brick";
	tiles[8][10] = "citrusBlock";
	tiles[8][11] = "brick";
	tiles[8][17] = "citrusBlock";
	tiles[7][22] = "platform";
	tiles[7][23] = "platform";
	tiles[7][24] = "platform";
	tiles[11][31] = "crate";
	tiles[10][31] = "crate";
	tiles[11][32] = "crate";
	tiles[8][34] = "brick";
	tiles[8][35] = "pow";
	tiles[8][36] = "citrusBlock";
	tiles[8][37] = "brick";
	fillRect(tiles, 55, 8, 60, 8, "platform");
	tiles[5][57] = "citrusBlock";
	tiles[5][58] = "brick";
	fillRect(tiles, 82, 10, 82, 11, "brick");
	tiles[9][66] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 95, 0, 95, 11, "stone");
	const coins = [];
	for (let c = 13; c <= 16; c++) coins.push({
		col: c,
		row: 10
	});
	coins.push({
		col: 25,
		row: 9,
		kind: "cherry"
	});
	coins.push({
		col: 26,
		row: 9,
		kind: "cherry"
	});
	for (let c = 28; c <= 30; c++) coins.push({
		col: c,
		row: 10
	});
	for (let c = 41; c <= 45; c++) coins.push({
		col: c,
		row: 8
	});
	coins.push({
		col: 49,
		row: 8,
		kind: "cherry"
	});
	for (let c = 56; c <= 59; c++) coins.push({
		col: c,
		row: 6
	});
	for (let c = 74; c <= 77; c++) coins.push({
		col: c,
		row: 9
	});
	coins.push({
		col: 84,
		row: 10,
		kind: "cherry"
	});
	return {
		id: 0,
		code: "1-1",
		name: "Słoneczna Łąka",
		theme: "meadow",
		description: "Zrywaj rzepy z trawy, wypróbuj ananasowe strzały i poznaj świat kapibar.",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 90,
			row: 10
		},
		tufts: [
			{
				col: 7,
				row: 11,
				content: "turnip"
			},
			{
				col: 15,
				row: 11,
				content: "pineapple"
			},
			{
				col: 21,
				row: 11,
				content: "coin"
			},
			{
				col: 29,
				row: 11,
				content: "turnip"
			},
			{
				col: 38,
				row: 11,
				content: "jump"
			},
			{
				col: 44,
				row: 9,
				content: "heart"
			},
			{
				col: 54,
				row: 11,
				content: "turnip"
			},
			{
				col: 62,
				row: 11,
				content: "shield"
			},
			{
				col: 69,
				row: 11,
				content: "pineapple"
			},
			{
				col: 81,
				row: 11,
				content: "turnip"
			}
		],
		rewards: [
			{
				col: 10,
				row: 8,
				content: "pineapple"
			},
			{
				col: 17,
				row: 8,
				content: "jump"
			},
			{
				col: 36,
				row: 8,
				content: "shield"
			},
			{
				col: 57,
				row: 5,
				content: "heart"
			},
			{
				col: 66,
				row: 9,
				content: "pineapple"
			}
		],
		coins,
		pickups: [{
			col: 12,
			row: 11,
			kind: "pineapple"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 16,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "burbaczek",
				col: 21,
				row: 11,
				patrolRange: 2.5
			},
			{
				kind: "hopper",
				col: 34,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "burbaczek",
				col: 43,
				row: 9,
				patrolRange: 2.5
			},
			{
				kind: "swooper",
				col: 50,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "burbaczek",
				col: 58,
				row: 11,
				patrolRange: 4
			},
			{
				kind: "spitter",
				col: 68,
				row: 11,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 85,
				row: 11,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 73,
			row: 11,
			endCol: 76,
			endRow: 10,
			widthTiles: 2.5,
			speed: 1.6
		}],
		hasBoss: false
	};
}
function buildDesertLevel() {
	const cols = 100;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 20, 12, "sand");
	fillRect(tiles, 0, 13, 20, 15, "dirt");
	fillRect(tiles, 22, 11, 32, 15, "sand");
	fillRect(tiles, 26, 9, 30, 9, "platform");
	fillRect(tiles, 33, 13, 45, 15, "lava");
	fillRect(tiles, 36, 10, 38, 10, "platform");
	fillRect(tiles, 41, 10, 43, 10, "platform");
	fillRect(tiles, 46, 12, 66, 15, "sand");
	fillRect(tiles, 52, 10, 60, 11, "sand");
	fillRect(tiles, 55, 8, 57, 9, "brick");
	fillRect(tiles, 69, 11, 71, 15, "sand");
	fillRect(tiles, 74, 9, 76, 15, "sand");
	fillRect(tiles, 79, 11, 82, 15, "sand");
	fillRect(tiles, 84, 12, 99, 12, "sand");
	fillRect(tiles, 84, 13, 99, 15, "dirt");
	tiles[8][10] = "citrusBlock";
	tiles[8][11] = "brick";
	tiles[8][12] = "citrusBlock";
	tiles[6][28] = "pow";
	tiles[5][56] = "citrusBlock";
	tiles[8][87] = "citrusBlock";
	fillRect(tiles, 16, 10, 17, 11, "crate");
	fillRect(tiles, 63, 10, 64, 11, "crate");
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 99, 0, 99, 11, "stone");
	const coins = [];
	for (let c = 13; c <= 15; c++) coins.push({
		col: c,
		row: 10
	});
	coins.push({
		col: 28,
		row: 8,
		kind: "cherry"
	});
	for (let c = 35; c <= 43; c += 2) coins.push({
		col: c,
		row: 13
	});
	for (let c = 53; c <= 59; c++) coins.push({
		col: c,
		row: 6
	});
	coins.push({
		col: 70,
		row: 9,
		kind: "cherry"
	});
	coins.push({
		col: 75,
		row: 7,
		kind: "cherry"
	});
	coins.push({
		col: 80,
		row: 9,
		kind: "cherry"
	});
	return {
		id: 1,
		code: "1-2",
		name: "Cytrusowa Pustynia",
		theme: "desert",
		description: "Ciepłe wydmy, lawowa oaza i strzelce pestkowe. Idealne miejsce na testy cytrusów!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 94,
			row: 10
		},
		tufts: [
			{
				col: 8,
				row: 11,
				content: "turnip"
			},
			{
				col: 19,
				row: 11,
				content: "pineapple"
			},
			{
				col: 24,
				row: 10,
				content: "turnip"
			},
			{
				col: 31,
				row: 10,
				content: "lava"
			},
			{
				col: 48,
				row: 11,
				content: "jump"
			},
			{
				col: 56,
				row: 7,
				content: "heart"
			},
			{
				col: 65,
				row: 11,
				content: "shield"
			},
			{
				col: 86,
				row: 11,
				content: "pineapple"
			}
		],
		rewards: [
			{
				col: 10,
				row: 8,
				content: "jump"
			},
			{
				col: 12,
				row: 8,
				content: "pineapple"
			},
			{
				col: 56,
				row: 5,
				content: "shield"
			},
			{
				col: 87,
				row: 8,
				content: "heart"
			}
		],
		coins,
		pickups: [{
			col: 32,
			row: 9,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 13,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 29,
				row: 10,
				patrolRange: 2
			},
			{
				kind: "swooper",
				col: 39,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "lavaFrog",
				col: 42,
				row: 12,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 50,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 58,
				row: 9,
				patrolRange: 2
			},
			{
				kind: "swooper",
				col: 73,
				row: 7,
				patrolRange: 6
			},
			{
				kind: "burbaczek",
				col: 89,
				row: 11,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 66,
			row: 10,
			endCol: 68,
			endRow: 10,
			widthTiles: 2,
			speed: 1.5
		}],
		hasBoss: false
	};
}
function buildVolcanoLevel() {
	const cols = 104;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 11, 14, 15, "stone");
	fillRect(tiles, 15, 11, 44, 15, "lava");
	fillRect(tiles, 19, 8, 22, 8, "platform");
	fillRect(tiles, 28, 7, 32, 7, "platform");
	fillRect(tiles, 37, 8, 40, 8, "platform");
	fillRect(tiles, 45, 10, 56, 15, "stone");
	tiles[7][49] = "citrusBlock";
	tiles[7][51] = "pow";
	tiles[7][53] = "citrusBlock";
	fillRect(tiles, 57, 10, 85, 15, "lava");
	fillRect(tiles, 62, 8, 65, 8, "stone");
	fillRect(tiles, 71, 6, 74, 6, "platform");
	fillRect(tiles, 78, 8, 81, 8, "stone");
	fillRect(tiles, 86, 10, 103, 15, "stone");
	tiles[7][9] = "citrusBlock";
	tiles[7][11] = "citrusBlock";
	tiles[5][63] = "brick";
	tiles[5][64] = "citrusBlock";
	tiles[9][92] = "crate";
	tiles[8][92] = "crate";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 103, 0, 103, 10, "stone");
	const coins = [];
	for (let c = 17; c <= 42; c += 2) coins.push({
		col: c,
		row: c % 4 === 1 ? 12 : 13
	});
	coins.push({
		col: 30,
		row: 5,
		kind: "cherry"
	});
	for (let c = 59; c <= 83; c += 2) coins.push({
		col: c,
		row: 12 + c % 2
	});
	coins.push({
		col: 64,
		row: 4,
		kind: "cherry"
	});
	coins.push({
		col: 72,
		row: 4,
		kind: "cherry"
	});
	coins.push({
		col: 79,
		row: 6,
		kind: "cherry"
	});
	coins.push({
		col: 94,
		row: 8,
		kind: "cherry"
	});
	return {
		id: 2,
		code: "1-3",
		name: "Wulkaniczne Termy",
		theme: "volcano",
		description: "Zjedz Mandarynkę Lawy i zanurkuj prosto w gorące termy pełne skarbów!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 9
		},
		spawnP2: {
			col: 5,
			row: 9
		},
		goal: {
			col: 98,
			row: 8
		},
		tufts: [
			{
				col: 7,
				row: 10,
				content: "lava"
			},
			{
				col: 12,
				row: 10,
				content: "pineapple"
			},
			{
				col: 47,
				row: 9,
				content: "lava"
			},
			{
				col: 54,
				row: 9,
				content: "heart"
			},
			{
				col: 88,
				row: 9,
				content: "shield"
			}
		],
		rewards: [
			{
				col: 9,
				row: 7,
				content: "lava"
			},
			{
				col: 11,
				row: 7,
				content: "pineapple"
			},
			{
				col: 49,
				row: 7,
				content: "lava"
			},
			{
				col: 53,
				row: 7,
				content: "jump"
			},
			{
				col: 64,
				row: 5,
				content: "heart"
			}
		],
		coins,
		pickups: [
			{
				col: 10,
				row: 10,
				kind: "lava"
			},
			{
				col: 13,
				row: 10,
				kind: "lava"
			},
			{
				col: 50,
				row: 9,
				kind: "lava"
			}
		],
		enemies: [
			{
				kind: "lavaFrog",
				col: 21,
				row: 10,
				patrolRange: 3
			},
			{
				kind: "swooper",
				col: 29,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "lavaFrog",
				col: 36,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "burbaczek",
				col: 48,
				row: 9,
				patrolRange: 2.5
			},
			{
				kind: "lavaFrog",
				col: 62,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "lavaFrog",
				col: 72,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "spitter",
				col: 80,
				row: 7,
				patrolRange: 1.5
			},
			{
				kind: "hopper",
				col: 90,
				row: 9,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 23,
			row: 9,
			endCol: 27,
			endRow: 9,
			widthTiles: 2.5,
			speed: 1.5
		}, {
			col: 66,
			row: 9,
			endCol: 70,
			endRow: 8,
			widthTiles: 2.5,
			speed: 1.7
		}],
		hasBoss: false
	};
}
function buildFortressLevel() {
	const cols = 96;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 16, 15, "castle");
	fillRect(tiles, 17, 13, 30, 15, "lava");
	fillRect(tiles, 19, 10, 22, 10, "platform");
	fillRect(tiles, 25, 9, 28, 9, "platform");
	fillRect(tiles, 31, 12, 54, 15, "castle");
	fillRect(tiles, 36, 9, 41, 9, "platform");
	fillRect(tiles, 44, 7, 49, 7, "platform");
	tiles[9][33] = "citrusBlock";
	tiles[4][46] = "pow";
	tiles[4][47] = "citrusBlock";
	fillRect(tiles, 55, 13, 62, 15, "lava");
	fillRect(tiles, 57, 10, 60, 10, "platform");
	fillRect(tiles, 63, 12, 95, 15, "castle");
	fillRect(tiles, 64, 8, 68, 8, "platform");
	fillRect(tiles, 80, 8, 84, 8, "platform");
	tiles[5][72] = "citrusBlock";
	tiles[5][76] = "citrusBlock";
	tiles[9][71] = "brick";
	tiles[9][74] = "brick";
	tiles[9][77] = "brick";
	fillRect(tiles, 0, 0, 0, 15, "castle");
	fillRect(tiles, 95, 0, 95, 11, "castle");
	const coins = [];
	for (let c = 19; c <= 29; c += 2) coins.push({
		col: c,
		row: 12
	});
	for (let c = 37; c <= 40; c++) coins.push({
		col: c,
		row: 7
	});
	for (let c = 45; c <= 48; c++) coins.push({
		col: c,
		row: 5,
		kind: "cherry"
	});
	coins.push({
		col: 68,
		row: 6,
		kind: "cherry"
	});
	coins.push({
		col: 81,
		row: 6,
		kind: "cherry"
	});
	return {
		id: 3,
		code: "1-4",
		name: "Zamek Ananasowego Króla",
		theme: "fortress",
		description: "Pokonaj Zszywańca za pomocą rzep i ananasowych pocisków!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 91,
			row: 10
		},
		tufts: [
			{
				col: 8,
				row: 11,
				content: "pineapple"
			},
			{
				col: 13,
				row: 11,
				content: "lava"
			},
			{
				col: 34,
				row: 11,
				content: "turnip"
			},
			{
				col: 51,
				row: 11,
				content: "shield"
			},
			{
				col: 65,
				row: 11,
				content: "turnip"
			},
			{
				col: 73,
				row: 11,
				content: "pineapple"
			},
			{
				col: 84,
				row: 11,
				content: "turnip"
			}
		],
		rewards: [
			{
				col: 33,
				row: 9,
				content: "pineapple"
			},
			{
				col: 47,
				row: 4,
				content: "heart"
			},
			{
				col: 72,
				row: 5,
				content: "shield"
			},
			{
				col: 76,
				row: 5,
				content: "pineapple"
			}
		],
		coins,
		pickups: [{
			col: 10,
			row: 11,
			kind: "pineapple"
		}, {
			col: 15,
			row: 11,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 11,
				row: 11,
				patrolRange: 2.5
			},
			{
				kind: "lavaFrog",
				col: 23,
				row: 12,
				patrolRange: 3
			},
			{
				kind: "hopper",
				col: 39,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 49,
				row: 6,
				patrolRange: 2
			},
			{
				kind: "swooper",
				col: 58,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "boss",
				col: 82,
				row: 9,
				patrolRange: 6
			}
		],
		movingPlatforms: [],
		hasBoss: true,
		bossId: "patchwork",
		bossArenaStartCol: 63
	};
}
function buildSkyLevel() {
	const cols = 98;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 11, 14, 15, "ground");
	fillRect(tiles, 18, 9, 24, 9, "platform");
	fillRect(tiles, 28, 7, 35, 7, "platform");
	fillRect(tiles, 39, 9, 46, 9, "platform");
	fillRect(tiles, 50, 10, 62, 15, "ground");
	fillRect(tiles, 54, 7, 58, 7, "platform");
	tiles[4][56] = "citrusBlock";
	fillRect(tiles, 66, 8, 71, 8, "platform");
	fillRect(tiles, 75, 6, 80, 6, "platform");
	fillRect(tiles, 83, 10, 97, 15, "ground");
	tiles[8][9] = "citrusBlock";
	tiles[8][10] = "brick";
	tiles[8][11] = "citrusBlock";
	tiles[6][52] = "pow";
	tiles[7][88] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 97, 0, 97, 10, "stone");
	const coins = [];
	for (let c = 19; c <= 23; c++) coins.push({
		col: c,
		row: 7
	});
	for (let c = 29; c <= 34; c++) coins.push({
		col: c,
		row: 5,
		kind: c % 2 === 0 ? "cherry" : "coin"
	});
	for (let c = 40; c <= 45; c++) coins.push({
		col: c,
		row: 7
	});
	for (let c = 67; c <= 70; c++) coins.push({
		col: c,
		row: 6
	});
	for (let c = 76; c <= 79; c++) coins.push({
		col: c,
		row: 4,
		kind: "cherry"
	});
	return {
		id: 4,
		code: "2-1",
		name: "Błękitne Chmury",
		theme: "sky",
		description: "Wysokie chmury, długie skoki i Pomarańcza Skoku!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 9
		},
		spawnP2: {
			col: 5,
			row: 9
		},
		goal: {
			col: 92,
			row: 8
		},
		tufts: [
			{
				col: 7,
				row: 10,
				content: "jump"
			},
			{
				col: 12,
				row: 10,
				content: "turnip"
			},
			{
				col: 55,
				row: 9,
				content: "pineapple"
			},
			{
				col: 60,
				row: 9,
				content: "heart"
			},
			{
				col: 85,
				row: 9,
				content: "shield"
			}
		],
		rewards: [
			{
				col: 9,
				row: 8,
				content: "jump"
			},
			{
				col: 11,
				row: 8,
				content: "pineapple"
			},
			{
				col: 56,
				row: 4,
				content: "heart"
			},
			{
				col: 88,
				row: 7,
				content: "jump"
			}
		],
		coins,
		pickups: [{
			col: 13,
			row: 10,
			kind: "jump"
		}],
		enemies: [
			{
				kind: "swooper",
				col: 22,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 36,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "burbaczek",
				col: 53,
				row: 9,
				patrolRange: 3
			},
			{
				kind: "hopper",
				col: 59,
				row: 9,
				patrolRange: 2.5
			},
			{
				kind: "swooper",
				col: 73,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "burbaczek",
				col: 87,
				row: 9,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 46,
			row: 9,
			endCol: 49,
			endRow: 8,
			widthTiles: 2,
			speed: 1.5
		}],
		hasBoss: false
	};
}
function buildForestLevel() {
	const cols = 102;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 26, 15, "ground");
	fillRect(tiles, 12, 9, 17, 9, "platform");
	fillRect(tiles, 18, 6, 23, 6, "platform");
	fillRect(tiles, 27, 13, 35, 15, "water");
	fillRect(tiles, 30, 10, 32, 10, "platform");
	fillRect(tiles, 36, 12, 66, 15, "ground");
	fillRect(tiles, 41, 9, 49, 11, "dirt");
	fillRect(tiles, 41, 9, 49, 9, "ground");
	fillRect(tiles, 55, 8, 61, 8, "platform");
	tiles[5][58] = "citrusBlock";
	tiles[5][59] = "pow";
	fillRect(tiles, 69, 12, 101, 15, "ground");
	fillRect(tiles, 76, 10, 77, 11, "crate");
	fillRect(tiles, 82, 9, 86, 9, "platform");
	tiles[8][9] = "citrusBlock";
	tiles[8][10] = "brick";
	tiles[8][11] = "citrusBlock";
	tiles[8][91] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 101, 0, 101, 11, "stone");
	const coins = [];
	for (let c = 13; c <= 16; c++) coins.push({
		col: c,
		row: 7
	});
	for (let c = 19; c <= 22; c++) coins.push({
		col: c,
		row: 4,
		kind: "cherry"
	});
	for (let c = 42; c <= 48; c++) coins.push({
		col: c,
		row: 7
	});
	for (let c = 56; c <= 60; c++) coins.push({
		col: c,
		row: 6
	});
	for (let c = 83; c <= 85; c++) coins.push({
		col: c,
		row: 7,
		kind: "cherry"
	});
	return {
		id: 5,
		code: "2-2",
		name: "Bambusowy Las",
		theme: "forest",
		description: "Zielone tarasy, leśny potok i mnóstwo rzep oraz wiśni!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 96,
			row: 10
		},
		tufts: [
			{
				col: 7,
				row: 11,
				content: "pineapple"
			},
			{
				col: 15,
				row: 11,
				content: "turnip"
			},
			{
				col: 24,
				row: 11,
				content: "jump"
			},
			{
				col: 38,
				row: 11,
				content: "turnip"
			},
			{
				col: 45,
				row: 8,
				content: "heart"
			},
			{
				col: 64,
				row: 11,
				content: "shield"
			},
			{
				col: 74,
				row: 11,
				content: "pineapple"
			},
			{
				col: 89,
				row: 11,
				content: "turnip"
			}
		],
		rewards: [
			{
				col: 9,
				row: 8,
				content: "pineapple"
			},
			{
				col: 11,
				row: 8,
				content: "shield"
			},
			{
				col: 58,
				row: 5,
				content: "jump"
			},
			{
				col: 91,
				row: 8,
				content: "heart"
			}
		],
		coins,
		pickups: [{
			col: 10,
			row: 11,
			kind: "pineapple"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 16,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 22,
				row: 5,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 44,
				row: 8,
				patrolRange: 3
			},
			{
				kind: "burbaczek",
				col: 54,
				row: 11,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 67,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "spitter",
				col: 84,
				row: 8,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 90,
				row: 11,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 28,
			row: 8,
			endCol: 34,
			endRow: 8,
			widthTiles: 2.5,
			speed: 1.4
		}],
		hasBoss: false
	};
}
function buildCanyonLevel() {
	const cols = 104;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 18, 15, "sand");
	fillRect(tiles, 21, 10, 26, 15, "sand");
	fillRect(tiles, 29, 8, 34, 15, "sand");
	fillRect(tiles, 37, 11, 45, 15, "sand");
	fillRect(tiles, 46, 13, 61, 15, "lava");
	fillRect(tiles, 49, 9, 52, 9, "platform");
	fillRect(tiles, 55, 8, 58, 8, "platform");
	fillRect(tiles, 62, 12, 82, 15, "sand");
	fillRect(tiles, 68, 9, 75, 9, "crate");
	fillRect(tiles, 86, 11, 103, 15, "sand");
	tiles[8][10] = "citrusBlock";
	tiles[8][12] = "citrusBlock";
	tiles[5][31] = "citrusBlock";
	tiles[6][71] = "pow";
	tiles[7][91] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 103, 0, 103, 10, "stone");
	const coins = [];
	for (let c = 22; c <= 25; c++) coins.push({
		col: c,
		row: 8
	});
	for (let c = 30; c <= 33; c++) coins.push({
		col: c,
		row: 6,
		kind: "cherry"
	});
	for (let c = 48; c <= 59; c += 2) coins.push({
		col: c,
		row: 13
	});
	for (let c = 69; c <= 74; c++) coins.push({
		col: c,
		row: 7
	});
	return {
		id: 6,
		code: "2-3",
		name: "Kaktusowy Kanion",
		theme: "desert",
		description: "Skaliste przepaście, lawowy wąwóz i skrzynie do rozbicia ananasami!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 98,
			row: 9
		},
		tufts: [
			{
				col: 8,
				row: 11,
				content: "jump"
			},
			{
				col: 15,
				row: 11,
				content: "pineapple"
			},
			{
				col: 41,
				row: 10,
				content: "lava"
			},
			{
				col: 64,
				row: 11,
				content: "shield"
			},
			{
				col: 78,
				row: 11,
				content: "turnip"
			},
			{
				col: 88,
				row: 10,
				content: "heart"
			}
		],
		rewards: [
			{
				col: 10,
				row: 8,
				content: "pineapple"
			},
			{
				col: 12,
				row: 8,
				content: "jump"
			},
			{
				col: 31,
				row: 5,
				content: "shield"
			},
			{
				col: 91,
				row: 7,
				content: "pineapple"
			}
		],
		coins,
		pickups: [{
			col: 43,
			row: 10,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 14,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 24,
				row: 9,
				patrolRange: 1.5
			},
			{
				kind: "hopper",
				col: 32,
				row: 7,
				patrolRange: 2
			},
			{
				kind: "lavaFrog",
				col: 52,
				row: 12,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 58,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "burbaczek",
				col: 66,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 79,
				row: 11,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 93,
				row: 10,
				patrolRange: 3
			}
		],
		movingPlatforms: [{
			col: 82,
			row: 10,
			endCol: 85,
			endRow: 10,
			widthTiles: 2,
			speed: 1.5
		}],
		hasBoss: false
	};
}
function buildHotSpringsLevel() {
	const cols = 108;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 11, 12, 15, "stone");
	fillRect(tiles, 13, 11, 50, 15, "lava");
	fillRect(tiles, 18, 8, 22, 8, "platform");
	fillRect(tiles, 29, 7, 34, 7, "stone");
	fillRect(tiles, 41, 8, 45, 8, "platform");
	fillRect(tiles, 51, 10, 62, 15, "stone");
	tiles[7][54] = "citrusBlock";
	tiles[7][56] = "pow";
	tiles[7][58] = "citrusBlock";
	fillRect(tiles, 63, 10, 92, 15, "lava");
	fillRect(tiles, 69, 7, 73, 7, "platform");
	fillRect(tiles, 79, 6, 84, 6, "stone");
	fillRect(tiles, 87, 8, 90, 8, "platform");
	fillRect(tiles, 93, 10, 107, 15, "stone");
	tiles[7][8] = "citrusBlock";
	tiles[7][10] = "citrusBlock";
	tiles[3][81] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "stone");
	fillRect(tiles, 107, 0, 107, 10, "stone");
	const coins = [];
	for (let c = 15; c <= 48; c += 2) coins.push({
		col: c,
		row: c % 4 === 1 ? 12 : 13
	});
	for (let c = 65; c <= 90; c += 2) coins.push({
		col: c,
		row: 12 + c % 2
	});
	coins.push({
		col: 31,
		row: 5,
		kind: "cherry"
	});
	coins.push({
		col: 81,
		row: 4,
		kind: "cherry"
	});
	return {
		id: 7,
		code: "2-4",
		name: "Gorące Źródła",
		theme: "volcano",
		description: "Największe lawowe termy pełne zatopionych skarbów dla kapibary z Mandarynką Lawy!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 9
		},
		spawnP2: {
			col: 5,
			row: 9
		},
		goal: {
			col: 102,
			row: 8
		},
		tufts: [
			{
				col: 6,
				row: 10,
				content: "lava"
			},
			{
				col: 11,
				row: 10,
				content: "shield"
			},
			{
				col: 53,
				row: 9,
				content: "lava"
			},
			{
				col: 60,
				row: 9,
				content: "heart"
			},
			{
				col: 95,
				row: 9,
				content: "pineapple"
			}
		],
		rewards: [
			{
				col: 8,
				row: 7,
				content: "lava"
			},
			{
				col: 10,
				row: 7,
				content: "pineapple"
			},
			{
				col: 54,
				row: 7,
				content: "lava"
			},
			{
				col: 58,
				row: 7,
				content: "jump"
			},
			{
				col: 81,
				row: 3,
				content: "heart"
			}
		],
		coins,
		pickups: [{
			col: 9,
			row: 10,
			kind: "lava"
		}, {
			col: 55,
			row: 9,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "lavaFrog",
				col: 20,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 28,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "lavaFrog",
				col: 38,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "spitter",
				col: 32,
				row: 6,
				patrolRange: 1.5
			},
			{
				kind: "lavaFrog",
				col: 68,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "lavaFrog",
				col: 78,
				row: 10,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 85,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "hopper",
				col: 98,
				row: 9,
				patrolRange: 2.5
			}
		],
		movingPlatforms: [{
			col: 24,
			row: 9,
			endCol: 28,
			endRow: 8,
			widthTiles: 2.5,
			speed: 1.6
		}, {
			col: 74,
			row: 8,
			endCol: 78,
			endRow: 7,
			widthTiles: 2.5,
			speed: 1.7
		}],
		hasBoss: false
	};
}
function buildCitadelLevel() {
	const cols = 100;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 16, 15, "castle");
	fillRect(tiles, 17, 13, 28, 15, "lava");
	fillRect(tiles, 19, 10, 22, 10, "platform");
	fillRect(tiles, 24, 7, 27, 7, "platform");
	fillRect(tiles, 29, 11, 48, 15, "castle");
	fillRect(tiles, 34, 8, 42, 8, "platform");
	tiles[5][38] = "pow";
	tiles[5][39] = "citrusBlock";
	fillRect(tiles, 49, 13, 62, 15, "lava");
	fillRect(tiles, 52, 9, 55, 9, "castle");
	fillRect(tiles, 57, 7, 60, 7, "platform");
	fillRect(tiles, 63, 10, 82, 15, "castle");
	fillRect(tiles, 67, 7, 72, 7, "platform");
	tiles[4][70] = "citrusBlock";
	fillRect(tiles, 76, 9, 77, 9, "crate");
	tiles[8][77] = "crate";
	fillRect(tiles, 79, 9, 80, 9, "crate");
	fillRect(tiles, 85, 11, 99, 15, "castle");
	tiles[8][9] = "citrusBlock";
	tiles[8][12] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "castle");
	fillRect(tiles, 99, 0, 99, 11, "castle");
	const coins = [];
	for (let c = 18; c <= 27; c += 2) coins.push({
		col: c,
		row: 12
	});
	for (let c = 35; c <= 41; c++) coins.push({
		col: c,
		row: 6
	});
	for (let c = 50; c <= 61; c += 2) coins.push({
		col: c,
		row: 12
	});
	for (let c = 68; c <= 71; c++) coins.push({
		col: c,
		row: 5,
		kind: "cherry"
	});
	return {
		id: 8,
		code: "2-5",
		name: "Podniebna Cytadela",
		theme: "sky",
		description: "Wysoka twierdza zawieszona między błękitnym niebem a lawową fosą!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 94,
			row: 9
		},
		tufts: [
			{
				col: 7,
				row: 11,
				content: "pineapple"
			},
			{
				col: 14,
				row: 11,
				content: "lava"
			},
			{
				col: 31,
				row: 10,
				content: "jump"
			},
			{
				col: 45,
				row: 10,
				content: "shield"
			},
			{
				col: 65,
				row: 9,
				content: "turnip"
			},
			{
				col: 88,
				row: 10,
				content: "heart"
			}
		],
		rewards: [
			{
				col: 9,
				row: 8,
				content: "pineapple"
			},
			{
				col: 12,
				row: 8,
				content: "lava"
			},
			{
				col: 39,
				row: 5,
				content: "shield"
			},
			{
				col: 70,
				row: 4,
				content: "heart"
			}
		],
		coins,
		pickups: [{
			col: 11,
			row: 11,
			kind: "jump"
		}, {
			col: 15,
			row: 11,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 11,
				row: 11,
				patrolRange: 2.5
			},
			{
				kind: "lavaFrog",
				col: 22,
				row: 12,
				patrolRange: 3
			},
			{
				kind: "spitter",
				col: 36,
				row: 7,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 44,
				row: 10,
				patrolRange: 3
			},
			{
				kind: "lavaFrog",
				col: 54,
				row: 12,
				patrolRange: 3
			},
			{
				kind: "swooper",
				col: 60,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "spitter",
				col: 70,
				row: 6,
				patrolRange: 2
			},
			{
				kind: "burbaczek",
				col: 90,
				row: 10,
				patrolRange: 2.5
			}
		],
		movingPlatforms: [{
			col: 83,
			row: 9,
			endCol: 85,
			endRow: 9,
			widthTiles: 2,
			speed: 1.5
		}],
		hasBoss: false
	};
}
function buildFinaleLevel() {
	const cols = 98;
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	fillRect(tiles, 0, 12, 18, 15, "castle");
	fillRect(tiles, 19, 13, 38, 15, "lava");
	fillRect(tiles, 22, 9, 26, 9, "platform");
	fillRect(tiles, 30, 8, 35, 8, "platform");
	fillRect(tiles, 39, 12, 58, 15, "castle");
	fillRect(tiles, 44, 8, 53, 8, "platform");
	tiles[5][47] = "pow";
	tiles[5][49] = "citrusBlock";
	fillRect(tiles, 61, 12, 97, 15, "castle");
	fillRect(tiles, 64, 8, 68, 8, "platform");
	fillRect(tiles, 80, 8, 84, 8, "platform");
	tiles[5][72] = "citrusBlock";
	tiles[5][76] = "citrusBlock";
	tiles[9][71] = "brick";
	tiles[9][74] = "brick";
	tiles[9][77] = "brick";
	tiles[8][7] = "citrusBlock";
	tiles[8][10] = "citrusBlock";
	tiles[8][13] = "citrusBlock";
	tiles[8][16] = "citrusBlock";
	fillRect(tiles, 0, 0, 0, 15, "castle");
	fillRect(tiles, 97, 0, 97, 11, "castle");
	const coins = [];
	for (let c = 21; c <= 37; c += 2) coins.push({
		col: c,
		row: 13
	});
	for (let c = 45; c <= 52; c++) coins.push({
		col: c,
		row: 6,
		kind: "cherry"
	});
	coins.push({
		col: 66,
		row: 6,
		kind: "cherry"
	});
	coins.push({
		col: 82,
		row: 6,
		kind: "cherry"
	});
	return {
		id: 9,
		code: "2-6",
		name: "Tron Cytrusowego Króla",
		theme: "fortress",
		description: "Wielki finał! Wszystkie 4 cytrusy, lawowa fosa i starcie z Gargulcem Burzowym!",
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: 92,
			row: 10
		},
		tufts: [
			{
				col: 8,
				row: 11,
				content: "pineapple"
			},
			{
				col: 14,
				row: 11,
				content: "lava"
			},
			{
				col: 42,
				row: 11,
				content: "jump"
			},
			{
				col: 55,
				row: 11,
				content: "shield"
			},
			{
				col: 63,
				row: 11,
				content: "turnip"
			},
			{
				col: 72,
				row: 11,
				content: "pineapple"
			},
			{
				col: 78,
				row: 11,
				content: "turnip"
			},
			{
				col: 87,
				row: 11,
				content: "heart"
			}
		],
		rewards: [
			{
				col: 7,
				row: 8,
				content: "pineapple"
			},
			{
				col: 10,
				row: 8,
				content: "lava"
			},
			{
				col: 13,
				row: 8,
				content: "jump"
			},
			{
				col: 16,
				row: 8,
				content: "shield"
			},
			{
				col: 49,
				row: 5,
				content: "heart"
			},
			{
				col: 72,
				row: 5,
				content: "shield"
			},
			{
				col: 76,
				row: 5,
				content: "pineapple"
			}
		],
		coins,
		pickups: [{
			col: 9,
			row: 11,
			kind: "pineapple"
		}, {
			col: 15,
			row: 11,
			kind: "lava"
		}],
		enemies: [
			{
				kind: "burbaczek",
				col: 12,
				row: 11,
				patrolRange: 2
			},
			{
				kind: "lavaFrog",
				col: 25,
				row: 12,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 33,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "spitter",
				col: 48,
				row: 7,
				patrolRange: 2
			},
			{
				kind: "hopper",
				col: 54,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "boss",
				col: 83,
				row: 9,
				patrolRange: 6
			}
		],
		movingPlatforms: [{
			col: 58,
			row: 10,
			endCol: 60,
			endRow: 10,
			widthTiles: 2,
			speed: 1.6
		}],
		hasBoss: true,
		bossId: "gargoyle",
		bossArenaStartCol: 61
	};
}
function makeRng(seed) {
	let s = seed >>> 0;
	const next = () => {
		s = s + 0x6d2b79f5 >>> 0;
		let t = Math.imul(s ^ s >>> 15, 1 | s);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
	return {
		next,
		int: (min, max) => min + Math.floor(next() * (max - min + 1)),
		pick: (arr) => arr[Math.floor(next() * arr.length)]
	};
}
function isFlyingEnemyKind(k) {
	return k === "swooper" || k === "ghost" || k === "crow" || k === "facelessShadow" || k === "snowOwl" || k === "jellyfish" || k === "gearDrone" || k === "sporeBat" || k === "prismWisp" || k === "ufo" || k === "boss";
}
function isStationaryShooterKind(k) {
	return k === "spitter" || k === "pufferfish" || k === "steamTurret" || k === "astroSlime";
}
function buildExtraLevel(cfg) {
	const parts = cfg.code.split("-").map((n) => parseInt(n, 10) || 1);
	const worldIdx = parts[0] - 1;
	const stageIdx = parts[1] - 1;
	const rng = makeRng(levelSeed(cfg.code, worldIdx * 31 + stageIdx * 7 + cfg.variant * 13 + 17));
	const archetype = (worldIdx * 3 + stageIdx * 5 + cfg.variant) % 8;
	const bossStyle = (worldIdx + stageIdx + cfg.variant) % 4;
	const openStyle = (worldIdx * 2 + stageIdx + rng.int(0, 4)) % 5;
	const cols = cfg.hasBoss ? 96 + rng.int(0, 8) : 92 + rng.int(0, 14);
	const rows = 16;
	const tiles = makeGrid(cols, rows);
	const g = cfg.groundTile;
	const f = cfg.fillTile;
	const hazTile = cfg.hazard === "lava" ? "lava" : cfg.hazard === "water" ? "water" : "empty";
	const hazAlt = cfg.hazard === "lava" ? "lava" : "pineapple";
	const bossArenaStart = cfg.hasBoss ? cols - 34 : cols;
	const midEnd = cfg.hasBoss ? bossArenaStart - 2 : cols - 16;
	const coins = [];
	const rewards = [];
	const tufts = [];
	const pickups = [];
	const enemies = [];
	const movingPlatforms = [];
	const addGround = (c1, c2, topRow) => {
		const a = Math.max(1, c1);
		const b = Math.min(cols - 2, c2);
		if (b < a) return;
		fillRect(tiles, a, topRow, b, topRow, g);
		if (topRow + 1 <= 15) fillRect(tiles, a, topRow + 1, b, 15, f);
	};
	const addCitrus = (c, r, content) => {
		if (c < 2 || c > cols - 3 || r < 2 || r > 12) return;
		tiles[r][c] = "citrusBlock";
		rewards.push({
			col: c,
			row: r,
			content
		});
	};
	const addHazard = (c1, c2, waterRow = 13) => {
		if (cfg.hazard !== "gap") fillRect(tiles, c1, waterRow, c2, 15, hazTile);
	};
	const openEnd = 15 + rng.int(0, 3);
	addGround(0, openEnd, 12);
	tufts.push({
		col: 6 + rng.int(0, 2),
		row: 11,
		content: "turnip"
	});
	pickups.push({
		col: 10 + rng.int(0, 2),
		row: 11,
		kind: cfg.hazard === "lava" ? "lava" : "pineapple"
	});
	if (openStyle === 0) {
		const base = 7 + rng.int(0, 2);
		tiles[8][base] = "brick";
		addCitrus(base + 1, 8, hazAlt);
		tiles[8][base + 2] = "brick";
		for (let c = base; c <= base + 4; c++) coins.push({
			col: c,
			row: 10
		});
	} else if (openStyle === 1) {
		const base = 8 + rng.int(0, 2);
		addCitrus(base, 8, hazAlt);
		tiles[8][base + 2] = "pow";
		addCitrus(base + 4, 8, "shield");
		coins.push({
			col: base + 1,
			row: 9,
			kind: "cherry"
		}, {
			col: base + 3,
			row: 9,
			kind: "cherry"
		});
	} else if (openStyle === 2) {
		const base = 9 + rng.int(0, 2);
		tiles[11][base] = "crate";
		tiles[10][base] = "crate";
		tiles[11][base + 1] = "crate";
		addCitrus(base + 3, 8, "jump");
		for (let c = base - 1; c <= base + 2; c++) coins.push({
			col: c,
			row: 7
		});
	} else if (openStyle === 3) {
		const base = 7 + rng.int(0, 2);
		fillRect(tiles, base, 9, base + 3, 9, "platform");
		addCitrus(base + 1, 6, hazAlt);
		tiles[8][base + 5] = "brick";
		tiles[8][base + 6] = "pow";
		coins.push({
			col: base + 1,
			row: 8
		}, {
			col: base + 2,
			row: 8,
			kind: "cherry"
		});
	} else {
		const base = 8 + rng.int(0, 2);
		addGround(base, base + 3, 10);
		addCitrus(base + 2, 7, "shield");
		tiles[11][base + 5] = "crate";
		coins.push({
			col: base + 1,
			row: 9
		}, {
			col: base + 2,
			row: 9,
			kind: "cherry"
		});
	}
	const spans = [{
		c1: 11,
		c2: openEnd,
		floorRow: 12
	}];
	const [e0, e1, e2, e3] = cfg.enemyPack;
	const cursorStart = openEnd + 1;
	if (archetype === 0) {
		const h1 = cursorStart + 5;
		addHazard(cursorStart, h1 - 1);
		fillRect(tiles, cursorStart + 1, 10, h1 - 2, 10, "platform");
		addGround(h1, h1 + 14, 11);
		addGround(h1 + 4, h1 + 10, 9);
		addCitrus(h1 + 7, 6, "jump");
		tiles[6][h1 + 5] = "brick";
		tiles[6][h1 + 9] = "brick";
		spans.push({
			c1: h1,
			c2: h1 + 14,
			floorRow: 11
		}, {
			c1: h1 + 4,
			c2: h1 + 10,
			floorRow: 9
		});
		const b1 = h1 + 15;
		const h2 = Math.min(midEnd - 12, b1 + 8);
		addHazard(b1, h2 - 1);
		fillRect(tiles, b1 + 1, 9, h2 - 2, 9, "platform");
		for (let c = b1 + 1; c < h2 - 1; c += 2) coins.push({
			col: c,
			row: 12
		});
		addGround(h2, midEnd, 12);
		tiles[11][h2 + 4] = "crate";
		tiles[10][h2 + 4] = "crate";
		tiles[8][h2 + 7] = "pow";
		addCitrus(h2 + 8, 8, "shield");
		spans.push({
			c1: h2,
			c2: midEnd,
			floorRow: 12
		});
		tufts.push({
			col: h1 + 2,
			row: 10,
			content: hazAlt
		}, {
			col: h2 + 2,
			row: 11,
			content: "heart"
		});
	} else if (archetype === 1) {
		const g1End = cursorStart + 7;
		addHazard(cursorStart, g1End);
		fillRect(tiles, cursorStart + 1, 10, cursorStart + 3, 10, "platform");
		fillRect(tiles, g1End - 2, 9, g1End - 1, 9, "platform");
		coins.push({
			col: cursorStart + 4,
			row: 7,
			kind: "cherry"
		}, {
			col: cursorStart + 5,
			row: 7,
			kind: "cherry"
		});
		const m1 = g1End + 1;
		const m1End = m1 + 14;
		addGround(m1, m1End, 12);
		fillRect(tiles, m1 + 3, 9, m1 + 8, 9, "platform");
		addCitrus(m1 + 5, 6, "pineapple");
		tiles[6][m1 + 6] = "pow";
		tiles[11][m1 + 11] = "crate";
		tiles[11][m1 + 12] = "crate";
		spans.push({
			c1: m1,
			c2: m1End,
			floorRow: 12
		});
		const g2Start = m1End + 1;
		const g2End = Math.min(midEnd - 8, g2Start + 12);
		addHazard(g2Start, g2End);
		fillRect(tiles, g2Start + 3, 10, g2Start + 5, 10, "platform");
		movingPlatforms.push({
			col: g2Start + 7,
			row: 9,
			endCol: Math.max(g2Start + 8, g2End - 2),
			endRow: 8,
			widthTiles: 2.5,
			speed: 1.55
		});
		for (let c = g2Start + 1; c <= g2End - 1; c += 2) coins.push({
			col: c,
			row: cfg.hazard === "gap" ? 7 : 12,
			kind: c % 4 === 0 ? "cherry" : "coin"
		});
		addGround(g2End + 1, midEnd, 11);
		spans.push({
			c1: g2End + 1,
			c2: midEnd,
			floorRow: 11
		});
		tufts.push({
			col: m1 + 2,
			row: 11,
			content: "turnip"
		}, {
			col: g2End + 2,
			row: 10,
			content: hazAlt
		});
	} else if (archetype === 2) {
		let cur = cursorStart;
		addHazard(cur, midEnd);
		const pillarRows = [
			11,
			9,
			10,
			8,
			10,
			11
		];
		let pIdx = 0;
		while (cur + 6 <= midEnd) {
			cur += pIdx === 0 ? 2 : 3;
			const pw = rng.int(3, 4);
			const pEnd = Math.min(midEnd - 2, cur + pw - 1);
			const pRow = pillarRows[pIdx % pillarRows.length];
			if (pEnd >= cur) {
				addGround(cur, pEnd, pRow);
				spans.push({
					c1: cur,
					c2: pEnd,
					floorRow: pRow
				});
				coins.push({
					col: cur + 1,
					row: pRow - 2,
					kind: pIdx % 2 === 1 ? "cherry" : "coin"
				});
				if (pIdx === 1 || pIdx === 3) addCitrus(cur + 1, pRow - 3, pIdx === 1 ? "jump" : "shield");
				if (pIdx === 2) tiles[pRow - 3][cur + 1] = "pow";
			}
			cur = pEnd + 1;
			pIdx++;
		}
		if (midEnd - cur > 2) {
			addGround(cur, midEnd, 12);
			spans.push({
				c1: cur,
				c2: midEnd,
				floorRow: 12
			});
		}
		if (spans.length > 2) tufts.push({
			col: spans[1].c1 + 1,
			row: spans[1].floorRow - 1,
			content: hazAlt
		});
	} else if (archetype === 3) {
		const s1 = cursorStart + 2;
		addGround(cursorStart, midEnd, 12);
		addGround(s1 + 2, s1 + 8, 10);
		addGround(s1 + 9, s1 + 19, 8);
		fillRect(tiles, s1 + 11, 5, s1 + 16, 5, "platform");
		addCitrus(s1 + 13, 2, "heart");
		tiles[7][s1 + 10] = "crate";
		tiles[7][s1 + 17] = "crate";
		for (let c = s1 + 11; c <= s1 + 16; c++) coins.push({
			col: c,
			row: 4,
			kind: c % 2 === 0 ? "cherry" : "coin"
		});
		const valleyStart = s1 + 20;
		const valleyEnd = Math.min(midEnd - 6, valleyStart + 10);
		fillRect(tiles, valleyStart, 12, valleyEnd, 15, "empty");
		addHazard(valleyStart, valleyEnd);
		fillRect(tiles, valleyStart + 2, 10, valleyStart + 5, 10, "platform");
		tiles[7][valleyStart + 3] = "pow";
		tiles[7][valleyStart + 4] = "brick";
		addGround(valleyEnd + 1, midEnd, 11);
		spans.push({
			c1: s1 + 2,
			c2: s1 + 8,
			floorRow: 10
		}, {
			c1: s1 + 9,
			c2: s1 + 19,
			floorRow: 8
		}, {
			c1: valleyEnd + 1,
			c2: midEnd,
			floorRow: 11
		});
		tufts.push({
			col: s1 + 4,
			row: 9,
			content: "jump"
		}, {
			col: s1 + 14,
			row: 7,
			content: "pineapple"
		});
	} else if (archetype === 4) {
		addGround(cursorStart, midEnd, 12);
		const p1 = cursorStart + 3;
		tiles[11][p1] = "crate";
		tiles[10][p1] = "crate";
		tiles[9][p1] = "crate";
		tiles[8][p1 + 4] = "brick";
		addCitrus(p1 + 5, 8, "pineapple");
		tiles[8][p1 + 6] = "brick";
		fillRect(tiles, p1 + 3, 5, p1 + 9, 5, "platform");
		for (let c = p1 + 3; c <= p1 + 9; c += 2) coins.push({
			col: c,
			row: 4,
			kind: "cherry"
		});
		const dip1 = p1 + 11;
		const dip2 = Math.min(midEnd - 12, dip1 + 6);
		fillRect(tiles, dip1, 12, dip2, 15, "empty");
		addHazard(dip1, dip2);
		fillRect(tiles, dip1 + 1, 9, dip2 - 1, 9, "platform");
		const p2 = dip2 + 3;
		if (p2 + 8 < midEnd) {
			tiles[11][p2] = "crate";
			tiles[10][p2] = "crate";
			tiles[11][p2 + 1] = "crate";
			tiles[8][p2 + 4] = "pow";
			addCitrus(p2 + 6, 8, "shield");
			fillRect(tiles, p2 + 2, 10, p2 + 3, 10, "empty");
			tiles[10][p2] = "crate";
		}
		spans.push({
			c1: cursorStart,
			c2: dip1 - 1,
			floorRow: 12
		}, {
			c1: dip2 + 1,
			c2: midEnd,
			floorRow: 12
		});
		tufts.push({
			col: cursorStart + 1,
			row: 11,
			content: "pineapple"
		}, {
			col: dip2 + 2,
			row: 11,
			content: "turnip"
		});
	} else if (archetype === 5) {
		const basinStart = cursorStart + 1;
		const basinEnd = Math.min(midEnd - 10, basinStart + 21);
		addHazard(basinStart, basinEnd);
		const isl1 = basinStart + 4;
		const isl2 = basinStart + 11;
		const isl3 = basinStart + 17;
		addGround(isl1, isl1 + 2, 11);
		fillRect(tiles, isl2, 9, isl2 + 3, 9, "platform");
		addCitrus(isl2 + 1, 6, hazAlt);
		addGround(isl3, Math.min(basinEnd - 1, isl3 + 2), 10);
		for (let c = basinStart + 1; c < basinEnd; c += 2) coins.push({
			col: c,
			row: cfg.hazard === "gap" ? 8 : 13,
			kind: c % 6 === 0 ? "cherry" : "coin"
		});
		if (cfg.hazard === "gap") {
			movingPlatforms.push({
				col: basinStart + 1,
				row: 11,
				endCol: isl1 - 1,
				endRow: 10,
				widthTiles: 2,
				speed: 1.4
			});
			movingPlatforms.push({
				col: isl2 + 4,
				row: 10,
				endCol: isl3 - 1,
				endRow: 10,
				widthTiles: 2,
				speed: 1.6
			});
		}
		addGround(basinEnd + 1, midEnd, 12);
		tiles[8][basinEnd + 4] = "pow";
		addCitrus(basinEnd + 5, 8, "shield");
		spans.push({
			c1: isl1,
			c2: isl1 + 2,
			floorRow: 11
		}, {
			c1: basinEnd + 1,
			c2: midEnd,
			floorRow: 12
		});
		tufts.push({
			col: isl1 + 1,
			row: 10,
			content: hazAlt
		}, {
			col: basinEnd + 2,
			row: 11,
			content: "heart"
		});
	} else if (archetype === 6) {
		addHazard(cursorStart, midEnd);
		let cur = cursorStart + 2;
		let high = false;
		while (cur + 6 <= midEnd) {
			const tw = 4;
			const topR = high ? 8 : 11;
			addGround(cur, cur + tw, topR);
			if (!high) {
				fillRect(tiles, cur + 1, 7, cur + tw + 1, 7, "platform");
				addCitrus(cur + 2, 4, "jump");
			} else tiles[topR - 3][cur + 2] = "pow";
			coins.push({
				col: cur + 1,
				row: topR - 2
			}, {
				col: cur + 3,
				row: topR - 2,
				kind: "cherry"
			});
			spans.push({
				c1: cur,
				c2: cur + tw,
				floorRow: topR
			});
			cur += 8;
			high = !high;
		}
		if (cur < midEnd) {
			addGround(cur, midEnd, 12);
			spans.push({
				c1: cur,
				c2: midEnd,
				floorRow: 12
			});
		}
	} else {
		let cur = cursorStart;
		let blockIdx = 0;
		while (cur + 9 <= midEnd) {
			const gapW = blockIdx % 2 === 0 ? 3 : 5;
			addHazard(cur, cur + gapW - 1);
			if (gapW >= 5) fillRect(tiles, cur + 1, 10, cur + 3, 10, "platform");
			cur += gapW;
			const segW = 6 + rng.int(0, 2);
			const segEnd = Math.min(midEnd, cur + segW - 1);
			const topR = blockIdx % 3 === 1 ? 10 : 12;
			addGround(cur, segEnd, topR);
			spans.push({
				c1: cur,
				c2: segEnd,
				floorRow: topR
			});
			if (blockIdx === 0) {
				addCitrus(cur + 2, topR - 4, hazAlt);
				tiles[topR - 4][cur + 3] = "brick";
			} else if (blockIdx === 1) {
				tiles[topR - 1][cur + 2] = "crate";
				tiles[topR - 2][cur + 2] = "crate";
			} else if (blockIdx === 2) {
				tiles[topR - 4][cur + 2] = "pow";
				addCitrus(cur + 4, topR - 4, "shield");
			}
			coins.push({
				col: cur + 1,
				row: topR - 2
			}, {
				col: cur + 3,
				row: topR - 2,
				kind: "cherry"
			});
			cur = segEnd + 1;
			blockIdx++;
		}
		if (cur <= midEnd) {
			addGround(cur, midEnd, 12);
			spans.push({
				c1: cur,
				c2: midEnd,
				floorRow: 12
			});
		}
	}
	addGround(midEnd + 1, cols - 1, 12);
	if (cfg.hasBoss) {
		const a0 = bossArenaStart;
		if (bossStyle === 0) {
			fillRect(tiles, a0 + 4, 8, a0 + 8, 8, "platform");
			fillRect(tiles, a0 + 20, 8, a0 + 24, 8, "platform");
			addCitrus(a0 + 14, 5, "heart");
			tiles[9][a0 + 11] = "brick";
			tiles[9][a0 + 14] = "brick";
			tiles[9][a0 + 17] = "brick";
		} else if (bossStyle === 1) {
			fillRect(tiles, a0 + 3, 9, a0 + 6, 9, "platform");
			fillRect(tiles, a0 + 22, 9, a0 + 25, 9, "platform");
			fillRect(tiles, a0 + 12, 6, a0 + 16, 6, "platform");
			addCitrus(a0 + 14, 3, "shield");
			tiles[9][a0 + 9] = "brick";
			tiles[9][a0 + 13] = "brick";
			tiles[9][a0 + 16] = "brick";
			tiles[9][a0 + 19] = "brick";
		} else if (bossStyle === 2) {
			addGround(a0 + 2, a0 + 4, 10);
			addGround(a0 + 23, a0 + 25, 10);
			fillRect(tiles, a0 + 5, 7, a0 + 8, 7, "platform");
			fillRect(tiles, a0 + 20, 7, a0 + 22, 7, "platform");
			addCitrus(a0 + 14, 5, "pineapple");
			tiles[9][a0 + 11] = "brick";
			tiles[9][a0 + 14] = "brick";
			tiles[9][a0 + 17] = "brick";
		} else {
			fillRect(tiles, a0 + 3, 8, a0 + 7, 8, "platform");
			fillRect(tiles, a0 + 20, 7, a0 + 24, 7, "platform");
			movingPlatforms.push({
				col: a0 + 10,
				row: 6,
				endCol: a0 + 16,
				endRow: 6,
				widthTiles: 2.5,
				speed: 1.4
			});
			addCitrus(a0 + 5, 5, "heart");
			tiles[9][a0 + 10] = "brick";
			tiles[9][a0 + 13] = "brick";
			tiles[9][a0 + 16] = "brick";
			tiles[9][a0 + 19] = "brick";
		}
		tufts.push({
			col: a0 + 2,
			row: 11,
			content: "pineapple"
		}, {
			col: a0 + 12,
			row: 11,
			content: "turnip"
		}, {
			col: a0 + 18,
			row: 11,
			content: "turnip"
		});
		enemies.push({
			kind: "boss",
			col: a0 + 22,
			row: 11,
			patrolRange: 6
		});
		if (cfg.bossId === "vampire") pickups.push({
			col: a0 + 1,
			row: 11,
			kind: "pineapple"
		}, {
			col: a0 + 15,
			row: 11,
			kind: "pineapple"
		});
	} else {
		const finishCol = cols - 15;
		if (archetype % 2 === 0) {
			fillRect(tiles, finishCol, 9, finishCol + 4, 9, "platform");
			addCitrus(finishCol + 2, 6, "heart");
			tiles[11][finishCol + 7] = "crate";
			tiles[10][finishCol + 7] = "crate";
		} else {
			addGround(finishCol + 1, finishCol + 4, 10);
			addCitrus(finishCol + 2, 7, "heart");
			tiles[11][finishCol + 6] = "crate";
		}
		tufts.push({
			col: cols - 8,
			row: 11,
			content: "turnip"
		});
		spans.push({
			c1: midEnd + 1,
			c2: cols - 8,
			floorRow: 12
		});
	}
	const pack = [
		e0,
		e1,
		e2,
		e3
	];
	for (let i = 0; i < pack.length; i++) {
		const kind = pack[i];
		if (isFlyingEnemyKind(kind)) {
			const fx = Math.min(midEnd - 3, 18 + i * Math.max(10, Math.floor((midEnd - 22) / 4)));
			enemies.push({
				kind,
				col: fx,
				row: 6 + i % 2,
				patrolRange: 4.5
			});
		} else if (kind === "lavaFrog" && cfg.hazard === "lava") {
			const fx = Math.min(midEnd - 4, openEnd + 4 + i * 11);
			enemies.push({
				kind,
				col: fx,
				row: 12,
				patrolRange: 3
			});
		} else if (spans.length > 0) {
			const sp = spans[Math.min(spans.length - 1, i % spans.length)];
			const spanLen = sp.c2 - sp.c1;
			const ec = sp.c1 + Math.max(0, Math.floor(spanLen * (.35 + i * 23 % 45 / 100)));
			enemies.push({
				kind,
				col: ec,
				row: sp.floorRow - 1,
				patrolRange: isStationaryShooterKind(kind) ? 0 : Math.max(1, Math.min(4, spanLen * .45))
			});
		}
	}
	if (!cfg.hasBoss) enemies.push({
		kind: e2,
		col: isFlyingEnemyKind(e2) ? cols - 14 : cols - 12,
		row: isFlyingEnemyKind(e2) ? 7 : 11,
		patrolRange: isFlyingEnemyKind(e2) ? 4 : 3
	});
	if (cfg.extraEnemies) enemies.push(...cfg.extraEnemies);
	const useCastleWall = cfg.theme === "fortress" || cfg.theme === "night" || cfg.theme === "factory" || cfg.theme === "space";
	fillRect(tiles, 0, 0, 0, 15, useCastleWall ? "castle" : "stone");
	fillRect(tiles, cols - 1, 0, cols - 1, 11, useCastleWall ? "castle" : "stone");
	return {
		id: 0,
		code: cfg.code,
		name: cfg.name,
		theme: cfg.theme,
		description: cfg.description,
		cols,
		rows,
		tiles,
		spawnP1: {
			col: 3,
			row: 10
		},
		spawnP2: {
			col: 5,
			row: 10
		},
		goal: {
			col: cols - 5,
			row: 10
		},
		tufts,
		rewards,
		coins,
		pickups,
		enemies,
		movingPlatforms,
		hasBoss: Boolean(cfg.hasBoss),
		bossId: cfg.bossId,
		bossArenaStartCol: cfg.hasBoss ? bossArenaStart : void 0
	};
}
var WORLDS = [
	{
		id: 1,
		name: "Słoneczna Kraina",
		startIndex: 0,
		count: 5
	},
	{
		id: 2,
		name: "Złote Wydmy",
		startIndex: 5,
		count: 5
	},
	{
		id: 3,
		name: "Wulkaniczny Żar",
		startIndex: 10,
		count: 5
	},
	{
		id: 4,
		name: "Podniebna Cytadela",
		startIndex: 15,
		count: 5
	},
	{
		id: 5,
		name: "Mroczna Noc",
		startIndex: 20,
		count: 5
	},
	{
		id: 6,
		name: "Lodowa Kraina",
		startIndex: 25,
		count: 5
	},
	{
		id: 7,
		name: "Koralowa Głębia",
		startIndex: 30,
		count: 5
	},
	{
		id: 8,
		name: "Fabryka Zębatek",
		startIndex: 35,
		count: 5
	},
	{
		id: 9,
		name: "Kryształowe Jaskinie",
		startIndex: 40,
		count: 5
	},
	{
		id: 10,
		name: "Kosmiczna Stacja",
		startIndex: 45,
		count: 5
	}
];
function levelSeed(code, index) {
	let seed = 0x811c9dc5;
	for (let i = 0; i < code.length; i++) seed = Math.imul(seed ^ code.charCodeAt(i), 16777619);
	return (seed ^ index) >>> 0;
}
function findFloorTile(level, row, anchorCol) {
	const startCol = Math.max(1, Math.min(level.cols - 2, anchorCol));
	for (let col = startCol; col >= Math.max(1, startCol - 10); col--) {
		const tile = level.tiles[row]?.[col];
		if (tile && tile !== "empty" && tile !== "lava" && tile !== "water" && tile !== "spike") return tile;
	}
	for (let col = startCol + 1; col <= Math.min(level.cols - 2, startCol + 10); col++) {
		const tile = level.tiles[row]?.[col];
		if (tile && tile !== "empty" && tile !== "lava" && tile !== "water" && tile !== "spike") return tile;
	}
	return level.theme === "night" || level.theme === "fortress" ? "castle" : "ground";
}
function extendAndVaryLevel(level, index) {
	const seed = levelSeed(level.code, index);
	const extraCols = 18 + seed % 11;
	const insertionCol = level.hasBoss ? level.bossArenaStartCol ?? Math.max(12, level.goal.col - 12) : Math.max(12, level.goal.col - 8);
	const newCols = level.cols + extraCols;
	const floorRow = Math.min(level.rows - 2, level.goal.row + 2);
	const floorTile = findFloorTile(level, floorRow, insertionCol);
	const belowTile = findFloorTile(level, Math.min(level.rows - 1, floorRow + 1), insertionCol);
	const tiles = level.tiles.map((row) => [
		...row.slice(0, insertionCol),
		...Array.from({ length: extraCols }, () => "empty"),
		...row.slice(insertionCol)
	]);
	for (let col = insertionCol; col < insertionCol + extraCols; col++) {
		tiles[floorRow][col] = floorTile;
		for (let row = floorRow + 1; row < level.rows; row++) tiles[row][col] = belowTile;
	}
	const routeStart = insertionCol + 2;
	const pattern = seed % 6;
	const movingPlatforms = level.movingPlatforms.map((platform) => ({
		...platform,
		col: platform.col >= insertionCol ? platform.col + extraCols : platform.col,
		endCol: platform.endCol >= insertionCol ? platform.endCol + extraCols : platform.endCol
	}));
	const extraRewards = [];
	if (pattern === 0) {
		fillRect(tiles, routeStart, floorRow - 3, routeStart + 3, floorRow - 3, "platform");
		fillRect(tiles, routeStart + 9, floorRow - 4, routeStart + 12, floorRow - 4, "platform");
	} else if (pattern === 1) {
		if (level.hasBoss) {
			fillRect(tiles, routeStart + 2, floorRow - 3, routeStart + 5, floorRow - 3, "platform");
			fillRect(tiles, routeStart + 10, floorRow - 2, routeStart + 13, floorRow - 2, "platform");
		} else {
			tiles[floorRow - 3][routeStart + 2] = "brick";
			tiles[floorRow - 3][routeStart + 3] = "citrusBlock";
			tiles[floorRow - 3][routeStart + 4] = "brick";
			tiles[floorRow - 3][routeStart + 11] = "citrusBlock";
			extraRewards.push({
				col: routeStart + 3,
				row: floorRow - 3,
				content: "pineapple"
			}, {
				col: routeStart + 11,
				row: floorRow - 3,
				content: "heart"
			});
		}
		tiles[floorRow - 1][routeStart + 7] = floorTile;
	} else if (pattern === 2) {
		movingPlatforms.push({
			col: routeStart + 4,
			row: floorRow - 3,
			endCol: routeStart + 10,
			endRow: floorRow - 4,
			widthTiles: 2.5,
			speed: 1.25
		});
		fillRect(tiles, routeStart + 12, floorRow - 3, routeStart + 15, floorRow - 3, "platform");
	} else if (pattern === 3) {
		tiles[floorRow - 1][routeStart + 3] = "crate";
		tiles[floorRow - 2][routeStart + 3] = "crate";
		tiles[floorRow - 1][routeStart + 4] = "crate";
		fillRect(tiles, routeStart + 8, floorRow - 3, routeStart + 12, floorRow - 3, "platform");
		tiles[floorRow - 6][routeStart + 10] = "pow";
	} else if (pattern === 4) {
		const pitStart = routeStart + 4;
		const pitEnd = Math.min(insertionCol + extraCols - 4, pitStart + 5);
		const haz = level.theme === "volcano" || level.theme === "fortress" ? "lava" : level.theme === "ocean" || level.theme === "meadow" ? "water" : "empty";
		fillRect(tiles, pitStart, floorRow, pitEnd, level.rows - 1, "empty");
		if (haz !== "empty") fillRect(tiles, pitStart, floorRow + 1, pitEnd, level.rows - 1, haz);
		fillRect(tiles, pitStart + 1, floorRow - 2, pitEnd - 1, floorRow - 2, "platform");
	} else {
		fillRect(tiles, routeStart + 2, floorRow - 3, routeStart + 5, floorRow - 3, "platform");
		fillRect(tiles, routeStart + 8, floorRow - 4, routeStart + 11, floorRow - 4, "platform");
		tiles[floorRow - 1][routeStart + 14] = floorTile;
	}
	const bonusCoins = [];
	for (let coin = 0; coin < 5; coin++) {
		const col = routeStart + 2 + coin * 3;
		if (col < insertionCol + extraCols - 2) {
			const row = floorRow - 5 + (pattern + coin) % 2;
			bonusCoins.push({
				col,
				row,
				kind: coin === 2 || coin === 4 ? "cherry" : "coin"
			});
		}
	}
	const groundEnemyKinds = level.enemies.map((enemy) => enemy.kind).filter((kind) => !isFlyingEnemyKind(kind) && kind !== "lavaFrog" && kind !== "crab");
	const extraEnemyKind = groundEnemyKinds.length > 0 ? groundEnemyKinds[seed % groundEnemyKinds.length] : "hopper";
	const enemyCol = insertionCol + Math.min(extraCols - 4, 12);
	const enemyRow = tiles[floorRow]?.[enemyCol] && tiles[floorRow][enemyCol] !== "empty" && tiles[floorRow][enemyCol] !== "lava" && tiles[floorRow][enemyCol] !== "water" ? floorRow - 1 : floorRow - 3;
	const enemies = [...level.enemies.map((enemy) => ({
		...enemy,
		col: enemy.col >= insertionCol ? enemy.col + extraCols : enemy.col
	})), {
		kind: extraEnemyKind,
		col: enemyCol,
		row: enemyRow,
		patrolRange: isStationaryShooterKind(extraEnemyKind) ? 0 : 2
	}];
	return {
		...level,
		cols: newCols,
		tiles,
		goal: {
			...level.goal,
			col: level.goal.col + extraCols
		},
		bossArenaStartCol: level.bossArenaStartCol === void 0 ? void 0 : level.bossArenaStartCol + extraCols,
		tufts: level.tufts.map((tuft) => ({
			...tuft,
			col: tuft.col >= insertionCol ? tuft.col + extraCols : tuft.col
		})),
		rewards: [...level.rewards.map((reward) => ({
			...reward,
			col: reward.col >= insertionCol ? reward.col + extraCols : reward.col
		})), ...extraRewards],
		coins: [...level.coins.map((coin) => ({
			...coin,
			col: coin.col >= insertionCol ? coin.col + extraCols : coin.col
		})), ...bonusCoins],
		pickups: level.pickups.map((pickup) => ({
			...pickup,
			col: pickup.col >= insertionCol ? pickup.col + extraCols : pickup.col
		})),
		enemies,
		movingPlatforms
	};
}
function isSolidOrPlatform(tile) {
	return tile === "ground" || tile === "dirt" || tile === "stone" || tile === "sand" || tile === "castle" || tile === "brick" || tile === "citrusBlock" || tile === "pow" || tile === "crate" || tile === "platform";
}
function isSolidForHeadroom(tile) {
	return tile !== "empty" && tile !== "lava" && tile !== "water" && tile !== "spike";
}
function isSolidTileLocal(tile) {
	return isSolidOrPlatform(tile) && tile !== "platform";
}
function sanitizeLevel(level) {
	const tiles = level.tiles.map((r) => [...r]);
	const cols = level.cols;
	const rows = level.rows;
	const tileAt = (c, r) => c >= 0 && c < cols && r >= 0 && r < rows ? tiles[r][c] : "empty";
	const rewardMap = /* @__PURE__ */ new Map();
	for (const rw of level.rewards) rewardMap.set(`${rw.col},${rw.row}`, rw.content);
	if (level.hasBoss && level.bossArenaStartCol !== void 0) {
		for (let r = 1; r < rows; r++) for (let c = level.bossArenaStartCol; c < cols; c++) if (tiles[r][c] === "brick" && tileAt(c, r - 1) === "platform") tiles[r - 1][c] = "empty";
	}
	for (let r = 0; r < rows - 1; r++) for (let c = 1; c < cols - 1; c++) {
		const t = tiles[r][c];
		if (t !== "citrusBlock" && t !== "pow") continue;
		const b1 = tileAt(c, r + 1);
		const b2 = tileAt(c, r + 2);
		if (isSolidForHeadroom(b1) || isSolidForHeadroom(b2)) {
			let destR = r;
			while (destR >= 2 && (isSolidForHeadroom(tileAt(c, destR + 1)) || isSolidForHeadroom(tileAt(c, destR + 2)) || isSolidForHeadroom(tileAt(c, destR)))) destR--;
			let targetR = r;
			for (let tryR = r - 1; tryR >= 2; tryR--) if (tileAt(c, tryR) === "empty" && !isSolidForHeadroom(tileAt(c, tryR + 1)) && !isSolidForHeadroom(tileAt(c, tryR + 2))) {
				targetR = tryR;
				break;
			}
			if (targetR !== r) {
				tiles[targetR][c] = t;
				tiles[r][c] = "empty";
				const key = `${c},${r}`;
				if (rewardMap.has(key)) {
					const val = rewardMap.get(key);
					rewardMap.delete(key);
					rewardMap.set(`${c},${targetR}`, val);
				}
			} else if (isSolidForHeadroom(b1) && b1 === "platform") tiles[r + 1][c] = "empty";
		}
	}
	for (let r = rows - 3; r >= 0; r--) for (let c = 1; c < cols - 1; c++) if (tiles[r][c] === "crate" && tileAt(c, r + 1) === "empty" && isSolidTileLocal(tileAt(c, r + 2))) {
		tiles[r + 1][c] = "crate";
		tiles[r][c] = "empty";
	}
	const rewards = [];
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (tiles[r][c] === "citrusBlock") rewards.push({
		col: c,
		row: r,
		content: rewardMap.get(`${c},${r}`) ?? "pineapple"
	});
	const coins = level.coins.filter((co) => co.col >= 1 && co.col < cols - 1 && co.row >= 0 && co.row < rows).map((co) => {
		let r = co.row;
		while (r > 0 && isSolidTileLocal(tileAt(co.col, r))) r--;
		return {
			...co,
			row: r
		};
	}).filter((co) => !isSolidTileLocal(tileAt(co.col, co.row)));
	const pickups = level.pickups.filter((pk) => pk.col >= 1 && pk.col < cols - 1 && pk.row >= 0 && pk.row < rows).map((pk) => {
		let r = pk.row;
		while (r > 0 && isSolidTileLocal(tileAt(pk.col, r))) r--;
		return {
			...pk,
			row: r
		};
	}).filter((pk) => !isSolidTileLocal(tileAt(pk.col, pk.row)));
	const tufts = [];
	for (const tf of level.tufts) {
		let r = tf.row;
		while (r > 0 && isSolidTileLocal(tileAt(tf.col, r))) r--;
		if (isSolidOrPlatform(tileAt(tf.col, r + 1))) tufts.push({
			...tf,
			row: r
		});
	}
	const enemies = [];
	const isPerchTile = (t) => t === "ground" || t === "dirt" || t === "stone" || t === "sand" || t === "castle" || t === "platform";
	const enemySupportOk = (kind, t) => isSolidOrPlatform(t) || kind === "lavaFrog" && t === "lava" || kind === "crab" && t === "water";
	const enemyPerchOk = (kind, t) => isPerchTile(t) || kind === "lavaFrog" && t === "lava" || kind === "crab" && t === "water";
	for (const rawE of level.enemies) {
		if (isFlyingEnemyKind(rawE.kind)) {
			let r = rawE.row;
			while (r > 1 && isSolidTileLocal(tileAt(rawE.col, r))) r--;
			enemies.push({
				...rawE,
				row: r
			});
			continue;
		}
		let ec = Math.max(2, Math.min(cols - 3, rawE.col));
		let er = Math.max(1, Math.min(rows - 2, rawE.row));
		const okAt = (c, r) => !isSolidTileLocal(tileAt(c, r)) && enemySupportOk(rawE.kind, tileAt(c, r + 1));
		const perchAt = (c, r) => !isSolidTileLocal(tileAt(c, r)) && enemyPerchOk(rawE.kind, tileAt(c, r + 1));
		if (!perchAt(ec, er)) {
			let found = false;
			for (let d = 0; d <= 12 && !found; d++) for (const candC of d === 0 ? [ec] : [ec + d, ec - d]) {
				if (candC < 2 || candC > cols - 3) continue;
				for (let candR = rows - 2; candR >= 2; candR--) if (perchAt(candC, candR)) {
					ec = candC;
					er = candR;
					found = true;
					break;
				}
				if (found) break;
			}
			if (!found) continue;
		}
		let left = ec;
		while (left > 1 && okAt(left - 1, er)) left--;
		let right = ec;
		while (right < cols - 2 && okAt(right + 1, er)) right++;
		const maxSafeRange = Math.max(0, Math.min(ec - left, right - ec));
		const clampedRange = isStationaryShooterKind(rawE.kind) ? 0 : Math.min(rawE.patrolRange ?? 2.5, maxSafeRange);
		enemies.push({
			...rawE,
			col: ec,
			row: er,
			patrolRange: clampedRange
		});
	}
	const movingPlatforms = level.movingPlatforms.filter((mp) => {
		const minC = Math.min(mp.col, mp.endCol);
		const maxC = Math.max(mp.col, mp.endCol) + Math.ceil(mp.widthTiles) - 1;
		const minR = Math.min(mp.row, mp.endRow);
		const maxR = Math.max(mp.row, mp.endRow);
		for (let r = minR; r <= maxR; r++) for (let c = minC; c <= maxC; c++) if (isSolidTileLocal(tileAt(c, r))) return false;
		return true;
	});
	return {
		...level,
		tiles,
		rewards,
		coins,
		pickups,
		tufts,
		enemies,
		movingPlatforms
	};
}
var LEVELS = [
	buildMeadowLevel(),
	buildExtraLevel({
		code: "1-2",
		name: "Zielony Zagajnik",
		theme: "forest",
		description: "Leśna ścieżka pełna zombie, czaszek i leśnych potyczek.",
		groundTile: "ground",
		fillTile: "dirt",
		hazard: "water",
		variant: 0,
		enemyPack: [
			"burbaczek",
			"hopper",
			"spitter",
			"swooper"
		]
	}),
	buildForestLevel(),
	buildExtraLevel({
		code: "1-4",
		name: "Poranna Polana",
		theme: "meadow",
		description: "Wysokie tarasy, skaczące czaszki i cytrusowe skarby.",
		groundTile: "ground",
		fillTile: "dirt",
		hazard: "gap",
		variant: 1,
		enemyPack: [
			"hopper",
			"swooper",
			"burbaczek",
			"spitter"
		]
	}),
	buildFortressLevel(),
	buildDesertLevel(),
	buildCanyonLevel(),
	buildExtraLevel({
		code: "2-3",
		name: "Oaza Cieni",
		theme: "desert",
		description: "Mumie i nietoperze pilnują pustynnej oazy.",
		groundTile: "sand",
		fillTile: "sand",
		hazard: "water",
		variant: 2,
		enemyPack: [
			"spitter",
			"swooper",
			"hopper",
			"burbaczek"
		]
	}),
	buildExtraLevel({
		code: "2-4",
		name: "Wydmy Skorpiona",
		theme: "desert",
		description: "Piaskowe mosty i zasadzki nieumarłych.",
		groundTile: "sand",
		fillTile: "sand",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"hopper",
			"spitter",
			"swooper",
			"burbaczek"
		]
	}),
	buildExtraLevel({
		code: "2-5",
		name: "Grobowiec Faraona",
		theme: "fortress",
		description: "Pustynna twierdza i starcie z Faraonem Bandażnikiem!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 0,
		hasBoss: true,
		bossId: "pharaoh",
		enemyPack: [
			"spitter",
			"lavaFrog",
			"hopper",
			"swooper"
		]
	}),
	buildVolcanoLevel(),
	buildHotSpringsLevel(),
	buildExtraLevel({
		code: "3-3",
		name: "Most nad Magmą",
		theme: "volcano",
		description: "Przepłyń jezioro lawy z mandarynką lawową!",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "lava",
		variant: 1,
		enemyPack: [
			"lavaFrog",
			"swooper",
			"spitter",
			"burbaczek"
		]
	}),
	buildExtraLevel({
		code: "3-4",
		name: "Krater Dyni",
		theme: "volcano",
		description: "Upiorne dynie czają się nad rozgrzanym kraterem.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "lava",
		variant: 2,
		enemyPack: [
			"lavaFrog",
			"hopper",
			"swooper",
			"spitter"
		]
	}),
	buildExtraLevel({
		code: "3-5",
		name: "Twierdza Popiołów",
		theme: "fortress",
		description: "Ognista sala tronowa Dyniowego Demona!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 3,
		hasBoss: true,
		bossId: "pumpkin",
		enemyPack: [
			"burbaczek",
			"lavaFrog",
			"spitter",
			"swooper"
		]
	}),
	buildSkyLevel(),
	buildCitadelLevel(),
	buildExtraLevel({
		code: "4-3",
		name: "Burzowe Tarasy",
		theme: "sky",
		description: "Skoki między platformami wśród nietoperzy.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "gap",
		variant: 0,
		enemyPack: [
			"swooper",
			"hopper",
			"spitter",
			"burbaczek"
		]
	}),
	buildExtraLevel({
		code: "4-4",
		name: "Wieża Nietoperzy",
		theme: "fortress",
		description: "Mroczny przedsionek przed wielkim finałem.",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "gap",
		variant: 1,
		enemyPack: [
			"swooper",
			"spitter",
			"hopper",
			"lavaFrog"
		]
	}),
	buildFinaleLevel(),
	buildExtraLevel({
		code: "5-1",
		name: "Nocna Polana",
		theme: "night",
		description: "Pod pełnią księżyca krążą duchy, kruki i chmary nietoperzy.",
		groundTile: "ground",
		fillTile: "dirt",
		hazard: "water",
		variant: 0,
		enemyPack: [
			"ghost",
			"werewolf",
			"crow",
			"hauntedDoll"
		],
		extraEnemies: [
			{
				kind: "swooper",
				col: 18,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 32,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "crow",
				col: 61,
				row: 7,
				patrolRange: 5.5
			},
			{
				kind: "ghost",
				col: 80,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "facelessShadow",
				col: 47,
				row: 7,
				patrolRange: 4
			}
		]
	}),
	buildExtraLevel({
		code: "5-2",
		name: "Las Cieni",
		theme: "night",
		description: "Mglisty las pełen pikujących kruków i bezszelestnych duchów.",
		groundTile: "ground",
		fillTile: "dirt",
		hazard: "water",
		variant: 1,
		enemyPack: [
			"crow",
			"hauntedDoll",
			"ghost",
			"werewolf"
		],
		extraEnemies: [
			{
				kind: "swooper",
				col: 28,
				row: 7,
				patrolRange: 4.5
			},
			{
				kind: "ghost",
				col: 41,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 65,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "crow",
				col: 73,
				row: 7,
				patrolRange: 6
			},
			{
				kind: "facelessShadow",
				col: 52,
				row: 7,
				patrolRange: 4
			}
		]
	}),
	buildExtraLevel({
		code: "5-3",
		name: "Stary Cmentarz",
		theme: "night",
		description: "Kamienne mosty nad przepaścią strzeżone przez duchy i kruki.",
		groundTile: "stone",
		fillTile: "dirt",
		hazard: "gap",
		variant: 2,
		enemyPack: [
			"ghost",
			"crow",
			"facelessShadow",
			"hauntedDoll"
		],
		extraEnemies: [
			{
				kind: "swooper",
				col: 16,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "swooper",
				col: 38,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "swooper",
				col: 58,
				row: 7,
				patrolRange: 4.5
			},
			{
				kind: "crow",
				col: 66,
				row: 7,
				patrolRange: 5
			}
		]
	}),
	buildExtraLevel({
		code: "5-4",
		name: "Krucza Wieża",
		theme: "night",
		description: "Rój nietoperzy i stado wściekłych kruków na nocnym niebie!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"crow",
			"werewolf",
			"hauntedDoll",
			"ghost"
		],
		extraEnemies: [
			{
				kind: "swooper",
				col: 19,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "swooper",
				col: 31,
				row: 7,
				patrolRange: 4.5
			},
			{
				kind: "swooper",
				col: 49,
				row: 7,
				patrolRange: 5
			},
			{
				kind: "ghost",
				col: 63,
				row: 7,
				patrolRange: 4.5
			},
			{
				kind: "crow",
				col: 79,
				row: 7,
				patrolRange: 6
			}
		]
	}),
	buildExtraLevel({
		code: "5-5",
		name: "Zamek Północy",
		theme: "night",
		description: "Nocny finał z duchami, krukami, nietoperzami i Hrabią Wampirem!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 0,
		hasBoss: true,
		bossId: "vampire",
		enemyPack: [
			"ghost",
			"facelessShadow",
			"crow",
			"werewolf"
		],
		extraEnemies: [
			{
				kind: "werewolf",
				col: 31,
				row: 11,
				patrolRange: 3
			},
			{
				kind: "crow",
				col: 42,
				row: 7,
				patrolRange: 6
			},
			{
				kind: "swooper",
				col: 61,
				row: 7,
				patrolRange: 4.5
			},
			{
				kind: "ghost",
				col: 74,
				row: 7,
				patrolRange: 4
			},
			{
				kind: "hauntedDoll",
				col: 53,
				row: 8,
				patrolRange: 2
			}
		]
	}),
	buildExtraLevel({
		code: "6-1",
		name: "Śnieżna Dolina",
		theme: "ice",
		description: "Zmarznięte szczyty, śliskie kry i futrzaste Yeti!",
		groundTile: "ground",
		fillTile: "dirt",
		hazard: "water",
		variant: 0,
		enemyPack: [
			"iceSlime",
			"yeti",
			"snowOwl",
			"iceSlime"
		]
	}),
	buildExtraLevel({
		code: "6-2",
		name: "Zamarznięta Rzeka",
		theme: "ice",
		description: "Przeskakuj nad lodowatą wodą i uważaj na sowy śnieżne.",
		groundTile: "stone",
		fillTile: "dirt",
		hazard: "water",
		variant: 1,
		enemyPack: [
			"snowOwl",
			"iceSlime",
			"yeti",
			"snowOwl"
		],
		extraEnemies: [{
			kind: "iceSlime",
			col: 31,
			row: 11,
			patrolRange: 3
		}, {
			kind: "snowOwl",
			col: 65,
			row: 7,
			patrolRange: 5
		}]
	}),
	buildExtraLevel({
		code: "6-3",
		name: "Szronowe Mosty",
		theme: "ice",
		description: "Wietrzna grań z ruchomymi krami nad przepaścią.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "gap",
		variant: 2,
		enemyPack: [
			"yeti",
			"snowOwl",
			"iceSlime",
			"yeti"
		]
	}),
	buildExtraLevel({
		code: "6-4",
		name: "Jaskinia Sopli",
		theme: "ice",
		description: "Zorza polarna i zasadzki stada śnieżnych bestii.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"iceSlime",
			"snowOwl",
			"yeti",
			"snowOwl"
		],
		extraEnemies: [{
			kind: "yeti",
			col: 29,
			row: 11,
			patrolRange: 3
		}, {
			kind: "iceSlime",
			col: 72,
			row: 11,
			patrolRange: 3.5
		}]
	}),
	buildExtraLevel({
		code: "6-5",
		name: "Lodowy Pałac",
		theme: "ice",
		description: "Wielkie starcie w sali tronowej Mroźnego Króla!",
		groundTile: "castle",
		fillTile: "stone",
		hazard: "water",
		variant: 0,
		hasBoss: true,
		bossId: "frostKing",
		enemyPack: [
			"yeti",
			"snowOwl",
			"iceSlime",
			"snowOwl"
		]
	}),
	buildExtraLevel({
		code: "7-1",
		name: "Słoneczna Rafa",
		theme: "ocean",
		description: "Kolorowe koralowce, kraby szczypce i unoszące się meduzy.",
		groundTile: "sand",
		fillTile: "sand",
		hazard: "water",
		variant: 0,
		enemyPack: [
			"crab",
			"jellyfish",
			"pufferfish",
			"crab"
		]
	}),
	buildExtraLevel({
		code: "7-2",
		name: "Las Wodorostów",
		theme: "ocean",
		description: "Głębokie kanały pełne koralowych kolców i rozdymek.",
		groundTile: "ground",
		fillTile: "sand",
		hazard: "water",
		variant: 1,
		enemyPack: [
			"pufferfish",
			"jellyfish",
			"crab",
			"jellyfish"
		],
		extraEnemies: [{
			kind: "jellyfish",
			col: 26,
			row: 7,
			patrolRange: 4
		}, {
			kind: "crab",
			col: 64,
			row: 11,
			patrolRange: 3
		}]
	}),
	buildExtraLevel({
		code: "7-3",
		name: "Wrak Żaglowca",
		theme: "ocean",
		description: "Skacz po pokładach zatopionego statku wśród meduz.",
		groundTile: "stone",
		fillTile: "sand",
		hazard: "gap",
		variant: 2,
		enemyPack: [
			"crab",
			"jellyfish",
			"pufferfish",
			"jellyfish"
		]
	}),
	buildExtraLevel({
		code: "7-4",
		name: "Perłowy Rów",
		theme: "ocean",
		description: "Tajemnicza głębia pełna świecących bąbelków i kolczastych ryb.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "water",
		variant: 3,
		enemyPack: [
			"pufferfish",
			"crab",
			"jellyfish",
			"pufferfish"
		],
		extraEnemies: [{
			kind: "jellyfish",
			col: 41,
			row: 7,
			patrolRange: 5
		}]
	}),
	buildExtraLevel({
		code: "7-5",
		name: "Legowisko Krakena",
		theme: "ocean",
		description: "Pokonaj Krakena Głębin i otwórz koralową bramę!",
		groundTile: "stone",
		fillTile: "sand",
		hazard: "water",
		variant: 1,
		hasBoss: true,
		bossId: "kraken",
		enemyPack: [
			"crab",
			"jellyfish",
			"pufferfish",
			"jellyfish"
		]
	}),
	buildExtraLevel({
		code: "8-1",
		name: "Hala Zębatek",
		theme: "factory",
		description: "Miedziane pomosty, sycząca para i pierwsze roboty.",
		groundTile: "castle",
		fillTile: "stone",
		hazard: "gap",
		variant: 0,
		enemyPack: [
			"robot",
			"gearDrone",
			"steamTurret",
			"robot"
		]
	}),
	buildExtraLevel({
		code: "8-2",
		name: "Taśmociąg Pary",
		theme: "factory",
		description: "Ruchome kładki i latające drony nad piecem hutniczym.",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 1,
		enemyPack: [
			"gearDrone",
			"steamTurret",
			"robot",
			"gearDrone"
		],
		extraEnemies: [{
			kind: "gearDrone",
			col: 39,
			row: 7,
			patrolRange: 4.5
		}]
	}),
	buildExtraLevel({
		code: "8-3",
		name: "Odlewnia Miedzi",
		theme: "factory",
		description: "Rozgrzana lawa i opancerzone roboty strażnicze.",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 2,
		enemyPack: [
			"robot",
			"gearDrone",
			"steamTurret",
			"robot"
		]
	}),
	buildExtraLevel({
		code: "8-4",
		name: "Wieża Zegarowa",
		theme: "factory",
		description: "Wspinaczka między zębatkami pod ostrzałem wieżyczek.",
		groundTile: "stone",
		fillTile: "castle",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"steamTurret",
			"gearDrone",
			"robot",
			"gearDrone"
		],
		extraEnemies: [{
			kind: "robot",
			col: 69,
			row: 11,
			patrolRange: 3.5
		}]
	}),
	buildExtraLevel({
		code: "8-5",
		name: "Główny Reaktor",
		theme: "factory",
		description: "Finałowa hala maszynowa z Mega-Mechanikiem!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 2,
		hasBoss: true,
		bossId: "megaBot",
		enemyPack: [
			"robot",
			"gearDrone",
			"steamTurret",
			"gearDrone"
		]
	}),
	buildExtraLevel({
		code: "9-1",
		name: "Ametystowy Próg",
		theme: "crystal",
		description: "Fioletowe kryształy, świetliste pyłki i pierwsze golemy.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "water",
		variant: 0,
		enemyPack: [
			"crystalGolem",
			"sporeBat",
			"prismWisp",
			"crystalGolem"
		]
	}),
	buildExtraLevel({
		code: "9-2",
		name: "Grota Świetlików",
		theme: "crystal",
		description: "Latające ćmy zarodnikowe i świecące pryzmaty.",
		groundTile: "stone",
		fillTile: "dirt",
		hazard: "gap",
		variant: 1,
		enemyPack: [
			"sporeBat",
			"prismWisp",
			"crystalGolem",
			"sporeBat"
		],
		extraEnemies: [{
			kind: "prismWisp",
			col: 33,
			row: 7,
			patrolRange: 4
		}]
	}),
	buildExtraLevel({
		code: "9-3",
		name: "Podziemny Kanion",
		theme: "crystal",
		description: "Kładki nad kryształowym jeziorem pełnym energii.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "water",
		variant: 2,
		enemyPack: [
			"crystalGolem",
			"prismWisp",
			"sporeBat",
			"crystalGolem"
		]
	}),
	buildExtraLevel({
		code: "9-4",
		name: "Sala Luster",
		theme: "crystal",
		description: "Błyszczące stalaktyty strzeżone przez rój pryzmatów.",
		groundTile: "castle",
		fillTile: "stone",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"prismWisp",
			"sporeBat",
			"crystalGolem",
			"prismWisp"
		],
		extraEnemies: [{
			kind: "sporeBat",
			col: 56,
			row: 7,
			patrolRange: 5
		}]
	}),
	buildExtraLevel({
		code: "9-5",
		name: "Serce Geody",
		theme: "crystal",
		description: "Starcie z lśniącą Królową Pryzmatów!",
		groundTile: "castle",
		fillTile: "stone",
		hazard: "gap",
		variant: 3,
		hasBoss: true,
		bossId: "crystalQueen",
		enemyPack: [
			"crystalGolem",
			"sporeBat",
			"prismWisp",
			"sporeBat"
		]
	}),
	buildExtraLevel({
		code: "10-1",
		name: "Księżycowy Pokład",
		theme: "space",
		description: "Widok na pierścienie planety, latające spodki i kosmitów!",
		groundTile: "castle",
		fillTile: "stone",
		hazard: "gap",
		variant: 0,
		enemyPack: [
			"alienBlob",
			"ufo",
			"astroSlime",
			"alienBlob"
		]
	}),
	buildExtraLevel({
		code: "10-2",
		name: "Pas Asteroid",
		theme: "space",
		description: "Skacz między platformami nad kosmiczną próżnią.",
		groundTile: "stone",
		fillTile: "stone",
		hazard: "gap",
		variant: 1,
		enemyPack: [
			"ufo",
			"alienBlob",
			"astroSlime",
			"ufo"
		],
		extraEnemies: [{
			kind: "ufo",
			col: 36,
			row: 7,
			patrolRange: 5
		}, {
			kind: "alienBlob",
			col: 66,
			row: 11,
			patrolRange: 3.5
		}]
	}),
	buildExtraLevel({
		code: "10-3",
		name: "Laboratorium Gwiazd",
		theme: "space",
		description: "Korytarze stacji pełne astroszlamów i laserowych strażników.",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "lava",
		variant: 2,
		enemyPack: [
			"astroSlime",
			"ufo",
			"alienBlob",
			"astroSlime"
		]
	}),
	buildExtraLevel({
		code: "10-4",
		name: "Obserwatorium Orbite",
		theme: "space",
		description: "Ostatnie przygotowania przed starciem z Imperatorem!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "gap",
		variant: 3,
		enemyPack: [
			"ufo",
			"astroSlime",
			"alienBlob",
			"ufo"
		],
		extraEnemies: [{
			kind: "ufo",
			col: 58,
			row: 7,
			patrolRange: 5.5
		}]
	}),
	buildExtraLevel({
		code: "10-5",
		name: "Mostek Imperatora",
		theme: "space",
		description: "Wielki kosmiczny finał przeciwko Gwiezdnemu Imperatorowi!",
		groundTile: "castle",
		fillTile: "castle",
		hazard: "gap",
		variant: 0,
		hasBoss: true,
		bossId: "starLord",
		enemyPack: [
			"alienBlob",
			"ufo",
			"astroSlime",
			"ufo"
		]
	})
].map((lvl, idx) => {
	const world = Math.floor(idx / 5) + 1;
	const stage = idx % 5 + 1;
	return sanitizeLevel({
		...extendAndVaryLevel(lvl, idx),
		id: idx,
		code: `${world}-${stage}`
	});
});
// src/components/BluetoothLobbyPanel.tsx
function mapErrorText(lang, code) {
	const b = UI_TEXT[lang].bt;
	switch (code) {
		case "host_requires_android": return b.errHostAndroid;
		case "permission_denied": return b.errPermission;
		case "bt_disabled": return b.errDisabled;
		case "bt_unsupported": return b.errUnsupported;
		case "connect_failed": return b.errConnectFailed;
		case "host_failed": return b.errHostFailed;
		default: return code;
	}
}
function BluetoothLobbyPanel({ lang, transport, status, role, peerName, errorCode, pairedDevices, showDevicePicker, onHost, onToggleJoin, onRefreshDevices, onOpenSettings, onConnectDevice, onConnectWebBt, onDisconnect }) {
	const b = UI_TEXT[lang].bt;
	const isConnected = status === "connected";
	const isHosting = status === "hosting";
	const isConnecting = status === "connecting";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		"data-testid": "bluetooth-lobby",
		className: "w-full max-w-[420px] rounded-2xl bg-[#1F1510]/88 border border-[#62B6FF]/55 px-3 py-2.5 [@media(max-height:520px)]:px-2.5 [@media(max-height:520px)]:py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.48)] flex flex-col gap-2 [@media(max-height:520px)]:gap-1",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1.5 text-[#9FD6FF] font-display text-xs sm:text-sm font-bold leading-none",
					children: [isConnected ? /* @__PURE__ */ import_jsx_runtime.jsx(BluetoothConnected, {
						size: 15,
						strokeWidth: 2.6,
						className: "text-[#80ED99]"
					}) : transport === "unsupported" ? /* @__PURE__ */ import_jsx_runtime.jsx(BluetoothOff, {
						size: 15,
						strokeWidth: 2.5,
						className: "text-[#FF9E8A]"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Bluetooth, {
						size: 15,
						strokeWidth: 2.6
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.title })]
				}), (isConnected || isHosting || isConnecting) && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onDisconnect,
					className: "flex items-center gap-1 rounded-lg bg-[#3A221D] hover:bg-[#5E2A22] border border-[#FF856E]/55 px-2 py-1 text-[11px] font-display font-bold text-[#FFD5CC] cursor-pointer transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Unplug, {
						size: 12,
						strokeWidth: 2.5
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.disconnectBtn })]
				})]
			}),
			isConnected && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 rounded-xl bg-[#183024]/90 border border-[#80ED99]/60 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#B8F7C8]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-[#80ED99] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "truncate",
					children: role === "host" ? b.connectedHost(peerName) : b.connectedGuest(peerName)
				})]
			}),
			isHosting && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 rounded-xl bg-[#1B2B40]/90 border border-[#62B6FF]/55 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#CFEAFF]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, {
					size: 14,
					className: "animate-spin shrink-0 text-[#62B6FF]"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.waitingHost })]
			}),
			isConnecting && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 rounded-xl bg-[#1B2B40]/90 border border-[#62B6FF]/55 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#CFEAFF]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, {
					size: 14,
					className: "animate-spin shrink-0 text-[#62B6FF]"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "truncate",
					children: b.connecting
				})]
			}),
			!isConnected && !isHosting && !isConnecting && errorCode && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-xl bg-[#3B1914]/90 border border-[#FF856E]/60 px-2.5 py-1.5 text-[11px] font-medium text-[#FFD2C9] leading-snug",
				children: mapErrorText(lang, errorCode)
			}),
			!isConnected && !isHosting && !isConnecting && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				transport === "native" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onHost,
						className: "flex items-center justify-center gap-1.5 rounded-xl bg-[#80ED99] hover:bg-[#95F4AA] text-[#1A2E20] px-2.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bluetooth, {
							size: 15,
							strokeWidth: 2.6
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.hostBtn })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onToggleJoin,
						className: "flex items-center justify-center gap-1.5 rounded-xl bg-[#62B6FF] hover:bg-[#7AC3FF] text-[#10263D] px-2.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, {
							size: 15,
							strokeWidth: 2.6
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.joinBtn })]
					})]
				}),
				transport === "web-client" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onConnectWebBt,
						className: "w-full flex items-center justify-center gap-1.5 rounded-xl bg-[#62B6FF] hover:bg-[#7AC3FF] text-[#10263D] px-3 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bluetooth, {
							size: 15,
							strokeWidth: 2.6
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.webJoinBtn })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[10px] sm:text-[11px] [@media(max-height:520px)]:text-[10px] text-[#E6DEC8]/90 leading-snug text-center text-balance",
						children: b.browserNotice
					})]
				}),
				transport === "unsupported" && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[10px] sm:text-[11px] [@media(max-height:520px)]:text-[10px] text-[#FFE0CC]/92 leading-snug text-center text-balance",
					children: b.unsupportedNotice
				})
			] }),
			transport === "native" && showDevicePicker && !isConnected && !isHosting && !isConnecting && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col gap-1.5 pt-1 border-t border-[#FFF3C4]/15",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-display font-bold text-[#FBF3D5]/90",
						children: b.pairedDevices
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onRefreshDevices,
							"aria-label": b.refreshBtn,
							className: "p-1 rounded-lg bg-[#2E2019] hover:bg-[#443025] text-[#FFF3C4] cursor-pointer",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, {
								size: 12,
								strokeWidth: 2.5
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onOpenSettings,
							className: "flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-[#2E2019] hover:bg-[#443025] text-[10px] font-display font-bold text-[#FFF3C4] cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Settings, {
								size: 11,
								strokeWidth: 2.4
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: b.settingsBtn })]
						})]
					})]
				}), pairedDevices.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[10px] text-[#E6DEC8]/85 leading-snug py-1",
					children: b.noPairedDevices
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "max-h-28 overflow-y-auto flex flex-col gap-1 pr-0.5",
					children: pairedDevices.map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onConnectDevice(d),
						className: "w-full flex items-center justify-between gap-2 rounded-xl bg-[#2A1D16] hover:bg-[#3A2B20] border border-[#62B6FF]/35 px-2.5 py-1.5 text-left cursor-pointer transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-display text-xs font-bold text-[#FFFDF5] truncate",
							children: d.name
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[10px] font-mono text-[#9FD6FF]/80 shrink-0",
							children: d.address.slice(-5)
						})]
					}, d.address))
				})]
			})
		]
	});
}
// src/game/goalDoors.ts
var INK$5 = "#2C1A12";
function roundRect$4(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
function drawDoorPortalBase(ctx, cx, gy, halfW, height, colors, time) {
	const archY = gy - height + halfW;
	const pulse = .88 + Math.sin(time * 4) * .12;
	const grad = ctx.createRadialGradient(cx, gy - height * .48, 4, cx, gy - height * .45, height * .65);
	grad.addColorStop(0, colors[0]);
	grad.addColorStop(.55, colors[1]);
	grad.addColorStop(1, colors[2]);
	ctx.save();
	ctx.globalAlpha = pulse;
	ctx.fillStyle = grad;
	ctx.beginPath();
	ctx.moveTo(cx - halfW, gy);
	ctx.lineTo(cx - halfW, archY);
	ctx.arc(cx, archY, halfW, Math.PI, 0);
	ctx.lineTo(cx + halfW, gy);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(cx - halfW, gy);
	ctx.lineTo(cx - halfW, archY);
	ctx.arc(cx, archY, halfW, Math.PI, 0);
	ctx.lineTo(cx + halfW, gy);
	ctx.closePath();
	ctx.stroke();
}
function drawMeadowDoor(ctx, cx, gy, time) {
	const stoneGrad = ctx.createLinearGradient(cx - 48, gy - 110, cx + 48, gy);
	stoneGrad.addColorStop(0, "#FFF1CC");
	stoneGrad.addColorStop(1, "#D6B882");
	ctx.fillStyle = stoneGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 48, gy);
	ctx.lineTo(cx - 48, gy - 58);
	ctx.arc(cx, gy - 58, 48, Math.PI, 0);
	ctx.lineTo(cx + 48, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "rgba(92, 60, 45, 0.35)";
	ctx.lineWidth = 1.6;
	ctx.beginPath();
	ctx.moveTo(cx - 48, gy - 26);
	ctx.lineTo(cx + 48, gy - 26);
	ctx.moveTo(cx - 48, gy - 50);
	ctx.lineTo(cx + 48, gy - 50);
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#FFFCE0",
		"#FFD85C",
		"#F29C2E"
	], time);
	for (let i = 0; i < 7; i++) {
		const a = Math.PI + i / 6 * Math.PI;
		const vx = cx + Math.cos(a) * 43;
		const vy = gy - 58 + Math.sin(a) * 43;
		ctx.fillStyle = i % 2 === 0 ? "#5FA848" : "#8AD066";
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.ellipse(vx, vy, 8, 5, a + .5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		if (i === 1 || i === 3 || i === 5) {
			ctx.fillStyle = i === 3 ? "#FFFFFF" : "#FFB5C6";
			ctx.beginPath();
			ctx.arc(vx, vy - 2, 4, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#F7C93A";
			ctx.beginPath();
			ctx.arc(vx, vy - 2, 1.8, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	ctx.fillStyle = "#F48C25";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.6;
	ctx.beginPath();
	ctx.arc(cx, gy - 110, 12, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#58A84D";
	ctx.beginPath();
	ctx.ellipse(cx + 6, gy - 122, 8, 4, -.45, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
}
function drawForestDoor(ctx, cx, gy, time) {
	const barkGrad = ctx.createLinearGradient(cx - 56, gy - 110, cx + 56, gy);
	barkGrad.addColorStop(0, "#7E5438");
	barkGrad.addColorStop(.5, "#5D3C25");
	barkGrad.addColorStop(1, "#3D2516");
	ctx.fillStyle = barkGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.4;
	ctx.beginPath();
	ctx.moveTo(cx - 58, gy);
	ctx.quadraticCurveTo(cx - 46, gy - 26, cx - 44, gy - 72);
	ctx.quadraticCurveTo(cx - 44, gy - 118, cx, gy - 122);
	ctx.quadraticCurveTo(cx + 46, gy - 118, cx + 44, gy - 72);
	ctx.quadraticCurveTo(cx + 46, gy - 26, cx + 58, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "rgba(30, 16, 10, 0.45)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(cx - 34, gy - 18);
	ctx.quadraticCurveTo(cx - 39, gy - 58, cx - 28, gy - 98);
	ctx.moveTo(cx + 32, gy - 14);
	ctx.quadraticCurveTo(cx + 39, gy - 56, cx + 27, gy - 94);
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 74, [
		"#EEFFD0",
		"#7FE088",
		"#227547"
	], time);
	ctx.fillStyle = "#4B9A4A";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.6;
	ctx.beginPath();
	ctx.moveTo(cx - 48, gy - 78);
	ctx.quadraticCurveTo(cx - 28, gy - 126, cx, gy - 126);
	ctx.quadraticCurveTo(cx + 28, gy - 126, cx + 48, gy - 78);
	ctx.quadraticCurveTo(cx + 34, gy - 68, cx + 24, gy - 82);
	ctx.quadraticCurveTo(cx + 8, gy - 68, cx, gy - 84);
	ctx.quadraticCurveTo(cx - 12, gy - 68, cx - 26, gy - 80);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	for (const [mx, mr, mc] of [[
		-42,
		7,
		"#F05B4B"
	], [
		41,
		6,
		"#FF9E44"
	]]) {
		ctx.fillStyle = "#F5E7B8";
		ctx.fillRect(cx + mx - 2.5, gy - 10, 5, 10);
		ctx.fillStyle = mc;
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.arc(cx + mx, gy - 10, mr, Math.PI, 0);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
	for (let i = 0; i < 3; i++) {
		const fx = cx + Math.sin(time * 2.2 + i * 2.1) * 18;
		const fy = gy - 32 - i * 16 + Math.cos(time * 2.8 + i) * 6;
		ctx.fillStyle = "#FFF99E";
		ctx.beginPath();
		ctx.arc(fx, fy, 2.8, 0, Math.PI * 2);
		ctx.fill();
	}
}
function drawDesertDoor(ctx, cx, gy, time) {
	const sandGrad = ctx.createLinearGradient(cx - 52, gy - 122, cx + 52, gy);
	sandGrad.addColorStop(0, "#FBE2A4");
	sandGrad.addColorStop(.6, "#DFAC64");
	sandGrad.addColorStop(1, "#B37837");
	ctx.fillStyle = sandGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 54, gy);
	ctx.lineTo(cx - 46, gy - 98);
	ctx.lineTo(cx - 54, gy - 110);
	ctx.lineTo(cx + 54, gy - 110);
	ctx.lineTo(cx + 46, gy - 98);
	ctx.lineTo(cx + 54, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#247BA0";
	ctx.fillRect(cx - 48, gy - 104, 96, 12);
	ctx.strokeRect(cx - 48, gy - 104, 96, 12);
	for (let i = -3; i <= 3; i++) {
		ctx.fillStyle = "#F7C93A";
		ctx.fillRect(cx + i * 12 - 3, gy - 101, 6, 6);
	}
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#FFFFE6",
		"#FFCF4D",
		"#D97B1E"
	], time);
	ctx.fillStyle = "#F7C93A";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.2;
	ctx.beginPath();
	ctx.moveTo(cx - 26, gy - 84);
	ctx.quadraticCurveTo(cx - 12, gy - 94, cx, gy - 84);
	ctx.quadraticCurveTo(cx + 12, gy - 94, cx + 26, gy - 84);
	ctx.quadraticCurveTo(cx + 12, gy - 78, cx, gy - 82);
	ctx.quadraticCurveTo(cx - 12, gy - 78, cx - 26, gy - 84);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FF5C35";
	ctx.beginPath();
	ctx.arc(cx, gy - 84, 7.5, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
}
function drawVolcanoDoor(ctx, cx, gy, time) {
	const rockGrad = ctx.createLinearGradient(cx - 52, gy - 116, cx + 52, gy);
	rockGrad.addColorStop(0, "#4E3939");
	rockGrad.addColorStop(.5, "#332425");
	rockGrad.addColorStop(1, "#1E1415");
	ctx.fillStyle = rockGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.4;
	ctx.beginPath();
	ctx.moveTo(cx - 52, gy);
	ctx.lineTo(cx - 54, gy - 52);
	ctx.lineTo(cx - 40, gy - 90);
	ctx.lineTo(cx - 20, gy - 116);
	ctx.lineTo(cx, gy - 106);
	ctx.lineTo(cx + 22, gy - 118);
	ctx.lineTo(cx + 42, gy - 86);
	ctx.lineTo(cx + 54, gy - 50);
	ctx.lineTo(cx + 52, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = `rgba(255, 130, 36, ${.7 + Math.sin(time * 5) * .25})`;
	ctx.lineWidth = 2.6;
	ctx.beginPath();
	ctx.moveTo(cx - 42, gy - 28);
	ctx.lineTo(cx - 36, gy - 52);
	ctx.lineTo(cx - 44, gy - 72);
	ctx.moveTo(cx + 40, gy - 22);
	ctx.lineTo(cx + 34, gy - 48);
	ctx.lineTo(cx + 44, gy - 68);
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#FFF8C4",
		"#FF8E2B",
		"#C22214"
	], time);
	const flicker = Math.sin(time * 13) * 3;
	for (const bx of [-42, 42]) {
		ctx.fillStyle = "#4A383A";
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2.2;
		roundRect$4(ctx, cx + bx - 8, gy - 40, 16, 8, 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF5C1E";
		ctx.beginPath();
		ctx.moveTo(cx + bx - 7, gy - 40);
		ctx.quadraticCurveTo(cx + bx - 5, gy - 58 + flicker, cx + bx, gy - 62 - flicker);
		ctx.quadraticCurveTo(cx + bx + 6, gy - 56 - flicker, cx + bx + 7, gy - 40);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE875";
		ctx.beginPath();
		ctx.arc(cx + bx, gy - 45, 3.8, 0, Math.PI * 2);
		ctx.fill();
	}
}
function drawSkyDoor(ctx, cx, gy, time) {
	for (const side of [-1, 1]) {
		ctx.fillStyle = "#FFFFFF";
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.moveTo(cx + side * 34, gy - 64);
		ctx.quadraticCurveTo(cx + side * 68, gy - 84, cx + side * 64, gy - 102);
		ctx.quadraticCurveTo(cx + side * 46, gy - 92, cx + side * 32, gy - 82);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
	const marbleGrad = ctx.createLinearGradient(cx - 46, gy - 106, cx + 46, gy);
	marbleGrad.addColorStop(0, "#FFFFFF");
	marbleGrad.addColorStop(1, "#CFE5FF");
	ctx.fillStyle = marbleGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 46, gy);
	ctx.lineTo(cx - 46, gy - 60);
	ctx.arc(cx, gy - 60, 46, Math.PI, 0);
	ctx.lineTo(cx + 46, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "#F2C138";
	ctx.lineWidth = 5;
	ctx.beginPath();
	ctx.arc(cx, gy - 60, 39, Math.PI, 0);
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 74, [
		"#FFFFFF",
		"#9AD8FF",
		"#4589F5"
	], time);
	ctx.save();
	ctx.translate(cx, gy - 110);
	ctx.rotate(time * .7);
	ctx.fillStyle = "#FFD94A";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.2;
	ctx.beginPath();
	for (let i = 0; i < 8; i++) {
		const a = i / 8 * Math.PI * 2;
		const r = i % 2 === 0 ? 15 : 8;
		if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
		else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
	}
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.restore();
}
function drawFortressDoor(ctx, cx, gy, time) {
	const wallGrad = ctx.createLinearGradient(cx - 54, gy - 122, cx + 54, gy);
	wallGrad.addColorStop(0, "#8A7A84");
	wallGrad.addColorStop(1, "#4E4149");
	ctx.fillStyle = wallGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 52, gy);
	ctx.lineTo(cx - 52, gy - 102);
	ctx.lineTo(cx - 42, gy - 102);
	ctx.lineTo(cx - 42, gy - 116);
	ctx.lineTo(cx - 24, gy - 116);
	ctx.lineTo(cx - 24, gy - 102);
	ctx.lineTo(cx - 10, gy - 102);
	ctx.lineTo(cx - 10, gy - 116);
	ctx.lineTo(cx + 10, gy - 116);
	ctx.lineTo(cx + 10, gy - 102);
	ctx.lineTo(cx + 24, gy - 102);
	ctx.lineTo(cx + 24, gy - 116);
	ctx.lineTo(cx + 42, gy - 116);
	ctx.lineTo(cx + 42, gy - 102);
	ctx.lineTo(cx + 52, gy - 102);
	ctx.lineTo(cx + 52, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#FFF6B5",
		"#FFB940",
		"#C45324"
	], time);
	ctx.strokeStyle = "#2B2429";
	ctx.lineWidth = 3.4;
	for (const bx of [
		-16,
		-5,
		6,
		17
	]) {
		ctx.beginPath();
		ctx.moveTo(cx + bx, gy - 72);
		ctx.lineTo(cx + bx, gy - 50);
		ctx.stroke();
	}
	ctx.beginPath();
	ctx.moveTo(cx - 24, gy - 60);
	ctx.lineTo(cx + 24, gy - 60);
	ctx.stroke();
	ctx.fillStyle = "#D44E49";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.4;
	roundRect$4(ctx, cx - 14, gy - 100, 28, 22, 4);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#F7D560";
	ctx.beginPath();
	ctx.moveTo(cx - 8, gy - 84);
	ctx.lineTo(cx - 8, gy - 94);
	ctx.lineTo(cx - 3, gy - 88);
	ctx.lineTo(cx, gy - 96);
	ctx.lineTo(cx + 3, gy - 88);
	ctx.lineTo(cx + 8, gy - 94);
	ctx.lineTo(cx + 8, gy - 84);
	ctx.closePath();
	ctx.fill();
}
function drawNightDoor(ctx, cx, gy, time) {
	const gateGrad = ctx.createLinearGradient(cx - 48, gy - 118, cx + 48, gy);
	gateGrad.addColorStop(0, "#443B64");
	gateGrad.addColorStop(1, "#1E1832");
	ctx.fillStyle = gateGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 50, gy);
	ctx.lineTo(cx - 46, gy - 76);
	ctx.lineTo(cx, gy - 118);
	ctx.lineTo(cx + 46, gy - 76);
	ctx.lineTo(cx + 50, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 74, [
		"#E6FFFF",
		"#72DDF7",
		"#5E38A8"
	], time);
	ctx.fillStyle = "#FFEFA8";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.2;
	ctx.beginPath();
	ctx.arc(cx, gy - 92, 11, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#31294B";
	ctx.beginPath();
	ctx.arc(cx + 5, gy - 94, 8.5, 0, Math.PI * 2);
	ctx.fill();
	for (const px of [-40, 40]) {
		ctx.fillStyle = "#F2821E";
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.ellipse(cx + px, gy - 10, 10, 8.5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFF59C";
		ctx.fillRect(cx + px - 4, gy - 13, 2.5, 2.5);
		ctx.fillRect(cx + px + 1.5, gy - 13, 2.5, 2.5);
	}
}
function drawIceDoor(ctx, cx, gy, time) {
	const iceGrad = ctx.createLinearGradient(cx - 50, gy - 118, cx + 50, gy);
	iceGrad.addColorStop(0, "#FFFFFF");
	iceGrad.addColorStop(.5, "#AEE8FF");
	iceGrad.addColorStop(1, "#4C9EDB");
	ctx.fillStyle = iceGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 52, gy);
	ctx.lineTo(cx - 50, gy - 62);
	ctx.lineTo(cx - 28, gy - 104);
	ctx.lineTo(cx, gy - 116);
	ctx.lineTo(cx + 28, gy - 104);
	ctx.lineTo(cx + 50, gy - 62);
	ctx.lineTo(cx + 52, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#F0FFFF",
		"#63F5D2",
		"#3B78E7"
	], time);
	ctx.fillStyle = "#E8FAFF";
	ctx.strokeStyle = "#2B5B84";
	ctx.lineWidth = 1.8;
	for (const [ix, ih] of [
		[-22, 12],
		[-10, 17],
		[2, 14],
		[14, 18],
		[24, 11]
	]) {
		ctx.beginPath();
		ctx.moveTo(cx + ix - 4, gy - 72);
		ctx.lineTo(cx + ix, gy - 72 + ih);
		ctx.lineTo(cx + ix + 4, gy - 72);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
	ctx.save();
	ctx.translate(cx, gy - 98);
	ctx.rotate(time * .55);
	ctx.strokeStyle = "#FFFFFF";
	ctx.lineWidth = 3;
	for (let i = 0; i < 3; i++) {
		ctx.rotate(Math.PI / 3);
		ctx.beginPath();
		ctx.moveTo(-10, 0);
		ctx.lineTo(10, 0);
		ctx.stroke();
	}
	ctx.restore();
}
function drawOceanDoor(ctx, cx, gy, time) {
	for (const [side, col] of [[-1, "#FF7D8E"], [1, "#FF9E6B"]]) {
		ctx.fillStyle = col;
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(cx + side * 44, gy - 12);
		ctx.quadraticCurveTo(cx + side * 66, gy - 32, cx + side * 56, gy - 58);
		ctx.quadraticCurveTo(cx + side * 50, gy - 44, cx + side * 42, gy - 48);
		ctx.quadraticCurveTo(cx + side * 56, gy - 68, cx + side * 40, gy - 82);
		ctx.quadraticCurveTo(cx + side * 34, gy - 62, cx + side * 32, gy - 14);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
	const archGrad = ctx.createLinearGradient(cx - 44, gy - 108, cx + 44, gy);
	archGrad.addColorStop(0, "#62B6CB");
	archGrad.addColorStop(1, "#1B5E78");
	ctx.fillStyle = archGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 46, gy);
	ctx.lineTo(cx - 46, gy - 56);
	ctx.arc(cx, gy - 56, 46, Math.PI, 0);
	ctx.lineTo(cx + 46, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 74, [
		"#DCFFFF",
		"#2EC4B6",
		"#0A4B6E"
	], time);
	ctx.fillStyle = "#FFF5F8";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.arc(cx, gy - 102, 12, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FFFFFF";
	ctx.beginPath();
	ctx.arc(cx - 4, gy - 106, 4, 0, Math.PI * 2);
	ctx.fill();
	for (let i = 0; i < 4; i++) {
		const by = gy - (time * 28 + i * 20) % 68 - 6;
		const bx = cx + Math.sin(time * 3 + i * 1.7) * 14;
		ctx.strokeStyle = "rgba(255,255,255,0.8)";
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.arc(bx, by, 3.2 + i % 2, 0, Math.PI * 2);
		ctx.stroke();
	}
}
function drawFactoryDoor(ctx, cx, gy, time) {
	for (const [gxOff, dir] of [[-46, 1], [46, -1]]) {
		ctx.save();
		ctx.translate(cx + gxOff, gy - 68);
		ctx.rotate(time * 1.4 * dir);
		ctx.fillStyle = "#C98A3C";
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		for (let i = 0; i < 12; i++) {
			const a = i / 12 * Math.PI * 2;
			const r = i % 2 === 0 ? 18 : 12;
			if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
			else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
		}
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#4A3A32";
		ctx.beginPath();
		ctx.arc(0, 0, 5, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
	const metalGrad = ctx.createLinearGradient(cx - 46, gy - 110, cx + 46, gy);
	metalGrad.addColorStop(0, "#96887D");
	metalGrad.addColorStop(.5, "#6B5D54");
	metalGrad.addColorStop(1, "#3F3530");
	ctx.fillStyle = metalGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	roundRect$4(ctx, cx - 46, gy - 104, 92, 104, 16);
	ctx.fill();
	ctx.stroke();
	ctx.save();
	ctx.beginPath();
	roundRect$4(ctx, cx - 38, gy - 98, 76, 12, 4);
	ctx.clip();
	ctx.fillStyle = "#F7C93A";
	ctx.fillRect(cx - 40, gy - 100, 80, 16);
	ctx.fillStyle = "#2B221E";
	for (let x = -48; x < 48; x += 16) {
		ctx.beginPath();
		ctx.moveTo(cx + x, gy - 86);
		ctx.lineTo(cx + x + 8, gy - 86);
		ctx.lineTo(cx + x + 16, gy - 100);
		ctx.lineTo(cx + x + 8, gy - 100);
		ctx.closePath();
		ctx.fill();
	}
	ctx.restore();
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2;
	roundRect$4(ctx, cx - 38, gy - 98, 76, 12, 4);
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 74, [
		"#FFF8C9",
		"#FFB03A",
		"#BD4E1A"
	], time);
	ctx.fillStyle = "#E5B263";
	for (const [rx, ry] of [
		[-38, -14],
		[38, -14],
		[-38, -48],
		[38, -48],
		[-38, -76],
		[38, -76]
	]) {
		ctx.beginPath();
		ctx.arc(cx + rx, gy + ry, 3, 0, Math.PI * 2);
		ctx.fill();
	}
}
function drawCrystalDoor(ctx, cx, gy, time) {
	for (const [sx, sy, rot, col] of [
		[
			-46,
			-12,
			-.35,
			"#9B5DE5"
		],
		[
			-34,
			-56,
			-.25,
			"#C77DFF"
		],
		[
			46,
			-12,
			.35,
			"#7B2CBF"
		],
		[
			34,
			-56,
			.25,
			"#E0AAFF"
		]
	]) {
		ctx.save();
		ctx.translate(cx + sx, gy + sy);
		ctx.rotate(rot);
		ctx.fillStyle = col;
		ctx.strokeStyle = INK$5;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.moveTo(-12, 16);
		ctx.lineTo(-6, -24);
		ctx.lineTo(0, -38);
		ctx.lineTo(8, -22);
		ctx.lineTo(12, 16);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
	}
	const rockGrad = ctx.createLinearGradient(cx - 46, gy - 110, cx + 46, gy);
	rockGrad.addColorStop(0, "#5A3A7A");
	rockGrad.addColorStop(1, "#29173D");
	ctx.fillStyle = rockGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 48, gy);
	ctx.lineTo(cx - 44, gy - 68);
	ctx.lineTo(cx, gy - 112);
	ctx.lineTo(cx + 44, gy - 68);
	ctx.lineTo(cx + 48, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 27, 75, [
		"#FFFFFF",
		"#FF9CEE",
		"#5E60CE"
	], time);
	const bob = Math.sin(time * 3.5) * 4;
	ctx.fillStyle = "#72EFDD";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.moveTo(cx, gy - 126 + bob);
	ctx.lineTo(cx + 12, gy - 108 + bob);
	ctx.lineTo(cx, gy - 90 + bob);
	ctx.lineTo(cx - 12, gy - 108 + bob);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
}
function drawSpaceDoor(ctx, cx, gy, time) {
	const frameGrad = ctx.createLinearGradient(cx - 50, gy - 116, cx + 50, gy);
	frameGrad.addColorStop(0, "#E2ECFA");
	frameGrad.addColorStop(.5, "#8A9BB8");
	frameGrad.addColorStop(1, "#3D4B66");
	ctx.fillStyle = frameGrad;
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 3.2;
	ctx.beginPath();
	ctx.moveTo(cx - 50, gy);
	ctx.lineTo(cx - 52, gy - 62);
	ctx.lineTo(cx - 32, gy - 108);
	ctx.lineTo(cx + 32, gy - 108);
	ctx.lineTo(cx + 52, gy - 62);
	ctx.lineTo(cx + 50, gy);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	drawDoorPortalBase(ctx, cx, gy, 28, 76, [
		"#FFFFFF",
		"#64DFDF",
		"#3A0CA3"
	], time);
	ctx.save();
	ctx.translate(cx, gy - 42);
	ctx.rotate(time * 2.1);
	ctx.strokeStyle = "#9BF6FF";
	ctx.lineWidth = 2.6;
	ctx.setLineDash([7, 7]);
	ctx.beginPath();
	ctx.arc(0, 0, 19, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();
	for (let i = 0; i < 3; i++) {
		ctx.fillStyle = Math.floor(time * 5) % 3 === i ? "#72EFDD" : "#26334D";
		ctx.fillRect(cx - 42, gy - 22 - i * 18, 8, 6);
		ctx.fillRect(cx + 34, gy - 22 - i * 18, 8, 6);
	}
	ctx.fillStyle = "#4CC9F0";
	ctx.strokeStyle = INK$5;
	ctx.lineWidth = 2.2;
	ctx.beginPath();
	ctx.arc(cx, gy - 114, 7.5, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
}
function drawThemedGoalDoor(ctx, level, time) {
	const cx = level.goal.col * 48 + 16;
	const gy = (level.goal.row + 2) * 48;
	ctx.save();
	switch (level.theme) {
		case "meadow":
			drawMeadowDoor(ctx, cx, gy, time);
			break;
		case "forest":
			drawForestDoor(ctx, cx, gy, time);
			break;
		case "desert":
			drawDesertDoor(ctx, cx, gy, time);
			break;
		case "volcano":
			drawVolcanoDoor(ctx, cx, gy, time);
			break;
		case "sky":
			drawSkyDoor(ctx, cx, gy, time);
			break;
		case "fortress":
			drawFortressDoor(ctx, cx, gy, time);
			break;
		case "night":
			drawNightDoor(ctx, cx, gy, time);
			break;
		case "ice":
			drawIceDoor(ctx, cx, gy, time);
			break;
		case "ocean":
			drawOceanDoor(ctx, cx, gy, time);
			break;
		case "factory":
			drawFactoryDoor(ctx, cx, gy, time);
			break;
		case "crystal":
			drawCrystalDoor(ctx, cx, gy, time);
			break;
		case "space": drawSpaceDoor(ctx, cx, gy, time);
	}
	ctx.restore();
}
// src/game/hats.ts
var INK$4 = "#2C1A12";
function roundRect$3(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
var HAT_GRAD_CACHE = /* @__PURE__ */ new WeakMap();
function getHatGrad(ctx, key, x0, y0, x1, y1, stops) {
	let map = HAT_GRAD_CACHE.get(ctx);
	if (!map) {
		map = /* @__PURE__ */ new Map();
		HAT_GRAD_CACHE.set(ctx, map);
	}
	const existing = map.get(key);
	if (existing) return existing;
	const g = ctx.createLinearGradient(x0, y0, x1, y1);
	for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
	map.set(key, g);
	return g;
}
/**
* Draws one of 6 funny comic hats centered at bottom edge (x, y).
* Used both as a floating brick-drop pickup and perched atop the avatar's head.
*/
function drawFunnyHat(ctx, hatId, x, y, scale = 1, time = 0) {
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(scale, scale);
	ctx.strokeStyle = INK$4;
	ctx.lineWidth = 2.4;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	if (hatId === "party") {
		ctx.fillStyle = getHatGrad(ctx, "party", -10, -2, 10, -24, [
			[0, "#FF5E99"],
			[.5, "#FFD94A"],
			[1, "#5CE1E6"]
		]);
		ctx.beginPath();
		ctx.moveTo(-10, 0);
		ctx.lineTo(0, -25);
		ctx.lineTo(10, 0);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#FFFFFF";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-7, -7);
		ctx.lineTo(6, -10);
		ctx.moveTo(-4, -15);
		ctx.lineTo(3, -17);
		ctx.stroke();
		ctx.strokeStyle = INK$4;
		ctx.lineWidth = 2.2;
		ctx.fillStyle = "#FFE45E";
		ctx.beginPath();
		ctx.arc(0, -25.5, 3.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (hatId === "propeller") {
		ctx.fillStyle = "#4E9AF1";
		ctx.beginPath();
		ctx.arc(0, 0, 10.5, Math.PI, 0);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F8D947";
		ctx.beginPath();
		ctx.moveTo(-3, 0);
		ctx.lineTo(0, -10.5);
		ctx.lineTo(4, -9.7);
		ctx.lineTo(4, 0);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#FF6B6B";
		roundRect$3(ctx, -11.5, -2.5, 23, 4.5, 2.2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = INK$4;
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(0, -10.5);
		ctx.lineTo(0, -16.5);
		ctx.stroke();
		const bladeSpan = 4 + Math.abs(Math.sin(time * 22)) * 9;
		ctx.fillStyle = "#FFE066";
		roundRect$3(ctx, -bladeSpan, -18.5, bladeSpan * 2, 3.6, 1.8);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF4D4D";
		ctx.beginPath();
		ctx.arc(0, -16.7, 2.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (hatId === "viking") {
		ctx.fillStyle = "#FFF5D6";
		ctx.beginPath();
		ctx.moveTo(-8, -6);
		ctx.quadraticCurveTo(-18, -10, -16, -22);
		ctx.quadraticCurveTo(-12, -13, -7, -11);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(8, -6);
		ctx.quadraticCurveTo(18, -10, 16, -22);
		ctx.quadraticCurveTo(12, -13, 7, -11);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = getHatGrad(ctx, "viking", -10, -16, 10, 0, [
			[0, "#CBD5E1"],
			[.55, "#94A3B8"],
			[1, "#475569"]
		]);
		ctx.beginPath();
		ctx.arc(0, -1, 10.5, Math.PI, 0);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7C948";
		roundRect$3(ctx, -11.5, -3.5, 23, 4.5, 2);
		ctx.fill();
		ctx.stroke();
	} else if (hatId === "ducky") {
		const bob = Math.sin(time * 7) * .8;
		ctx.fillStyle = "#FFE047";
		ctx.beginPath();
		ctx.ellipse(-1, -6 + bob, 11, 7, -.05, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F4C430";
		ctx.beginPath();
		ctx.ellipse(-2, -5.5 + bob, 5, 3, -.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE047";
		ctx.beginPath();
		ctx.arc(6.5, -13.5 + bob, 6.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF7B25";
		ctx.beginPath();
		ctx.ellipse(13, -12.5 + bob, 4.2, 2.2, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = INK$4;
		ctx.beginPath();
		ctx.arc(8.2, -14.8 + bob, 1.3, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.arc(7.8, -15.3 + bob, .45, 0, Math.PI * 2);
		ctx.fill();
	} else if (hatId === "sombrero") {
		ctx.fillStyle = "#F4C760";
		ctx.beginPath();
		ctx.ellipse(0, -1, 17, 5.5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#E53E3E";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-12, .5);
		ctx.lineTo(-7, -2);
		ctx.lineTo(-2, .5);
		ctx.lineTo(3, -2);
		ctx.lineTo(8, .5);
		ctx.lineTo(12, -1.5);
		ctx.stroke();
		ctx.strokeStyle = INK$4;
		ctx.lineWidth = 2.4;
		ctx.fillStyle = "#F7D560";
		ctx.beginPath();
		ctx.moveTo(-7.5, -2.5);
		ctx.quadraticCurveTo(-5, -18, 0, -18);
		ctx.quadraticCurveTo(5, -18, 7.5, -2.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#36B37E";
		roundRect$3(ctx, -7, -7, 14, 3.6, 1.5);
		ctx.fill();
		for (const px of [
			-14,
			-7,
			0,
			7,
			14
		]) {
			ctx.fillStyle = px % 2 === 0 ? "#FF5E99" : "#5CE1E6";
			ctx.beginPath();
			ctx.arc(px, 3, 2, 0, Math.PI * 2);
			ctx.fill();
		}
	} else {
		ctx.fillStyle = getHatGrad(ctx, "tophat", -8, -22, 8, 0, [
			[0, "#44415A"],
			[.4, "#242233"],
			[1, "#12101C"]
		]);
		roundRect$3(ctx, -8.5, -22, 17, 20, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#E03E4E";
		ctx.fillRect(-8, -7, 16, 4.5);
		ctx.fillStyle = "#2B283C";
		roundRect$3(ctx, -14, -3.5, 28, 4.5, 2.2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(255,255,255,0.28)";
		ctx.fillRect(-5.5, -19.5, 2.8, 11);
	}
	ctx.restore();
}
// src/game/newEntities.ts
var INK$3 = "#2C1A12";
function roundRect$2(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
var GEAR_POINTS = Array.from({ length: 24 }, (_, t) => {
	const a = t / 24 * Math.PI * 2;
	const r = t % 2 === 0 ? 1 : .82;
	return [Math.cos(a) * r, Math.sin(a) * r];
});
var spaceNebulaCache = null;
var planetGradCache = /* @__PURE__ */ new WeakMap();
function drawCachedSpaceNebula(ctx, w, h) {
	const key = `${Math.round(w)}x${Math.round(h)}`;
	if (!spaceNebulaCache || spaceNebulaCache.key !== key) {
		if (typeof document === "undefined") return;
		const off = document.createElement("canvas");
		off.width = Math.max(1, Math.round(w));
		off.height = Math.max(1, Math.round(h * .78));
		const octx = off.getContext("2d");
		if (!octx) return;
		const neb1 = octx.createRadialGradient(w * .28, h * .28, 20, w * .28, h * .28, w * .36);
		neb1.addColorStop(0, "rgba(138, 76, 255, 0.34)");
		neb1.addColorStop(.55, "rgba(92, 48, 198, 0.14)");
		neb1.addColorStop(1, "rgba(92, 48, 198, 0)");
		octx.fillStyle = neb1;
		octx.fillRect(0, 0, off.width, off.height);
		const neb2 = octx.createRadialGradient(w * .72, h * .34, 16, w * .72, h * .34, w * .32);
		neb2.addColorStop(0, "rgba(64, 224, 255, 0.26)");
		neb2.addColorStop(.55, "rgba(42, 148, 200, 0.11)");
		neb2.addColorStop(1, "rgba(42, 148, 200, 0)");
		octx.fillStyle = neb2;
		octx.fillRect(0, 0, off.width, off.height);
		spaceNebulaCache = {
			key,
			canvas: off
		};
	}
	ctx.drawImage(spaceNebulaCache.canvas, 0, 0, w, h * .78);
}
function isNewBiomeTheme(theme) {
	return theme === "ice" || theme === "ocean" || theme === "factory" || theme === "crystal" || theme === "space";
}
function drawNewBiomeBackground(ctx, w, h, theme, camX, time) {
	const bands = theme === "ice" ? [
		"#264A85",
		"#3E73BA",
		"#67A1DF",
		"#9CCBF2",
		"#DCEEFF"
	] : theme === "ocean" ? [
		"#0A3954",
		"#0F5978",
		"#157B96",
		"#219EB0",
		"#48C4C4"
	] : theme === "factory" ? [
		"#2D1E22",
		"#492D29",
		"#6B3D2D",
		"#995331",
		"#C8783A"
	] : theme === "crystal" ? [
		"#190E2B",
		"#281542",
		"#3A1E5F",
		"#512A82",
		"#6B3FA0"
	] : [
		"#050614",
		"#090B22",
		"#101235",
		"#191B4C",
		"#242264"
	];
	const bandH = Math.ceil(h / bands.length);
	for (let i = 0; i < bands.length; i++) {
		ctx.fillStyle = bands[i];
		ctx.fillRect(0, i * bandH, w, bandH + 1);
	}
	const hillBase = h * .7;
	if (theme === "ice") {
		ctx.save();
		for (let b = 0; b < 2; b++) {
			ctx.fillStyle = b === 0 ? "rgba(105, 255, 218, 0.22)" : "rgba(142, 188, 255, 0.18)";
			ctx.beginPath();
			ctx.moveTo(0, h * .22 + b * 40);
			for (let x = 0; x <= w; x += 48) {
				const y = h * .2 + b * 42 + Math.sin(x * .008 + time * .8 + b) * 28;
				ctx.lineTo(x, y);
			}
			ctx.lineTo(w, h * .34 + b * 40);
			for (let x = w; x >= 0; x -= 48) {
				const y = h * .33 + b * 42 + Math.sin(x * .008 + time * .8 + b) * 28;
				ctx.lineTo(x, y);
			}
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
		for (let layer = 0; layer < 2; layer++) {
			ctx.fillStyle = layer === 0 ? "#5F8FBE" : "#8FC2E8";
			ctx.strokeStyle = layer === 0 ? "rgba(38, 74, 133, 0.6)" : "#356091";
			ctx.lineWidth = layer === 0 ? 2 : 2.2;
			ctx.beginPath();
			ctx.moveTo(0, h);
			const step = layer === 0 ? 116 : 96;
			const spd = layer === 0 ? .12 : .22;
			const offset = camX * spd % step;
			const peakList = [];
			for (let x = -step; x <= w + step * 2; x += step) {
				const idx = Math.floor((x + camX * spd) / step);
				const peakH = (layer === 0 ? 155 : 108) + Math.abs(idx * 53) % 62;
				const px = x - offset + step * .5;
				const py = hillBase - peakH;
				ctx.lineTo(x - offset, hillBase - peakH * .32 + 12);
				ctx.lineTo(px, py);
				if (layer === 1) peakList.push({
					px,
					py
				});
			}
			ctx.lineTo(w, h);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			if (layer === 1) {
				ctx.fillStyle = "rgba(235, 248, 255, 0.88)";
				for (let p = 0; p < peakList.length; p++) {
					const { px, py } = peakList[p];
					ctx.beginPath();
					ctx.moveTo(px, py + 1.5);
					ctx.lineTo(px - 17, py + 28);
					ctx.lineTo(px - 5, py + 22);
					ctx.lineTo(px + 3, py + 30);
					ctx.lineTo(px + 16, py + 26);
					ctx.closePath();
					ctx.fill();
				}
			}
		}
		ctx.fillStyle = "#FFFFFF";
		for (let i = 0; i < 30; i++) {
			const sx = ((i * 97 - camX * .35 + time * (16 + i % 4 * 8)) % w + w) % w;
			const sy = (i * 61 + time * (32 + i % 5 * 9)) % h;
			ctx.globalAlpha = .55 + i % 3 * .15;
			ctx.beginPath();
			ctx.arc(sx, sy, 2 + i % 3, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
		return;
	}
	if (theme === "ocean") {
		ctx.save();
		for (let i = 0; i < 6; i++) {
			const rx = (i * 260 - camX * .08 + Math.sin(time * .7 + i) * 35) % (w + 260) - 100;
			ctx.fillStyle = "rgba(200, 255, 248, 0.11)";
			ctx.beginPath();
			ctx.moveTo(rx, 0);
			ctx.lineTo(rx + 68, 0);
			ctx.lineTo(rx + 180, h);
			ctx.lineTo(rx + 42, h);
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
		ctx.fillStyle = "#11637E";
		ctx.strokeStyle = "#07354A";
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(0, h);
		for (let x = -48; x <= w + 96; x += 48) {
			const wx = x + camX * .15;
			ctx.lineTo(x, hillBase - 78 - Math.sin(wx * .006) * 42 - Math.cos(wx * .013) * 20);
		}
		ctx.lineTo(w, h);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#1A8588";
		ctx.lineWidth = 7;
		ctx.lineCap = "round";
		for (let i = 0; i < 10; i++) {
			const kx = ((i * 190 - camX * .28) % (w + 180) + (w + 180)) % (w + 180) - 90;
			const sway = Math.sin(time * 1.9 + i * 1.2) * 18;
			ctx.beginPath();
			ctx.moveTo(kx, h);
			ctx.quadraticCurveTo(kx + sway, h - 120, kx - sway * .6, h - 220 - i % 3 * 45);
			ctx.stroke();
		}
		for (let i = 0; i < 18; i++) {
			const bx = ((i * 113 + Math.sin(time * 1.6 + i) * 22) % w + w) % w;
			const by = h - (time * (28 + i % 4 * 10) + i * 77) % h;
			ctx.strokeStyle = "rgba(220, 255, 255, 0.55)";
			ctx.lineWidth = 1.8;
			ctx.beginPath();
			ctx.arc(bx, by, 3 + i % 5 * 1.4, 0, Math.PI * 2);
			ctx.stroke();
		}
		return;
	}
	if (theme === "factory") {
		for (let i = 0; i < 5; i++) {
			const gx = ((i * 310 - camX * .14) % (w + 260) + (w + 260)) % (w + 260) - 130;
			const gy = 140 + i % 2 * 140;
			const gr = 56 + i % 3 * 24;
			ctx.save();
			ctx.translate(gx, gy);
			ctx.rotate(time * (i % 2 === 0 ? .35 : -.28));
			ctx.fillStyle = "rgba(130, 74, 42, 0.42)";
			ctx.strokeStyle = "rgba(40, 20, 14, 0.55)";
			ctx.lineWidth = 3;
			ctx.beginPath();
			for (let t = 0; t < GEAR_POINTS.length; t++) {
				const [px, py] = GEAR_POINTS[t];
				if (t === 0) ctx.moveTo(px * gr, py * gr);
				else ctx.lineTo(px * gr, py * gr);
			}
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#3C2320";
			ctx.beginPath();
			ctx.arc(0, 0, gr * .35, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
		ctx.fillStyle = "#33201E";
		ctx.strokeStyle = INK$3;
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(0, h);
		for (let x = -120; x <= w + 160; x += 120) {
			const idx = Math.floor((x + camX * .22) / 120);
			const off = camX * .22 % 120;
			const bh = 95 + Math.abs(idx * 37) % 90;
			ctx.lineTo(x - off, hillBase - bh);
			ctx.lineTo(x - off + 84, hillBase - bh);
			if (Math.abs(idx) % 2 === 0) {
				ctx.lineTo(x - off + 84, hillBase - bh - 48);
				ctx.lineTo(x - off + 104, hillBase - bh - 48);
				ctx.lineTo(x - off + 104, hillBase - bh + 20);
			}
			ctx.lineTo(x - off + 120, hillBase - bh + 20);
		}
		ctx.lineTo(w, h);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(255, 232, 204, 0.22)";
		for (let i = 0; i < 12; i++) {
			const px = ((i * 170 - camX * .25 + time * 14) % w + w) % w;
			const py = h - (time * 32 + i * 75) % (h * .72);
			ctx.beginPath();
			ctx.arc(px, py, 12 + i % 4 * 6, 0, Math.PI * 2);
			ctx.fill();
		}
		return;
	}
	if (theme === "crystal") {
		for (let i = 0; i < 14; i++) {
			const sx = ((i * 130 - camX * .16) % (w + 140) + (w + 140)) % (w + 140) - 70;
			const sh = 65 + i % 4 * 32;
			ctx.fillStyle = i % 2 === 0 ? "#7E4AB8" : "#533080";
			ctx.strokeStyle = "#1E0E33";
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(sx - 24, 0);
			ctx.lineTo(sx, sh);
			ctx.lineTo(sx + 24, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		for (let i = 0; i < 9; i++) {
			const cx = ((i * 210 - camX * .24) % (w + 200) + (w + 200)) % (w + 200) - 100;
			const ch = 120 + i % 3 * 45;
			ctx.fillStyle = i % 3 === 0 ? "rgba(114, 239, 221, 0.35)" : "rgba(224, 170, 255, 0.32)";
			ctx.beginPath();
			ctx.moveTo(cx - 26, h);
			ctx.lineTo(cx - 8, hillBase - ch);
			ctx.lineTo(cx + 12, hillBase - ch + 22);
			ctx.lineTo(cx + 32, h);
			ctx.closePath();
			ctx.fill();
		}
		for (let i = 0; i < 22; i++) {
			const mx = ((i * 97 + time * 12 + Math.sin(time + i) * 18) % w + w) % w;
			const my = (i * 67 + Math.cos(time * .9 + i) * 36) % h;
			ctx.fillStyle = i % 2 === 0 ? "#72EFDD" : "#F4B8FF";
			ctx.globalAlpha = .45 + Math.sin(time * 3 + i) * .3;
			ctx.beginPath();
			ctx.arc(mx, my, 2.5 + i % 3, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
		return;
	}
	drawCachedSpaceNebula(ctx, w, h);
	for (let i = 0; i < 48; i++) {
		const sx = ((i * 179 - camX * .04) % w + w) % w;
		const sy = (i * 83 + 17) % Math.max(120, Math.floor(h * .72));
		ctx.globalAlpha = .35 + Math.sin(time * (2 + i % 4) + i) * .45;
		ctx.fillStyle = i % 5 === 0 ? "#9BF6FF" : i % 4 === 0 ? "#FFEFA8" : "#FFFFFF";
		const sz = i % 6 === 0 ? 3.5 : 2.2;
		ctx.fillRect(sx, sy, sz, sz);
	}
	ctx.globalAlpha = 1;
	const px = w * .78 - camX * .02 % 90;
	const py = h * .24;
	ctx.save();
	ctx.translate(px, py);
	ctx.rotate(-.26);
	ctx.strokeStyle = "rgba(148, 224, 255, 0.55)";
	ctx.lineWidth = 10;
	ctx.beginPath();
	ctx.ellipse(0, 0, 96, 22, 0, Math.PI, Math.PI * 2);
	ctx.stroke();
	let pGrad = planetGradCache.get(ctx);
	if (!pGrad) {
		pGrad = ctx.createRadialGradient(-20, -20, 8, 0, 0, 56);
		pGrad.addColorStop(0, "#96F2FF");
		pGrad.addColorStop(.55, "#4A6FA5");
		pGrad.addColorStop(1, "#1B2452");
		planetGradCache.set(ctx, pGrad);
	}
	ctx.fillStyle = pGrad;
	ctx.strokeStyle = "#0D122E";
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.arc(0, 0, 54, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "rgba(182, 238, 255, 0.75)";
	ctx.lineWidth = 9;
	ctx.beginPath();
	ctx.ellipse(0, 0, 96, 22, 0, 0, Math.PI);
	ctx.stroke();
	ctx.restore();
	ctx.fillStyle = "#242A54";
	ctx.strokeStyle = "#101433";
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.moveTo(0, h);
	for (let x = -48; x <= w + 96; x += 48) {
		const wx = x + camX * .16;
		ctx.lineTo(x, hillBase - 42 - Math.abs(Math.sin(wx * .0055)) * 68);
	}
	ctx.lineTo(w, h);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
}
function drawNewProjectile(ctx, proj) {
	const r = proj.radius;
	switch (proj.kind) {
		case "iceShard":
			ctx.fillStyle = "#D4F8FF";
			ctx.strokeStyle = "#1F5C8C";
			ctx.beginPath();
			ctx.moveTo(r + 6, 0);
			ctx.lineTo(-r, -r * .65);
			ctx.lineTo(-r * .4, 0);
			ctx.lineTo(-r, r * .65);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			return true;
		case "inkBlob":
			ctx.fillStyle = "#25264A";
			ctx.strokeStyle = "#72EFDD";
			ctx.beginPath();
			ctx.arc(0, 0, r, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(255,255,255,0.65)";
			ctx.beginPath();
			ctx.arc(-r * .35, -r * .35, r * .28, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "plasma":
			ctx.fillStyle = "#72EFDD";
			ctx.strokeStyle = INK$3;
			ctx.beginPath();
			ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(-2, -2, r * .45, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "crystalShard":
			ctx.fillStyle = "#E0AAFF";
			ctx.strokeStyle = "#3C096C";
			ctx.beginPath();
			ctx.moveTo(0, -r - 3);
			ctx.lineTo(r * .75, 0);
			ctx.lineTo(0, r + 3);
			ctx.lineTo(-r * .75, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			return true;
		case "laser":
			ctx.fillStyle = "#FF5E7E";
			ctx.strokeStyle = "#FFFFFF";
			ctx.lineWidth = 2;
			roundRect$2(ctx, -r - 7, -r * .45, (r + 7) * 2, r * .9, 4);
			ctx.fill();
			ctx.stroke();
			return true;
		default: return false;
	}
}
function drawNewEnemy(ctx, enemy, time, flash) {
	const bob = Math.sin(enemy.walkDist * .22 + enemy.id) * 2.5;
	const wing = Math.sin(time * 13 + enemy.id) * 9;
	switch (enemy.kind) {
		case "yeti":
			ctx.fillStyle = flash ? "#FFF" : "#EDF6FF";
			ctx.beginPath();
			ctx.ellipse(0, -19 + bob, 19, 20, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = flash ? "#FFF" : "#B9DCF7";
			roundRect$2(ctx, -14, -27 + bob, 28, 16, 7);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#738EA8";
			ctx.beginPath();
			ctx.moveTo(-14, -34 + bob);
			ctx.lineTo(-20, -45 + bob);
			ctx.lineTo(-7, -37 + bob);
			ctx.closePath();
			ctx.moveTo(14, -34 + bob);
			ctx.lineTo(20, -45 + bob);
			ctx.lineTo(7, -37 + bob);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#1E2D45";
			ctx.beginPath();
			ctx.arc(-5, -20 + bob, 3, 0, Math.PI * 2);
			ctx.arc(6, -20 + bob, 3, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "iceSlime": {
			const sq = Math.sin(time * 6 + enemy.id) * 2.2;
			ctx.fillStyle = flash ? "#FFF" : "rgba(130, 224, 255, 0.9)";
			ctx.beginPath();
			ctx.moveTo(-18 - sq, 0);
			ctx.quadraticCurveTo(-18, -32 + sq, 0, -30 + sq);
			ctx.quadraticCurveTo(18, -32 + sq, 18 + sq, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.ellipse(-6, -18 + sq, 5, 3, -.4, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = INK$3;
			ctx.beginPath();
			ctx.arc(-4, -10, 2.5, 0, Math.PI * 2);
			ctx.arc(7, -10, 2.5, 0, Math.PI * 2);
			ctx.fill();
			return true;
		}
		case "snowOwl":
			ctx.fillStyle = flash ? "#FFF" : "#FFFFFF";
			ctx.beginPath();
			ctx.moveTo(-6, -18);
			ctx.lineTo(-28, -28 + wing);
			ctx.lineTo(-20, -10 + wing * .4);
			ctx.closePath();
			ctx.moveTo(6, -18);
			ctx.lineTo(28, -28 + wing);
			ctx.lineTo(20, -10 + wing * .4);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.beginPath();
			ctx.ellipse(0, -18, 14, 15, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFBE3B";
			ctx.beginPath();
			ctx.arc(-5, -21, 3.8, 0, Math.PI * 2);
			ctx.arc(5, -21, 3.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#F48C25";
			ctx.beginPath();
			ctx.moveTo(-3, -16);
			ctx.lineTo(3, -16);
			ctx.lineTo(0, -11);
			ctx.closePath();
			ctx.fill();
			return true;
		case "crab": {
			const snap = Math.sin(time * 8 + enemy.id) * .16;
			for (const side of [-1, 1]) {
				ctx.save();
				ctx.translate(side * 19, -20 + bob * .5);
				ctx.rotate(side * (-.3 + snap));
				ctx.fillStyle = flash ? "#FFF" : "#E54B3C";
				ctx.beginPath();
				ctx.arc(0, 0, 8, .3, Math.PI * 2 - .3);
				ctx.lineTo(0, 0);
				ctx.closePath();
				ctx.fill();
				ctx.stroke();
				ctx.restore();
			}
			ctx.fillStyle = flash ? "#FFF" : "#F25F4C";
			ctx.beginPath();
			ctx.ellipse(0, -13 + bob * .4, 17, 11, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			for (const ex of [-6, 6]) {
				ctx.strokeStyle = INK$3;
				ctx.beginPath();
				ctx.moveTo(ex, -22);
				ctx.lineTo(ex, -30);
				ctx.stroke();
				ctx.fillStyle = "#FFFFFF";
				ctx.beginPath();
				ctx.arc(ex, -30, 3.8, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = INK$3;
				ctx.beginPath();
				ctx.arc(ex + 1, -30, 1.8, 0, Math.PI * 2);
				ctx.fill();
			}
			return true;
		}
		case "jellyfish": {
			const pulse = Math.sin(time * 4.5 + enemy.id) * 3;
			ctx.strokeStyle = "#FF9CEE";
			ctx.lineWidth = 2.6;
			for (let t = -2; t <= 2; t++) {
				ctx.beginPath();
				ctx.moveTo(t * 5, -14);
				ctx.quadraticCurveTo(t * 5 + Math.sin(time * 6 + t) * 5, -4, t * 6, 6 + t % 2 * 3);
				ctx.stroke();
			}
			ctx.strokeStyle = INK$3;
			ctx.lineWidth = 2.6;
			ctx.fillStyle = flash ? "#FFF" : "rgba(255, 133, 210, 0.88)";
			ctx.beginPath();
			ctx.arc(0, -16, 16 + pulse * .4, Math.PI, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFF";
			ctx.beginPath();
			ctx.arc(-5, -21, 2.5, 0, Math.PI * 2);
			ctx.arc(5, -21, 2.5, 0, Math.PI * 2);
			ctx.fill();
			return true;
		}
		case "pufferfish": {
			const puff = enemy.state === "windup" ? 4 : Math.sin(time * 4) * 1.5;
			ctx.fillStyle = flash ? "#FFF" : "#F6C453";
			ctx.beginPath();
			for (let i = 0; i < 16; i++) {
				const a = i / 16 * Math.PI * 2;
				const rad = (i % 2 === 0 ? 19 : 14) + puff;
				const px = Math.cos(a) * rad;
				const py = -18 + Math.sin(a) * rad;
				if (i === 0) ctx.moveTo(px, py);
				else ctx.lineTo(px, py);
			}
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFF2C6";
			ctx.beginPath();
			ctx.ellipse(2, -12, 10, 6, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = INK$3;
			ctx.beginPath();
			ctx.arc(6, -21, 2.8, 0, Math.PI * 2);
			ctx.fill();
			return true;
		}
		case "robot": {
			const warn = enemy.state === "windup";
			ctx.fillStyle = flash ? "#FFF" : "#7E8C9A";
			roundRect$2(ctx, -16, -34 + bob, 32, 26, 6);
			ctx.fill();
			ctx.stroke();
			ctx.strokeStyle = INK$3;
			ctx.beginPath();
			ctx.moveTo(0, -34 + bob);
			ctx.lineTo(0, -44 + bob);
			ctx.stroke();
			ctx.fillStyle = warn ? "#FF3B30" : "#FFD15C";
			ctx.beginPath();
			ctx.arc(0, -44 + bob, 4, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = warn ? "#FF4D4D" : "#40E0D0";
			roundRect$2(ctx, -10, -28 + bob, 22, 10, 3);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#3B3F46";
			roundRect$2(ctx, -15, -9, 30, 9, 4);
			ctx.fill();
			ctx.stroke();
			return true;
		}
		case "gearDrone":
			ctx.save();
			ctx.translate(0, -18);
			ctx.rotate(time * 5);
			ctx.fillStyle = flash ? "#FFF" : "#C98A3C";
			ctx.beginPath();
			for (let i = 0; i < 16; i++) {
				const a = i / 16 * Math.PI * 2;
				const r = i % 2 === 0 ? 20 : 13;
				if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
				else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
			}
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#FF4D4D";
			ctx.beginPath();
			ctx.arc(0, -18, 6.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			return true;
		case "steamTurret":
			ctx.fillStyle = flash ? "#FFF" : "#A96B42";
			roundRect$2(ctx, -16, -24, 32, 24, 5);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#5B4C45";
			roundRect$2(ctx, 2, -26, 20, 12, 3);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = enemy.state === "windup" ? "#FFE66D" : "#FF7B2E";
			ctx.beginPath();
			ctx.arc(-4, -14, 5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			return true;
		case "crystalGolem":
			ctx.fillStyle = flash ? "#FFF" : "#8A4FFF";
			ctx.beginPath();
			ctx.moveTo(-16, 0);
			ctx.lineTo(-19, -22 + bob);
			ctx.lineTo(-8, -38 + bob);
			ctx.lineTo(8, -40 + bob);
			ctx.lineTo(19, -22 + bob);
			ctx.lineTo(16, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#D9B8FF";
			ctx.beginPath();
			ctx.moveTo(-6, -34 + bob);
			ctx.lineTo(6, -36 + bob);
			ctx.lineTo(10, -16 + bob);
			ctx.lineTo(-2, -14 + bob);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = "#72EFDD";
			ctx.beginPath();
			ctx.arc(-5, -22 + bob, 3, 0, Math.PI * 2);
			ctx.arc(7, -22 + bob, 3, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "sporeBat":
			ctx.fillStyle = flash ? "#FFF" : "#72EFDD";
			ctx.beginPath();
			ctx.moveTo(-4, -18);
			ctx.quadraticCurveTo(-24, -36 + wing, -30, -10 + wing * .4);
			ctx.lineTo(-10, -12);
			ctx.closePath();
			ctx.moveTo(4, -18);
			ctx.quadraticCurveTo(24, -36 + wing, 30, -10 + wing * .4);
			ctx.lineTo(10, -12);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#48247A";
			ctx.beginPath();
			ctx.arc(0, -18, 10, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFF";
			ctx.beginPath();
			ctx.arc(-4, -19, 2.4, 0, Math.PI * 2);
			ctx.arc(4, -19, 2.4, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "prismWisp":
			ctx.save();
			ctx.translate(0, -20);
			ctx.rotate(time * 1.4);
			ctx.fillStyle = flash ? "#FFF" : "#FF9CEE";
			ctx.beginPath();
			ctx.moveTo(0, -18);
			ctx.lineTo(14, 0);
			ctx.lineTo(0, 18);
			ctx.lineTo(-14, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(0, 0, 5, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
			return true;
		case "alienBlob":
			ctx.fillStyle = flash ? "#FFF" : "#58E68C";
			ctx.beginPath();
			ctx.ellipse(0, -17 + bob, 17, 16, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(0, -32 + bob);
			ctx.lineTo(6, -42 + bob);
			ctx.stroke();
			ctx.fillStyle = "#FFE66D";
			ctx.beginPath();
			ctx.arc(6, -42 + bob, 3.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(3, -19 + bob, 7.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#191B4C";
			ctx.beginPath();
			ctx.arc(5, -19 + bob, 3.6, 0, Math.PI * 2);
			ctx.fill();
			return true;
		case "ufo":
			ctx.fillStyle = "#72EFDD";
			ctx.beginPath();
			ctx.arc(0, -20, 11, Math.PI, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = flash ? "#FFF" : "#A9B6D1";
			ctx.beginPath();
			ctx.ellipse(0, -17, 22, 8, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			for (const lx of [
				-11,
				0,
				11
			]) {
				ctx.fillStyle = Math.floor(time * 8 + lx) % 2 === 0 ? "#FFE66D" : "#FF5E7E";
				ctx.beginPath();
				ctx.arc(lx, -16, 2.8, 0, Math.PI * 2);
				ctx.fill();
			}
			return true;
		case "astroSlime":
			ctx.fillStyle = flash ? "#FFF" : "#6457F0";
			roundRect$2(ctx, -16, -34 + bob, 32, 34, 14);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#242264";
			ctx.beginPath();
			ctx.arc(3, -20 + bob, 10, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#FF5E7E";
			ctx.beginPath();
			ctx.arc(5, -20 + bob, 3.8, 0, Math.PI * 2);
			ctx.fill();
			return true;
		default: return false;
	}
}
// src/game/newSkins.ts
var INK$2 = "#2C1A12";
function roundRect$1(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
var SKIN_GRAD_CACHE = /* @__PURE__ */ new WeakMap();
function getSkinGrad(ctx, key, x0, y0, x1, y1, stops) {
	let map = SKIN_GRAD_CACHE.get(ctx);
	if (!map) {
		map = /* @__PURE__ */ new Map();
		SKIN_GRAD_CACHE.set(ctx, map);
	}
	const existing = map.get(key);
	if (existing) return existing;
	const g = ctx.createLinearGradient(x0, y0, x1, y1);
	for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
	map.set(key, g);
	return g;
}
function drawNewSkinBack(ctx, skinId, bob, time) {
	ctx.strokeStyle = INK$2;
	ctx.lineWidth = 2.4;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	if (skinId === "scarf") {
		const sway = Math.sin(time * 7) * 3.2;
		ctx.fillStyle = "#4FB89D";
		ctx.beginPath();
		ctx.moveTo(-8, -22 - bob);
		ctx.quadraticCurveTo(-24, -23 - bob + sway * .4, -33, -15 - bob + sway);
		ctx.lineTo(-29, -8 - bob + sway);
		ctx.quadraticCurveTo(-20, -14 - bob + sway * .3, -6, -15 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#E6FFF6";
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(-24, -18 - bob + sway * .55);
		ctx.lineTo(-22, -12 - bob + sway * .55);
		ctx.stroke();
	} else if (skinId === "dj") {
		const pulse = time * 2.2 % 1;
		ctx.save();
		ctx.strokeStyle = "#59C3F0";
		ctx.lineWidth = 2;
		ctx.globalAlpha = .85 - pulse * .65;
		ctx.beginPath();
		ctx.arc(-16, -28 - bob, 7 + pulse * 8, Math.PI * .72, Math.PI * 1.28);
		ctx.stroke();
		ctx.globalAlpha = 1;
		ctx.fillStyle = "#FF6E5E";
		ctx.font = "bold 13px sans-serif";
		ctx.fillText("♪", -30, -35 - bob + Math.sin(time * 6) * 2.2);
		ctx.restore();
	} else if (skinId === "bell") {
		ctx.fillStyle = "#FFF5D6";
		ctx.beginPath();
		ctx.arc(-22, -19 - bob, 5.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "sleepy") {
		const float = Math.sin(time * 3) * 2.8;
		ctx.save();
		ctx.fillStyle = "#6D55D6";
		ctx.font = "bold 11px sans-serif";
		ctx.fillText("z", -28, -42 - bob + float);
		ctx.font = "bold 14px sans-serif";
		ctx.fillText("Z", -21, -52 - bob - float * .8);
		ctx.restore();
	} else if (skinId === "yuzu") {
		ctx.save();
		ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
		ctx.lineWidth = 2.6;
		for (let i = 0; i < 2; i++) {
			const off = (time * 1.2 + i * .5) % 1;
			const sx = -18 - i * 8;
			const sy = -20 - bob - off * 20;
			ctx.globalAlpha = (1 - off) * .85;
			ctx.beginPath();
			ctx.moveTo(sx, sy + 6);
			ctx.quadraticCurveTo(sx - 4, sy + 2, sx + 2, sy - 4);
			ctx.stroke();
		}
		ctx.restore();
	} else if (skinId === "sky") {
		const wave = Math.sin(time * 11) * 4.2;
		ctx.fillStyle = "#FFF7DE";
		ctx.beginPath();
		ctx.moveTo(-4, -22 - bob);
		ctx.quadraticCurveTo(-20, -28 - bob + wave * .5, -35, -24 - bob + wave);
		ctx.lineTo(-32, -16 - bob + wave);
		ctx.quadraticCurveTo(-18, -20 - bob + wave * .4, -3, -16 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#3B7DF5";
		ctx.beginPath();
		ctx.moveTo(-30, -23.5 - bob + wave * .85);
		ctx.lineTo(-35, -24 - bob + wave);
		ctx.lineTo(-32, -16 - bob + wave);
		ctx.lineTo(-27, -16.8 - bob + wave * .85);
		ctx.closePath();
		ctx.fill();
	} else if (skinId === "bamboo") {
		ctx.fillStyle = "#53AD52";
		ctx.save();
		ctx.translate(-18, -22 - bob);
		ctx.rotate(-.48);
		roundRect$1(ctx, -3, -24, 6.5, 28, 2.5);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#B8F27E";
		ctx.beginPath();
		ctx.ellipse(-6, -18, 6.5, 2.8, -.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(7, -12, 6.2, 2.6, .45, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
	} else if (skinId === "lava") {
		const f = Math.sin(time * 14) * 3;
		ctx.fillStyle = "#FF541C";
		ctx.beginPath();
		ctx.moveTo(-17, -17 - bob);
		ctx.quadraticCurveTo(-30, -26 - bob + f, -34, -17 - bob + f);
		ctx.quadraticCurveTo(-29, -11 - bob, -20, -13 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE45C";
		ctx.beginPath();
		ctx.moveTo(-19, -16 - bob);
		ctx.quadraticCurveTo(-27, -21 - bob + f * .5, -28, -16 - bob + f * .5);
		ctx.lineTo(-20, -14 - bob);
		ctx.closePath();
		ctx.fill();
	} else if (skinId === "knight") {
		const sway = Math.sin(time * 7) * 2.5;
		ctx.fillStyle = "#3B7DF5";
		ctx.beginPath();
		ctx.moveTo(-6, -24 - bob);
		ctx.lineTo(-28, -12 - bob + sway);
		ctx.lineTo(-22, -5 - bob + sway);
		ctx.lineTo(-4, -14 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#D4DCE6";
		roundRect$1(ctx, -22, -29 - bob, 11, 15, 4);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#E6463B";
		roundRect$1(ctx, -20, -26 - bob, 7, 9, 2.5);
		ctx.fill();
	} else if (skinId === "king") {
		const sway = Math.sin(time * 6) * 3;
		ctx.fillStyle = "#C92828";
		ctx.beginPath();
		ctx.moveTo(-3, -24 - bob);
		ctx.quadraticCurveTo(-24, -22 - bob, -34, -8 - bob + sway);
		ctx.lineTo(-22, -3 - bob + sway);
		ctx.lineTo(-2, -13 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.moveTo(-33, -9 - bob + sway);
		ctx.lineTo(-22, -3 - bob + sway);
		ctx.lineTo(-20, -7 - bob + sway);
		ctx.lineTo(-30, -13 - bob + sway);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "kajtek") {
		ctx.fillStyle = "#FFE4C2";
		ctx.beginPath();
		ctx.arc(-22, -18 - bob, 4.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "unicorn") {
		const sway = Math.sin(time * 5.2) * 3.8;
		for (const s of [
			{
				off: -5,
				color: "#FF6DA6"
			},
			{
				off: -2.2,
				color: "#FFB067"
			},
			{
				off: .4,
				color: "#FFE066"
			},
			{
				off: 3,
				color: "#80ED99"
			},
			{
				off: 5.4,
				color: "#66E3EF"
			}
		]) {
			ctx.fillStyle = s.color;
			ctx.beginPath();
			ctx.moveTo(-18, -19 - bob + s.off * .4);
			ctx.quadraticCurveTo(-32, -26 - bob + sway + s.off, -37, -11 - bob + sway * .7 + s.off);
			ctx.quadraticCurveTo(-27, -13 - bob + sway * .4 + s.off, -17, -14 - bob + s.off * .3);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
	} else if (skinId === "pirate") {
		const sway = Math.sin(time * 8) * 3;
		ctx.fillStyle = "#D93632";
		ctx.beginPath();
		ctx.moveTo(-14, -18 - bob);
		ctx.lineTo(-30, -14 - bob + sway);
		ctx.lineTo(-27, -7 - bob + sway);
		ctx.lineTo(-12, -13 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "ninja") {
		ctx.save();
		ctx.translate(-15, -26 - bob);
		ctx.rotate(-.68);
		ctx.fillStyle = "#1D2234";
		roundRect$1(ctx, -2.5, -19, 5, 16, 1.8);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7D560";
		ctx.fillRect(-5.5, -5, 11, 3);
		ctx.strokeRect(-5.5, -5, 11, 3);
		ctx.restore();
		const wave = Math.sin(time * 10) * 3.8;
		ctx.fillStyle = "#EC3B3B";
		ctx.beginPath();
		ctx.moveTo(-2, -33 - bob);
		ctx.quadraticCurveTo(-16, -38 - bob + wave, -29, -30 - bob + wave);
		ctx.lineTo(-26, -24 - bob + wave);
		ctx.quadraticCurveTo(-13, -30 - bob + wave * .5, -1, -28 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-2, -30 - bob);
		ctx.quadraticCurveTo(-14, -31 - bob - wave * .5, -24, -22 - bob - wave * .6);
		ctx.lineTo(-21, -18 - bob - wave * .6);
		ctx.quadraticCurveTo(-11, -25 - bob, -1, -26 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "wizard") {
		const flutter = Math.sin(time * 5.5) * 3;
		const cloakGrad = getSkinGrad(ctx, "wiz-cloak", -28, -28, -6, -4, [[0, "#6F49C9"], [1, "#2D1963"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = cloakGrad;
		ctx.beginPath();
		ctx.moveTo(-4, -24);
		ctx.quadraticCurveTo(-24, -20, -32, -5 + flutter);
		ctx.lineTo(-14, -8);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE066";
		ctx.beginPath();
		ctx.arc(-21, -12 + flutter * .5, 2, 0, Math.PI * 2);
		ctx.arc(-15, -17, 1.4, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	} else if (skinId === "astronaut") {
		ctx.fillStyle = "#EEF3F9";
		roundRect$1(ctx, -26, -30 - bob, 11, 19, 3.8);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF8547";
		ctx.fillRect(-23.5, -26.5 - bob, 6, 3.2);
		ctx.fillStyle = "#4CC9F0";
		ctx.fillRect(-23.5, -21 - bob, 6, 4.5);
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-21, -30 - bob);
		ctx.lineTo(-22, -39 - bob);
		ctx.stroke();
		ctx.fillStyle = "#FF595E";
		ctx.beginPath();
		ctx.arc(-22, -40 - bob, 2.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		const flame = 4 + Math.sin(time * 22) * 2.5;
		ctx.fillStyle = "#4CC9F0";
		ctx.beginPath();
		ctx.moveTo(-24, -11 - bob);
		ctx.lineTo(-20.5, -11 + flame * 1.4 - bob);
		ctx.lineTo(-17, -11 - bob);
		ctx.closePath();
		ctx.fill();
	}
}
function drawNewSkinAccessory(ctx, skinId, bob, time) {
	ctx.strokeStyle = INK$2;
	ctx.lineWidth = 2.4;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	if (skinId === "unicorn") {
		const maneColors = [
			"#FF6DA6",
			"#FF9F68",
			"#FFE066",
			"#80ED99",
			"#66E3EF"
		];
		for (let i = 0; i < maneColors.length; i++) {
			ctx.fillStyle = maneColors[i];
			ctx.beginPath();
			ctx.ellipse(-2.5 - i * 1.5, -34 + i * 3.9 - bob, 5.8, 3.3, -.35, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = "#FF8DC2";
		ctx.beginPath();
		ctx.ellipse(9, -38 - bob, 6.8, 3.6, .2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		const hornGrad = getSkinGrad(ctx, "uni-horn", 12, -37, 19, -59, [
			[0, "#FFF3B0"],
			[.5, "#FFD166"],
			[1, "#FF8CE0"]
		]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = hornGrad;
		ctx.beginPath();
		ctx.moveTo(9.5, -37);
		ctx.lineTo(19, -59);
		ctx.lineTo(17, -36);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.strokeStyle = "#C97B2E";
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(11.8, -42 - bob);
		ctx.lineTo(16.8, -41 - bob);
		ctx.moveTo(13.5, -47 - bob);
		ctx.lineTo(17.5, -46 - bob);
		ctx.moveTo(15.2, -52 - bob);
		ctx.lineTo(18.2, -51.2 - bob);
		ctx.stroke();
		const pulse = .55 + Math.sin(time * 7) * .45;
		ctx.fillStyle = `rgba(255, 224, 102, ${pulse})`;
		ctx.beginPath();
		ctx.arc(22.5, -54 - bob, 2.4 * pulse + .9, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = `rgba(255, 130, 210, ${pulse})`;
		ctx.beginPath();
		ctx.arc(7, -50 - bob, 1.9 * pulse + .7, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "pirate") {
		ctx.fillStyle = "#D93632";
		roundRect$1(ctx, -2.5, -21 - bob, 16.5, 6.2, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFF5DC";
		ctx.fillRect(1.5, -19.5 - bob, 2.6, 3.2);
		ctx.fillRect(8, -19.5 - bob, 2.6, 3.2);
		ctx.strokeStyle = "#FFD94D";
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.arc(1.5, -26 - bob, 3, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 2.1;
		ctx.beginPath();
		ctx.moveTo(-1, -34 - bob);
		ctx.lineTo(19, -27 - bob);
		ctx.stroke();
		ctx.fillStyle = "#1E161B";
		ctx.beginPath();
		ctx.ellipse(10.8, -29 - bob, 4.3, 3.6, -.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#2B2129";
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.moveTo(-7, -38 - bob);
		ctx.quadraticCurveTo(9, -59 - bob, 25, -38 - bob);
		ctx.lineTo(22, -33.5 - bob);
		ctx.quadraticCurveTo(9, -39.5 - bob, -4, -33.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#F7D560";
		ctx.lineWidth = 2.1;
		ctx.beginPath();
		ctx.moveTo(-3.5, -37.5 - bob);
		ctx.quadraticCurveTo(9, -52.5 - bob, 21.5, -37.5 - bob);
		ctx.stroke();
		ctx.fillStyle = "#FFF9EB";
		ctx.beginPath();
		ctx.arc(9, -43.5 - bob, 2.7, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FF595E";
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 1.9;
		ctx.beginPath();
		ctx.ellipse(-4.5, -46 - bob, 8.2, 3.8, -.58, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "ninja") {
		ctx.fillStyle = "#22263A";
		roundRect$1(ctx, -1.5, -25.5 - bob, 24, 10, 4.5);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#3C4363";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(4, -22 - bob);
		ctx.lineTo(18, -20.5 - bob);
		ctx.stroke();
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 2.4;
		ctx.fillStyle = "#EC3B3B";
		roundRect$1(ctx, -2.5, -37.5 - bob, 20, 5.5, 2.4);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#DCE4EE";
		roundRect$1(ctx, 7, -38 - bob, 8.5, 6.2, 1.8);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#64748B";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(9, -35 - bob);
		ctx.lineTo(13.5, -35 - bob);
		ctx.stroke();
	} else if (skinId === "wizard") {
		ctx.fillStyle = "#FFFFFF";
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 2.1;
		ctx.beginPath();
		ctx.moveTo(10, -21 - bob);
		ctx.quadraticCurveTo(14, -10 - bob, 19.5, -13 - bob);
		ctx.quadraticCurveTo(22.5, -17 - bob, 18.5, -21 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#5B39A8";
		ctx.lineWidth = 2.4;
		roundRect$1(ctx, -2.5, -21.5 - bob, 16, 6.2, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFD84D";
		ctx.beginPath();
		ctx.arc(9.5, -18.2 - bob, 3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		const hatGrad = getSkinGrad(ctx, "wiz-hat", 0, -63, 18, -36, [[0, "#8A63E8"], [1, "#2D1963"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = hatGrad;
		ctx.beginPath();
		ctx.ellipse(9, -36.5, 17.5, 4.6, -.06, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-1, -37.5);
		ctx.quadraticCurveTo(5, -56, 18.5, -63);
		ctx.quadraticCurveTo(16, -50, 16, -37.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#FFE066";
		ctx.beginPath();
		ctx.arc(8.5, -43.5 - bob, 2.2, 0, Math.PI * 2);
		ctx.arc(12.5, -51.5 - bob, 1.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = `rgba(255, 232, 102, ${.7 + Math.sin(time * 6) * .3})`;
		ctx.beginPath();
		ctx.arc(22.5, -60 - bob, 3, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "astronaut") {
		ctx.fillStyle = "#F2F6FA";
		roundRect$1(ctx, -3, -21.5 - bob, 18.5, 6.4, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#4CC9F0";
		ctx.fillRect(.5, -19.5 - bob, 8.5, 2.5);
		ctx.fillStyle = "#FF8547";
		ctx.fillRect(10.5, -19.5 - bob, 3.2, 2.5);
		ctx.fillStyle = "rgba(130, 224, 255, 0.2)";
		ctx.strokeStyle = "#FFFFFF";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.arc(11, -28.5 - bob, 18.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#334155";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.arc(11, -28.5 - bob, 19.6, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.arc(11, -28.5 - bob, 14.8, Math.PI * 1.12, Math.PI * 1.48);
		ctx.stroke();
		ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
		ctx.beginPath();
		ctx.arc(2.5, -39.5 - bob, 1.8, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "chef") {
		ctx.fillStyle = "#4A2B1D";
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(21.5, -22.2 - bob);
		ctx.quadraticCurveTo(16, -23.5 - bob, 14, -19 - bob);
		ctx.quadraticCurveTo(18, -19.2 - bob, 21.8, -21 - bob);
		ctx.quadraticCurveTo(25, -19.2 - bob, 27.5, -21.2 - bob);
		ctx.quadraticCurveTo(26, -24.2 - bob, 21.5, -22.2 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.lineWidth = 2.4;
		ctx.fillStyle = "#DC3B34";
		roundRect$1(ctx, -2.5, -21 - bob, 15.5, 6, 2.8);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.arc(5.2, -18 - bob, 1.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		ctx.strokeStyle = INK$2;
		ctx.lineWidth = 2.4;
		roundRect$1(ctx, .5, -45.5 - bob, 16, 8.5, 2.5);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(2.5, -50.5 - bob, 6.2, 0, Math.PI * 2);
		ctx.arc(9.5, -53 - bob, 7.2, 0, Math.PI * 2);
		ctx.arc(15.5, -50 - bob, 5.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.ellipse(9, -49 - bob, 9.2, 5.4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#CBD5E1";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(5, -44.5 - bob);
		ctx.lineTo(4, -39 - bob);
		ctx.moveTo(11.5, -44.5 - bob);
		ctx.lineTo(12, -39 - bob);
		ctx.stroke();
	}
}
// src/game/worldBlocks.ts
var INK$1 = "#2C1A12";
function roundRect(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
var WORLD_BLOCK_STYLES = {
	meadow: {
		brickBase: "#CF744A",
		brickTop: "#F0A47A",
		brickBottom: "#9A4B2A",
		brickMortar: INK$1,
		crackColor: "#4A241A",
		basketBack: "#5A2E14",
		basketPost: "#B87630",
		slats: [
			"#EAB66A",
			"#DD9A4C",
			"#CC8538"
		],
		slatHi: "#FBE1AD",
		slatShadow: "#9D6022",
		emptyBack: "#473628",
		emptyPost: "#7E654D",
		emptySlats: [
			"#A89075",
			"#998167",
			"#897158"
		],
		emptyHi: "#BEA98E",
		fruitColors: [
			"#E54B43",
			"#FFD93D",
			"#F78C23"
		],
		fruitHi: [
			"#FFABA6",
			"#FFF6B0",
			"#FFD096"
		],
		leafColor: "#56B348"
	},
	forest: {
		brickBase: "#5E7C5B",
		brickTop: "#8EB37E",
		brickBottom: "#3D543C",
		brickMortar: "#1F301E",
		crackColor: "#1B2A1A",
		basketBack: "#2E4021",
		basketPost: "#5A7D3B",
		slats: [
			"#9FD16B",
			"#7FB34F",
			"#618E3A"
		],
		slatHi: "#D5F0B0",
		slatShadow: "#426126",
		emptyBack: "#2E3427",
		emptyPost: "#5C6951",
		emptySlats: [
			"#849174",
			"#727F64",
			"#606B53"
		],
		emptyHi: "#A8B598",
		fruitColors: [
			"#D94A6B",
			"#FFE047",
			"#F48C25"
		],
		fruitHi: [
			"#FFAEC0",
			"#FFF8BE",
			"#FFD19A"
		],
		leafColor: "#3BA34E"
	},
	desert: {
		brickBase: "#D9A75F",
		brickTop: "#F7D495",
		brickBottom: "#A67232",
		brickMortar: "#523414",
		crackColor: "#4A2B0D",
		basketBack: "#5C3A14",
		basketPost: "#BA8538",
		slats: [
			"#F2C97D",
			"#E0AF5C",
			"#C99341"
		],
		slatHi: "#FFF0C2",
		slatShadow: "#916322",
		emptyBack: "#594731",
		emptyPost: "#8F7656",
		emptySlats: [
			"#BDA482",
			"#AA9170",
			"#967E5E"
		],
		emptyHi: "#D9C4A3",
		fruitColors: [
			"#8B46A6",
			"#FFD947",
			"#F28123"
		],
		fruitHi: [
			"#D6A2EB",
			"#FFF8BC",
			"#FFCC96"
		],
		leafColor: "#69A83A"
	},
	volcano: {
		brickBase: "#4D3333",
		brickTop: "#784E4B",
		brickBottom: "#2B1B1B",
		brickMortar: "#1A0F0E",
		crackColor: "#FF7B29",
		crackGlow: "rgba(255, 132, 41, 0.55)",
		basketBack: "#2B1715",
		basketPost: "#5C342E",
		slats: [
			"#6E413B",
			"#54302B",
			"#3E221E"
		],
		slatHi: "#FF9852",
		slatShadow: "#261412",
		emptyBack: "#261C1B",
		emptyPost: "#4A3836",
		emptySlats: [
			"#634D4A",
			"#523F3D",
			"#423230"
		],
		emptyHi: "#856965",
		fruitColors: [
			"#FF4D2D",
			"#FFE047",
			"#FF8524"
		],
		fruitHi: [
			"#FFB29E",
			"#FFF8C2",
			"#FFD09E"
		],
		leafColor: "#F59E0B"
	},
	sky: {
		brickBase: "#DEE9F7",
		brickTop: "#FFFFFF",
		brickBottom: "#A2BCD9",
		brickMortar: "#47658A",
		crackColor: "#365173",
		basketBack: "#466185",
		basketPost: "#8DA9CC",
		slats: [
			"#F7FBFF",
			"#DCE9F8",
			"#BDCEE3"
		],
		slatHi: "#FFFFFF",
		slatShadow: "#7A96BA",
		emptyBack: "#5D6E82",
		emptyPost: "#899BB0",
		emptySlats: [
			"#B6C5D6",
			"#A2B2C4",
			"#8FA0B3"
		],
		emptyHi: "#D8E3EF",
		fruitColors: [
			"#FF80A4",
			"#FFE566",
			"#FFA94D"
		],
		fruitHi: [
			"#FFD0DF",
			"#FFFAC4",
			"#FFE0B8"
		],
		leafColor: "#67D1A2"
	},
	fortress: {
		brickBase: "#6B5C6E",
		brickTop: "#968499",
		brickBottom: "#433845",
		brickMortar: "#221B24",
		crackColor: "#1C141E",
		basketBack: "#2E2330",
		basketPost: "#5E4B61",
		slats: [
			"#8C738F",
			"#725A75",
			"#58445B"
		],
		slatHi: "#C8B0CC",
		slatShadow: "#3A2C3C",
		emptyBack: "#2F2930",
		emptyPost: "#564C59",
		emptySlats: [
			"#786C7A",
			"#665B69",
			"#544A57"
		],
		emptyHi: "#9B8FA0",
		fruitColors: [
			"#E63956",
			"#FFD166",
			"#F48C25"
		],
		fruitHi: [
			"#FF9EAF",
			"#FFF2B8",
			"#FFD09A"
		],
		leafColor: "#5EB87D"
	},
	night: {
		brickBase: "#3A4678",
		brickTop: "#6675B0",
		brickBottom: "#21294A",
		brickMortar: "#12162E",
		crackColor: "#9FB3FF",
		crackGlow: "rgba(159, 179, 255, 0.45)",
		basketBack: "#1B2040",
		basketPost: "#4A528C",
		slats: [
			"#686FA8",
			"#52588F",
			"#3E4373"
		],
		slatHi: "#B0B8F2",
		slatShadow: "#262A4D",
		emptyBack: "#1F2338",
		emptyPost: "#3D4261",
		emptySlats: [
			"#585E80",
			"#4A4F6E",
			"#3B4059"
		],
		emptyHi: "#7D84AB",
		fruitColors: [
			"#FF6B9C",
			"#FFE66D",
			"#A78BFA"
		],
		fruitHi: [
			"#FFC4D8",
			"#FFFAC4",
			"#DDD0FF"
		],
		leafColor: "#4FD1C5"
	},
	ice: {
		brickBase: "#7CCCEB",
		brickTop: "#E5F9FF",
		brickBottom: "#3E8EB5",
		brickMortar: "#1D5270",
		crackColor: "#FFFFFF",
		crackGlow: "rgba(200, 245, 255, 0.65)",
		basketBack: "#215B7A",
		basketPost: "#5EB5DE",
		slats: [
			"#D6F5FF",
			"#9FE2FA",
			"#6DC4E8"
		],
		slatHi: "#FFFFFF",
		slatShadow: "#3A89AD",
		emptyBack: "#3C6275",
		emptyPost: "#6A94A8",
		emptySlats: [
			"#99BDC9",
			"#82A8B5",
			"#6B92A0"
		],
		emptyHi: "#C8E1EB",
		fruitColors: [
			"#FF5C8A",
			"#FFE366",
			"#4FD1F5"
		],
		fruitHi: [
			"#FFC2D4",
			"#FFFAC2",
			"#CCF4FF"
		],
		leafColor: "#38BDF8"
	},
	ocean: {
		brickBase: "#288B99",
		brickTop: "#63CCD6",
		brickBottom: "#165866",
		brickMortar: "#0B333D",
		crackColor: "#07242C",
		basketBack: "#0D4352",
		basketPost: "#2993A3",
		slats: [
			"#F78DA7",
			"#E06C88",
			"#C2516F"
		],
		slatHi: "#FFD0DC",
		slatShadow: "#8A334B",
		emptyBack: "#26474D",
		emptyPost: "#4A737A",
		emptySlats: [
			"#6E969C",
			"#5C8288",
			"#4A6E73"
		],
		emptyHi: "#98BDC2",
		fruitColors: [
			"#FF758F",
			"#FFD166",
			"#2EC4B6"
		],
		fruitHi: [
			"#FFC7D2",
			"#FFF4BF",
			"#A8F5EC"
		],
		leafColor: "#3DD6A3"
	},
	factory: {
		brickBase: "#9E6240",
		brickTop: "#D4925E",
		brickBottom: "#633720",
		brickMortar: "#2B170D",
		crackColor: "#FFD166",
		crackGlow: "rgba(255, 209, 102, 0.5)",
		basketBack: "#332018",
		basketPost: "#8F5936",
		slats: [
			"#E0A148",
			"#C2822E",
			"#9E661F"
		],
		slatHi: "#FFE19C",
		slatShadow: "#69400F",
		emptyBack: "#382B23",
		emptyPost: "#695345",
		emptySlats: [
			"#8C7362",
			"#786151",
			"#634F41"
		],
		emptyHi: "#B09684",
		fruitColors: [
			"#F25F3A",
			"#FFD15C",
			"#FF9F2E"
		],
		fruitHi: [
			"#FFBAA8",
			"#FFF4BE",
			"#FFD8A8"
		],
		leafColor: "#77B84F"
	},
	crystal: {
		brickBase: "#6A38A3",
		brickTop: "#B87BFF",
		brickBottom: "#3D1966",
		brickMortar: "#1F0A38",
		crackColor: "#F3C4FB",
		crackGlow: "rgba(243, 196, 251, 0.65)",
		basketBack: "#260E45",
		basketPost: "#7B42BD",
		slats: [
			"#D68FFF",
			"#AD5BE0",
			"#8434BA"
		],
		slatHi: "#FCE8FF",
		slatShadow: "#571A82",
		emptyBack: "#312047",
		emptyPost: "#5A417A",
		emptySlats: [
			"#7B619E",
			"#674E87",
			"#533E6E"
		],
		emptyHi: "#A88EC9",
		fruitColors: [
			"#FF66C4",
			"#72EFDD",
			"#FFE066"
		],
		fruitHi: [
			"#FFC4E8",
			"#D1FFF8",
			"#FFFAC2"
		],
		leafColor: "#64DFDF"
	},
	space: {
		brickBase: "#4E5B8C",
		brickTop: "#9AA8D9",
		brickBottom: "#2B3359",
		brickMortar: "#11162E",
		crackColor: "#64DFDF",
		crackGlow: "rgba(100, 223, 223, 0.7)",
		basketBack: "#121936",
		basketPost: "#4A5B94",
		slats: [
			"#CBD5F5",
			"#9EB0E0",
			"#7386BD"
		],
		slatHi: "#FFFFFF",
		slatShadow: "#465685",
		emptyBack: "#212842",
		emptyPost: "#444F70",
		emptySlats: [
			"#627094",
			"#525E80",
			"#424D6B"
		],
		emptyHi: "#8D9BBD",
		fruitColors: [
			"#FF66B8",
			"#64DFDF",
			"#FFE066"
		],
		fruitHi: [
			"#FFC9E6",
			"#CCFFF8",
			"#FFF8BF"
		],
		leafColor: "#80FFDB"
	}
};
function drawWorldBrick(ctx, x, y, s, theme, cracked) {
	const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
	roundRect(ctx, x + 1, y + 1, s - 2, s - 2, theme === "space" || theme === "factory" ? 5 : 3);
	ctx.fillStyle = st.brickBase;
	ctx.fill();
	ctx.fillStyle = st.brickTop;
	ctx.fillRect(x + 3, y + 3, s - 6, 4.5);
	ctx.fillStyle = st.brickBottom;
	ctx.fillRect(x + 3, y + s - 6.5, s - 6, 4);
	ctx.strokeStyle = st.brickMortar;
	ctx.lineWidth = 2.6;
	ctx.stroke();
	if (theme === "factory") {
		ctx.strokeStyle = st.brickMortar;
		ctx.lineWidth = 2;
		ctx.strokeRect(x + 6, y + 6, s - 12, s - 12);
		ctx.fillStyle = "#FFE08A";
		ctx.fillRect(x + 8.5, y + 8.5, 3, 3);
		ctx.fillRect(x + s - 11.5, y + 8.5, 3, 3);
		ctx.fillRect(x + 8.5, y + s - 11.5, 3, 3);
		ctx.fillRect(x + s - 11.5, y + s - 11.5, 3, 3);
	} else if (theme === "space") {
		ctx.fillStyle = "#64DFDF";
		ctx.fillRect(x + 10, y + s / 2 - 2, s - 20, 4);
		ctx.fillStyle = "#1E2547";
		ctx.fillRect(x + 6, y + 9, 4, 4);
		ctx.fillRect(x + s - 10, y + 9, 4, 4);
		ctx.fillRect(x + 6, y + s - 13, 4, 4);
		ctx.fillRect(x + s - 10, y + s - 13, 4, 4);
	} else if (theme === "crystal") {
		ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
		ctx.beginPath();
		ctx.moveTo(x + 4, y + 4);
		ctx.lineTo(x + s - 14, y + 4);
		ctx.lineTo(x + 14, y + s - 4);
		ctx.lineTo(x + 4, y + s - 4);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = st.brickMortar;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(x + 10, y + 10);
		ctx.lineTo(x + s - 10, y + s - 10);
		ctx.moveTo(x + s - 10, y + 10);
		ctx.lineTo(x + 10, y + s - 10);
		ctx.stroke();
	} else if (theme === "ocean") {
		ctx.strokeStyle = st.brickMortar;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(x + 2, y + s / 2);
		ctx.lineTo(x + s - 2, y + s / 2);
		ctx.moveTo(x + s / 2, y + 2);
		ctx.lineTo(x + s / 2, y + s / 2);
		ctx.stroke();
		ctx.fillStyle = "rgba(255,255,255,0.42)";
		ctx.beginPath();
		ctx.arc(x + 12, y + 13, 2.8, 0, Math.PI * 2);
		ctx.arc(x + 33, y + 32, 3.3, 0, Math.PI * 2);
		ctx.fill();
	} else if (theme === "ice") {
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(x + 3, y + 2, s - 6, 5);
		ctx.fillStyle = "rgba(255,255,255,0.4)";
		ctx.beginPath();
		ctx.moveTo(x + 8, y + 7);
		ctx.lineTo(x + 17, y + 7);
		ctx.lineTo(x + 8, y + s - 7);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = st.brickMortar;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(x + 2, y + s / 2);
		ctx.lineTo(x + s - 2, y + s / 2);
		ctx.moveTo(x + s / 2, y + 2);
		ctx.lineTo(x + s / 2, y + s - 2);
		ctx.stroke();
	} else {
		ctx.strokeStyle = st.brickMortar;
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(x + 2, y + s / 2);
		ctx.lineTo(x + s - 2, y + s / 2);
		ctx.moveTo(x + s / 2, y + 2);
		ctx.lineTo(x + s / 2, y + s / 2);
		ctx.moveTo(x + s / 4, y + s / 2);
		ctx.lineTo(x + s / 4, y + s - 2);
		ctx.moveTo(x + s * 3 / 4, y + s / 2);
		ctx.lineTo(x + s * 3 / 4, y + s - 2);
		ctx.stroke();
		if (theme === "desert") {
			ctx.fillStyle = "#FFF0B8";
			ctx.fillRect(x + 8, y + 11, 10, 3);
			ctx.fillRect(x + s - 16, y + 31, 8, 3);
		} else if (theme === "forest") {
			ctx.fillStyle = "#7BD35E";
			ctx.fillRect(x + 5, y + 2, 11, 4.5);
			ctx.fillRect(x + 28, y + 2, 8, 3.5);
		} else if (theme === "volcano") {
			ctx.fillStyle = "#FF6B2B";
			ctx.fillRect(x + 12, y + s / 2 - 1, 12, 2);
			ctx.fillRect(x + s / 2 - 1, y + 10, 2, 7);
		} else if (theme === "sky") {
			ctx.fillStyle = "#F7C948";
			ctx.fillRect(x + 5, y + s / 2 - 1.5, s - 10, 3);
		} else if (theme === "night") {
			ctx.fillStyle = "#DDE5FF";
			ctx.fillRect(x + 11, y + 11, 3, 3);
			ctx.fillRect(x + 31, y + 32, 2.5, 2.5);
		}
	}
	if (cracked) {
		if (st.crackGlow) {
			ctx.strokeStyle = st.crackGlow;
			ctx.lineWidth = 5.4;
			ctx.beginPath();
			ctx.moveTo(x + 27, y + 4);
			ctx.lineTo(x + 21, y + 14);
			ctx.lineTo(x + 26, y + 22);
			ctx.lineTo(x + 17, y + 33);
			ctx.moveTo(x + 21, y + 14);
			ctx.lineTo(x + 12, y + 18);
			ctx.stroke();
		}
		ctx.strokeStyle = st.crackColor;
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(x + 27, y + 4);
		ctx.lineTo(x + 21, y + 14);
		ctx.lineTo(x + 26, y + 22);
		ctx.lineTo(x + 17, y + 33);
		ctx.moveTo(x + 21, y + 14);
		ctx.lineTo(x + 12, y + 18);
		ctx.stroke();
	}
}
function drawWorldFruitBasket(ctx, x, y, s, col, time, theme) {
	const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
	const pulse = Math.sin(time * 5 + col) * .5 + .5;
	const bob = Math.sin(time * 3.8 + col * 1.4) * 1.1;
	roundRect(ctx, x + 2, y + 6, s - 4, s - 7, theme === "space" ? 7 : 3);
	ctx.fillStyle = st.basketBack;
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.4;
	ctx.stroke();
	ctx.fillStyle = st.basketPost;
	ctx.fillRect(x + 3, y + 4, 6, 12);
	ctx.fillRect(x + s - 9, y + 4, 6, 12);
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2;
	ctx.strokeRect(x + 3, y + 4, 6, 12);
	ctx.strokeRect(x + s - 9, y + 4, 6, 12);
	const lx = x + 14;
	const ly = y + 7 + bob * .7;
	ctx.fillStyle = st.leafColor;
	ctx.beginPath();
	ctx.ellipse(lx - 5, ly - 7, 4.5, 2.5, -.55, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 1.6;
	ctx.stroke();
	ctx.fillStyle = st.fruitColors[0];
	ctx.beginPath();
	ctx.arc(lx, ly, 8.1, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.1;
	ctx.stroke();
	ctx.fillStyle = st.fruitHi[0];
	ctx.beginPath();
	ctx.arc(lx - 2.6, ly - 2.5, 2.2, 0, Math.PI * 2);
	ctx.fill();
	const rx = x + s - 14;
	const ry = y + 6.5 - bob * .6;
	ctx.fillStyle = st.leafColor;
	ctx.beginPath();
	ctx.moveTo(rx - 4, ry - 6);
	ctx.lineTo(rx - 6, ry - 12);
	ctx.lineTo(rx - 1, ry - 8.5);
	ctx.lineTo(rx + 1, ry - 13);
	ctx.lineTo(rx + 3, ry - 8.5);
	ctx.lineTo(rx + 7, ry - 11.5);
	ctx.lineTo(rx + 4.5, ry - 6);
	ctx.closePath();
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.fillStyle = st.fruitColors[1];
	ctx.beginPath();
	ctx.ellipse(rx, ry, 8.2, 7.5, .15, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.1;
	ctx.stroke();
	ctx.fillStyle = st.fruitHi[1];
	ctx.beginPath();
	ctx.arc(rx - 2.4, ry - 2.2, 2.1, 0, Math.PI * 2);
	ctx.fill();
	const cx = x + s / 2;
	const cy = y + 5.5 + bob;
	ctx.fillStyle = st.leafColor;
	ctx.beginPath();
	ctx.ellipse(cx + 5.5, cy - 7.5, 5, 2.6, .45, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.fillStyle = st.fruitColors[2];
	ctx.beginPath();
	ctx.arc(cx, cy, 8.9, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.2;
	ctx.stroke();
	ctx.fillStyle = st.fruitHi[2];
	ctx.beginPath();
	ctx.arc(cx - 2.8, cy - 2.7, 2.4, 0, Math.PI * 2);
	ctx.fill();
	const top = y + 12;
	const h = s - 13;
	roundRect(ctx, x + 2, top, s - 4, h, theme === "space" ? 8 : theme === "ocean" ? 6 : 3);
	ctx.fillStyle = st.basketBack;
	ctx.fill();
	ctx.fillStyle = st.basketPost;
	ctx.fillRect(x + 3, top + 1, 7, h - 2);
	ctx.fillRect(x + s - 10, top + 1, 7, h - 2);
	if (theme === "space") {
		roundRect(ctx, x + 3, top + 2, s - 6, h - 4, 6);
		ctx.fillStyle = st.slats[0];
		ctx.fill();
		ctx.fillStyle = "#1E2547";
		roundRect(ctx, x + 9, top + 9, s - 18, 13, 4);
		ctx.fill();
		ctx.fillStyle = "#64DFDF";
		ctx.fillRect(x + 12, top + 13, s - 24, 5);
	} else if (theme === "ocean") {
		const slatH = 9.5;
		for (let i = 0; i < 3; i++) {
			const sy = top + 1 + i * 12;
			ctx.fillStyle = st.slats[i];
			roundRect(ctx, x + 2.5, sy, s - 5, slatH, 4);
			ctx.fill();
			ctx.fillStyle = st.slatHi;
			ctx.fillRect(x + 5, sy + 1.2, s - 10, 2);
			ctx.strokeStyle = INK$1;
			ctx.lineWidth = 1.8;
			ctx.stroke();
		}
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.arc(x + s / 2, top + h / 2, 4.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = INK$1;
		ctx.lineWidth = 1.8;
		ctx.stroke();
	} else {
		const slatH = 9.5;
		for (let i = 0; i < 3; i++) {
			const sy = top + 1 + i * 12;
			ctx.fillStyle = st.slats[i];
			ctx.fillRect(x + 2.5, sy, s - 5, slatH);
			ctx.fillStyle = st.slatHi;
			ctx.fillRect(x + 3.5, sy + 1, s - 7, 2);
			ctx.fillStyle = st.slatShadow;
			ctx.fillRect(x + 3.5, sy + slatH - 2, s - 7, 1.8);
			ctx.strokeStyle = INK$1;
			ctx.lineWidth = 1.8;
			ctx.strokeRect(x + 2.5, sy, s - 5, slatH);
			ctx.fillStyle = theme === "factory" ? "#FFE08A" : theme === "crystal" ? "#FFFFFF" : INK$1;
			ctx.fillRect(x + 6, sy + 3.5, 2.5, 2.5);
			ctx.fillRect(x + s - 8.5, sy + 3.5, 2.5, 2.5);
		}
		if (theme === "volcano") {
			ctx.fillStyle = "#FF6B2B";
			ctx.fillRect(x + s / 2 - 4, top + h / 2 - 2, 8, 4);
		} else if (theme === "desert") {
			ctx.fillStyle = "#FFF0B8";
			ctx.beginPath();
			ctx.moveTo(x + s / 2, top + 6);
			ctx.lineTo(x + s / 2 + 6, top + h - 7);
			ctx.lineTo(x + s / 2 - 6, top + h - 7);
			ctx.closePath();
			ctx.fill();
			ctx.strokeStyle = INK$1;
			ctx.lineWidth = 1.6;
			ctx.stroke();
		} else if (theme === "ice") {
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(x + 6, top + 1, s - 12, 3.5);
		} else if (theme === "crystal") {
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.moveTo(x + s / 2, top + 6);
			ctx.lineTo(x + s / 2 + 5, top + h / 2);
			ctx.lineTo(x + s / 2, top + h - 6);
			ctx.lineTo(x + s / 2 - 5, top + h / 2);
			ctx.closePath();
			ctx.fill();
			ctx.strokeStyle = INK$1;
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}
	}
	roundRect(ctx, x + 2, top, s - 4, h, theme === "space" ? 8 : theme === "ocean" ? 6 : 3);
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.6;
	ctx.stroke();
	if (pulse > .62) {
		const sx = x + s / 2 + 8;
		const sy = y - 1 + bob * .5;
		ctx.fillStyle = "#FFFCE0";
		ctx.strokeStyle = INK$1;
		ctx.lineWidth = 1.3;
		ctx.beginPath();
		ctx.moveTo(sx, sy - 4.5);
		ctx.lineTo(sx + 1.4, sy - 1.4);
		ctx.lineTo(sx + 4.5, sy);
		ctx.lineTo(sx + 1.4, sy + 1.4);
		ctx.lineTo(sx, sy + 4.5);
		ctx.lineTo(sx - 1.4, sy + 1.4);
		ctx.lineTo(sx - 4.5, sy);
		ctx.lineTo(sx - 1.4, sy - 1.4);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
}
function drawWorldUsedBasket(ctx, x, y, s, theme) {
	const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
	const top = y + 10;
	const h = s - 11;
	roundRect(ctx, x + 2, y + 4, s - 4, s - 5, theme === "space" ? 7 : 3);
	ctx.fillStyle = st.emptyBack;
	ctx.fill();
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.2;
	ctx.stroke();
	ctx.fillStyle = st.emptyPost;
	ctx.fillRect(x + 3, top + 1, 7, h - 2);
	ctx.fillRect(x + s - 10, top + 1, 7, h - 2);
	const slatH = 10;
	for (let i = 0; i < 3; i++) {
		const sy = top + 1 + i * 12.5;
		ctx.fillStyle = st.emptySlats[i];
		ctx.fillRect(x + 2.5, sy, s - 5, slatH);
		ctx.fillStyle = st.emptyHi;
		ctx.fillRect(x + 3.5, sy + 1, s - 7, 1.8);
		ctx.strokeStyle = INK$1;
		ctx.lineWidth = 1.8;
		ctx.strokeRect(x + 2.5, sy, s - 5, slatH);
		ctx.fillStyle = INK$1;
		ctx.fillRect(x + 6, sy + 3.8, 2.2, 2.2);
		ctx.fillRect(x + s - 8.2, sy + 3.8, 2.2, 2.2);
	}
	roundRect(ctx, x + 2, top, s - 4, h, theme === "space" ? 7 : 3);
	ctx.strokeStyle = INK$1;
	ctx.lineWidth = 2.5;
	ctx.stroke();
}
// src/game/renderer.ts
var INK = PALETTE.ink;
var TILE_CACHE_PAD = 3;
var TILE_CACHE_SCALE = 1.5;
var tileSpriteCache = /* @__PURE__ */ new Map();
var CAPY_GRAD_CACHE = /* @__PURE__ */ new WeakMap();
function getCachedLinearGrad(ctx, key, x0, y0, x1, y1, stops) {
	let map = CAPY_GRAD_CACHE.get(ctx);
	if (!map) {
		map = /* @__PURE__ */ new Map();
		CAPY_GRAD_CACHE.set(ctx, map);
	}
	const existing = map.get(key);
	if (existing) return existing;
	if (map.size > 256) map.clear();
	const g = ctx.createLinearGradient(x0, y0, x1, y1);
	for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
	map.set(key, g);
	return g;
}
function getCachedRadialGrad(ctx, key, x0, y0, r0, x1, y1, r1, stops) {
	let map = CAPY_GRAD_CACHE.get(ctx);
	if (!map) {
		map = /* @__PURE__ */ new Map();
		CAPY_GRAD_CACHE.set(ctx, map);
	}
	const existing = map.get(key);
	if (existing) return existing;
	if (map.size > 256) map.clear();
	const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
	for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
	map.set(key, g);
	return g;
}
function roundRectPath(ctx, x, y, w, h, r) {
	const rad = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rad, y);
	ctx.arcTo(x + w, y, x + w, y + h, rad);
	ctx.arcTo(x + w, y + h, x, y + h, rad);
	ctx.arcTo(x, y + h, x, y, rad);
	ctx.arcTo(x, y, x + w, y, rad);
	ctx.closePath();
}
function drawStaticTileCached(ctx, tile, x, y, above, col, row, theme) {
	if (typeof document === "undefined") return false;
	const key = `${theme}|${tile}|${tile === "ground" || tile === "sand" ? above === tile ? "b" : "t" : tile === "dirt" ? String(col + row & 1) : "0"}`;
	let sprite = tileSpriteCache.get(key);
	if (!sprite) {
		const dim = 54;
		sprite = document.createElement("canvas");
		sprite.width = Math.round(dim * TILE_CACHE_SCALE);
		sprite.height = Math.round(dim * TILE_CACHE_SCALE);
		const sctx = sprite.getContext("2d");
		if (!sctx) return false;
		sctx.setTransform(TILE_CACHE_SCALE, 0, 0, TILE_CACHE_SCALE, 0, 0);
		drawTileUncached(sctx, tile, TILE_CACHE_PAD, TILE_CACHE_PAD, above, 0, col, row, theme);
		tileSpriteCache.set(key, sprite);
	}
	const dim = 54;
	ctx.drawImage(sprite, x - TILE_CACHE_PAD, y - TILE_CACHE_PAD, dim, dim);
	return true;
}
function renderGameWorld(ctx, width, height, state) {
	const { level, time, camX, camY, shakeX, shakeY } = state;
	drawBackground(ctx, width, height, level.theme, camX, time);
	ctx.save();
	ctx.translate(Math.round(-camX + shakeX), Math.round(-camY + shakeY));
	const startCol = Math.max(0, Math.floor((camX - 64) / 48));
	const endCol = Math.min(level.cols - 1, Math.ceil((camX + width + 64) / 48));
	const startRow = Math.max(0, Math.floor((camY - 64) / 48));
	const endRow = Math.min(level.rows - 1, Math.ceil((camY + height + 64) / 48));
	const goalX = level.goal.col * 48;
	if (goalX > camX - 140 && goalX < camX + width + 140) drawGoalArch(ctx, level, time);
	for (let r = startRow; r <= endRow; r++) {
		const rowTiles = level.tiles[r];
		const aboveRow = level.tiles[r - 1];
		for (let c = startCol; c <= endCol; c++) {
			const tile = rowTiles[c];
			if (tile === "empty" || tile === "lava" || tile === "water") continue;
			let bump = 0;
			if (tile === "citrusBlock" || tile === "usedBlock") {
				const reward = state.rewards.get(`${c},${r}`);
				if (reward) bump = reward.bumpOffset;
			}
			drawTile(ctx, tile, c * 48, r * 48 - bump, aboveRow?.[c], time, c, r, level.theme);
		}
	}
	for (const plat of state.platforms) {
		if (plat.x + plat.w < camX - 60 || plat.x > camX + width + 60) continue;
		drawMovingPlatform(ctx, plat);
	}
	for (const tuft of state.tufts) {
		if (tuft.plucked) continue;
		if (tuft.x < camX - 60 || tuft.x > camX + width + 60) continue;
		drawGrassTuft(ctx, tuft, time);
	}
	for (const item of state.pickups) {
		if (item.x < camX - 60 || item.x > camX + width + 60) continue;
		drawPickup(ctx, item, time);
	}
	for (const enemy of state.enemies) {
		if (enemy.x + enemy.w < camX - 80 || enemy.x > camX + width + 80) continue;
		drawEnemy(ctx, enemy, time);
	}
	for (const player of state.players) {
		if (!player.alive) continue;
		drawCapybaraPlayer(ctx, player, time, state.mode === "2p", state.isTitle, state.lang === "en" ? "P" : "G");
	}
	for (const proj of state.projectiles) {
		if (proj.x < camX - 60 || proj.x > camX + width + 60) continue;
		drawProjectile(ctx, proj, time);
	}
	let hasVisibleLava = false;
	for (let r = startRow; r <= endRow; r++) {
		const rowTiles = level.tiles[r];
		const aboveRow = level.tiles[r - 1];
		for (let c = startCol; c <= endCol; c++) {
			const tile = rowTiles[c];
			if (tile !== "lava" && tile !== "water") continue;
			if (tile === "lava") hasVisibleLava = true;
			const isTop = aboveRow?.[c] !== tile;
			drawLiquidTile(ctx, tile, c * 48, r * 48, isTop, time, c, r, level.rows);
		}
	}
	if (hasVisibleLava) for (const item of state.pickups) {
		if (item.kind !== "coin") continue;
		if (item.x < camX - 60 || item.x > camX + width + 60) continue;
		const tc = Math.floor((item.x + item.w / 2) / 48);
		const tr = Math.floor((item.y + item.h / 2) / 48);
		if (level.tiles[tr]?.[tc] === "lava") {
			ctx.save();
			ctx.globalAlpha = .85;
			drawPickup(ctx, item, time);
			ctx.restore();
		}
	}
	const worldBottomY = level.rows * 48;
	if (worldBottomY < camY + height) {
		const skirtH = camY + height - worldBottomY + 8;
		ctx.fillStyle = level.theme === "meadow" || level.theme === "forest" ? PALETTE.dirtDark : level.theme === "sky" ? "#4EA64B" : level.theme === "desert" ? "#9E6930" : level.theme === "volcano" ? "#8F2212" : level.theme === "night" ? "#1E2036" : level.theme === "ice" ? "#5891C4" : level.theme === "ocean" ? "#0E4E68" : level.theme === "factory" ? "#3E332E" : level.theme === "crystal" ? "#2C184A" : level.theme === "space" ? "#181C44" : "#4A383E";
		ctx.fillRect(camX - 64, worldBottomY, width + 128, skirtH);
	}
	if (camY < 0 && camX < 96) {
		ctx.fillStyle = level.theme === "fortress" ? "#6D5D66" : level.theme === "desert" ? "#B88A52" : level.theme === "volcano" ? "#4A3533" : level.theme === "night" ? "#4B4563" : level.theme === "ice" ? "#7EB6E0" : level.theme === "ocean" ? "#2C6E85" : level.theme === "factory" ? "#66564E" : level.theme === "crystal" ? "#54357A" : level.theme === "space" ? "#3A4670" : "#7E7268";
		ctx.fillRect(0, camY - 12, 48, -camY + 14);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.strokeRect(0, camY - 12, 48, -camY + 14);
	}
	drawParticles(ctx, state.particles);
	drawFloatingTexts(ctx, state.floatingTexts);
	ctx.restore();
}
function drawBackground(ctx, w, h, theme, camX, time) {
	if (isNewBiomeTheme(theme)) {
		drawNewBiomeBackground(ctx, w, h, theme, camX, time);
		return;
	}
	const bands = theme === "meadow" ? [
		"#4A84F7",
		"#5C94FC",
		"#74A9FF",
		"#92C1FF",
		"#B7DAFF"
	] : theme === "sky" ? [
		"#3A75EC",
		"#518CF9",
		"#6CA6FF",
		"#8EC0FF",
		"#C4E4FF"
	] : theme === "forest" ? [
		"#3F8CD6",
		"#56A4E6",
		"#72B9F0",
		"#96CEF7",
		"#C3E6FF"
	] : theme === "desert" ? [
		"#4E8DF7",
		"#6CA6FF",
		"#93C4FF",
		"#C8DFEB",
		"#F9DFAA"
	] : theme === "volcano" ? [
		"#2D1C26",
		"#452424",
		"#692C21",
		"#953A1E",
		"#C44E20"
	] : theme === "night" ? [
		"#0B1026",
		"#141B3D",
		"#1E2754",
		"#28336B",
		"#344182"
	] : [
		"#241C35",
		"#362747",
		"#4D3254",
		"#6B3E54",
		"#8F4D4A"
	];
	const bandH = Math.ceil(h / bands.length);
	for (let i = 0; i < bands.length; i++) {
		ctx.fillStyle = bands[i];
		ctx.fillRect(0, i * bandH, w, bandH + 1);
	}
	if (theme === "night") {
		for (let i = 0; i < 24; i++) {
			const sx = ((i * 173 + 41) % w + w) % w;
			const sy = (i * 89 + 19) % Math.max(80, Math.floor(h * .56));
			const twinkle = .45 + Math.sin(time * (2.5 + i % 4 * .7) + i * 1.9) * .45;
			ctx.fillStyle = i % 3 === 0 ? "#FFEFA8" : "#E8F2FF";
			ctx.globalAlpha = twinkle;
			const sz = i % 4 === 0 ? 4 : 3;
			ctx.fillRect(sx, sy, sz, sz);
		}
		ctx.globalAlpha = 1;
	} else {
		ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
		for (let x = 0; x < w; x += 24) {
			ctx.fillRect(x, bandH - 4, 12, 4);
			ctx.fillRect(x + 12, bandH * 2 - 4, 12, 4);
		}
	}
	ctx.save();
	const sunX = w * .84 - camX * .02 % 100;
	const sunY = h * .19;
	const moonR = theme === "volcano" ? 42 : theme === "night" ? 46 : 48;
	if (theme === "night") {
		ctx.fillStyle = "rgba(220, 232, 255, 0.16)";
		ctx.beginPath();
		ctx.arc(sunX, sunY, moonR + 18, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.fillStyle = theme === "meadow" || theme === "sky" || theme === "forest" ? "#FFE76B" : theme === "desert" ? "#FFD95A" : theme === "volcano" ? "#FF964A" : theme === "night" ? "#F2F5DE" : "#FFE0A3";
	ctx.beginPath();
	ctx.arc(sunX, sunY, moonR, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK;
	ctx.lineWidth = 3;
	ctx.stroke();
	if (theme === "night") {
		ctx.fillStyle = "rgba(155, 168, 198, 0.45)";
		ctx.beginPath();
		ctx.arc(sunX - 14, sunY - 10, 7, 0, Math.PI * 2);
		ctx.arc(sunX + 12, sunY + 8, 9, 0, Math.PI * 2);
		ctx.arc(sunX - 4, sunY + 18, 5, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
	const cloudColor = theme === "volcano" || theme === "fortress" ? "rgba(255, 218, 190, 0.24)" : theme === "night" ? "rgba(164, 182, 232, 0.22)" : "#FFFFFF";
	const cloudShadow = theme === "volcano" || theme === "fortress" ? "rgba(255, 190, 160, 0.12)" : theme === "night" ? "rgba(40, 52, 98, 0.35)" : "#DCEBFF";
	const cloudStroke = theme === "volcano" || theme === "fortress" || theme === "night" ? "rgba(20, 18, 34, 0.48)" : INK;
	for (let i = 0; i < 6; i++) {
		const cx = ((i * 290 - camX * .1 + time * (5 + i % 3 * 2)) % (w + 260) + (w + 260)) % (w + 260) - 130;
		const cy = 78 + i % 3 * 52;
		const sc = .82 + i % 2 * .24;
		ctx.save();
		ctx.translate(cx, cy);
		ctx.scale(sc, sc);
		ctx.fillStyle = cloudColor;
		ctx.strokeStyle = cloudStroke;
		ctx.lineWidth = 2.8;
		ctx.lineJoin = "round";
		ctx.beginPath();
		ctx.moveTo(-36, 14);
		ctx.bezierCurveTo(-48, 14, -50, -6, -30, -8);
		ctx.bezierCurveTo(-24, -26, 6, -30, 16, -12);
		ctx.bezierCurveTo(36, -16, 48, 0, 38, 14);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = cloudShadow;
		ctx.fillRect(-32, 8, 64, 5);
		ctx.stroke();
		ctx.restore();
	}
	if (theme === "volcano" || theme === "fortress" || theme === "night") {
		ctx.save();
		const isNight = theme === "night";
		for (let i = 0; i < 14; i++) {
			const ex = (i * 137 + time * (isNight ? 14 : 18) + Math.sin(time + i) * 25) % w;
			const ey = h - ((time * ((isNight ? 18 : 28) + i % 4 * 9) + i * 73) % (h * .75) + 60);
			ctx.fillStyle = isNight ? i % 2 === 0 ? "#9EEAF9" : "#FFE87A" : i % 2 === 0 ? "#FFD15C" : "#FF7B2E";
			ctx.globalAlpha = .4 + Math.sin(time * 4 + i) * .25;
			ctx.beginPath();
			ctx.arc(ex, ey, 2.2 + i % 3, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.restore();
	}
	const hillBase = h * .69;
	const farColor = theme === "meadow" || theme === "sky" ? "#6DC468" : theme === "forest" ? "#499F57" : theme === "desert" ? "#E5AF72" : theme === "volcano" ? "#4A241A" : theme === "night" ? "#1B2344" : "#422C31";
	const nearColor = theme === "meadow" || theme === "sky" ? "#4EA64B" : theme === "forest" ? "#347A42" : theme === "desert" ? "#D69656" : theme === "volcano" ? "#63291A" : theme === "night" ? "#121830" : "#563638";
	ctx.fillStyle = farColor;
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.moveTo(0, h);
	for (let x = -48; x <= w + 96; x += 48) {
		const wx = x + camX * .14;
		const wave = theme === "volcano" ? Math.abs(Math.sin(wx * .0042)) * 115 + Math.cos(wx * .011) * 18 : Math.sin(wx * .0048) * 58 + Math.cos(wx * .009) * 24;
		ctx.lineTo(x, hillBase - 75 - wave);
	}
	ctx.lineTo(w, h);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = nearColor;
	ctx.beginPath();
	ctx.moveTo(0, h);
	for (let x = -48; x <= w + 96; x += 48) {
		const wx = x + camX * .26;
		const y = hillBase - 18 - Math.sin(wx * .0075 + 1.2) * 32;
		ctx.lineTo(x, y);
	}
	ctx.lineTo(w, h);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
}
function drawTile(ctx, tile, x, y, above, time, col, row, theme = "meadow") {
	if (drawStaticTileCached(ctx, tile, x, y, above, col, row, theme)) return;
	drawTileUncached(ctx, tile, x, y, above, time, col, row, theme);
}
function drawTileUncached(ctx, tile, x, y, above, time, col, row, theme = "meadow") {
	const s = 48;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	if (tile === "ground") {
		const isIce = theme === "ice";
		const isOcean = theme === "ocean";
		const isNight = theme === "night";
		const isDesert = theme === "desert";
		const isForest = theme === "forest";
		const dirtBase = isIce ? "#6298C9" : isOcean ? "#B88C5E" : isNight ? "#2B2F4A" : isDesert ? "#C78E4E" : PALETTE.dirt;
		const dirtSpeck = isIce ? "#4576A6" : isOcean ? "#8A633C" : isNight ? "#1D2036" : isDesert ? "#9E6930" : PALETTE.dirtDark;
		ctx.fillStyle = dirtBase;
		ctx.fillRect(x, y, s, s);
		ctx.fillStyle = dirtSpeck;
		ctx.fillRect(x + 6, y + 26, 8, 6);
		ctx.fillRect(x + 28, y + 34, 10, 6);
		if (above === "ground") {
			ctx.fillRect(x + 18, y + 10, 12, 6);
			ctx.fillRect(x + 6, y + 6, 8, 5);
			return;
		}
		ctx.fillStyle = isIce ? "#E8F7FF" : isOcean ? "#34B5A0" : isNight ? "#2F5266" : isForest ? "#59A64D" : PALETTE.grass;
		ctx.fillRect(x, y, 48.5, 18);
		ctx.fillStyle = isIce ? "#FFFFFF" : isOcean ? "#72EFDD" : isNight ? "#56869E" : isForest ? "#89D16D" : "#9CE077";
		ctx.fillRect(x, y + 2, s, 5);
		ctx.fillStyle = isIce ? "#9AD6F5" : isOcean ? "#1E8277" : isNight ? "#1E3545" : isForest ? "#3C7537" : "#4E823C";
		ctx.fillRect(x, y + 14, s, 4);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.moveTo(x, y + 1);
		ctx.lineTo(x + s, y + 1);
		ctx.moveTo(x, y + 18);
		ctx.lineTo(x + s, y + 18);
		ctx.stroke();
		return;
	}
	if (tile === "dirt") {
		const isIce = theme === "ice";
		const isOcean = theme === "ocean";
		const isNight = theme === "night";
		const isDesert = theme === "desert";
		ctx.fillStyle = isIce ? "#5B8EC0" : isOcean ? "#B5885B" : isNight ? "#2B2F4A" : isDesert ? "#C78E4E" : PALETTE.dirt;
		ctx.fillRect(x, y, s, s);
		ctx.fillStyle = isIce ? "#416D99" : isOcean ? "#875F39" : isNight ? "#1D2036" : isDesert ? "#9E6930" : PALETTE.dirtDark;
		if ((col + row) % 2 === 0) {
			ctx.fillRect(x + 8, y + 10, 12, 6);
			ctx.fillRect(x + 28, y + 28, 10, 6);
			ctx.fillStyle = isIce ? "#8FC3EC" : isOcean ? "#D2A774" : isNight ? "#454B6E" : isDesert ? "#E0B173" : "#B58052";
			ctx.fillRect(x + 8, y + 8, 8, 3);
		} else {
			ctx.fillRect(x + 20, y + 14, 14, 6);
			ctx.fillRect(x + 6, y + 32, 8, 6);
		}
		return;
	}
	if (tile === "sand") {
		const isOcean = theme === "ocean";
		ctx.fillStyle = isOcean ? above === "sand" ? "#B88F62" : "#E6C690" : above === "sand" ? "#D69A59" : "#EDC27D";
		ctx.fillRect(x, y, s, s);
		if (above !== "sand") {
			ctx.fillStyle = isOcean ? "#FFF1CF" : "#F9DEAA";
			ctx.fillRect(x, y + 2, s, 7);
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.6;
			ctx.beginPath();
			ctx.moveTo(x, y + 1);
			ctx.lineTo(x + s, y + 1);
			ctx.stroke();
		} else {
			ctx.fillStyle = isOcean ? "#916B43" : "#BA7D40";
			ctx.fillRect(x + 10, y + 18, 10, 5);
			ctx.fillRect(x + 28, y + 32, 8, 5);
		}
		return;
	}
	if (tile === "stone" || tile === "castle") {
		let base = tile === "castle" ? "#6D5D66" : "#7E7268";
		let hi = tile === "castle" ? "#9B8993" : "#A99C90";
		let lo = tile === "castle" ? "#4F4249" : "#5E544C";
		if (theme === "desert") {
			base = tile === "castle" ? "#B38047" : "#B88A52";
			hi = "#E6C28A";
			lo = "#80572A";
		} else if (theme === "volcano") {
			base = tile === "castle" ? "#452E2E" : "#4A3533";
			hi = "#7A524B";
			lo = "#281918";
		} else if (theme === "ice") {
			base = tile === "castle" ? "#86C1EC" : "#6DA5D4";
			hi = "#DDF5FF";
			lo = "#4674A3";
		} else if (theme === "ocean") {
			base = "#2C6E85";
			hi = "#62B6CB";
			lo = "#174457";
		} else if (theme === "factory") {
			base = tile === "castle" ? "#6F5548" : "#7A6B60";
			hi = "#C98A3C";
			lo = "#3E2E26";
		} else if (theme === "crystal") {
			base = tile === "castle" ? "#583482" : "#442868";
			hi = "#B87DFF";
			lo = "#281340";
		} else if (theme === "space") {
			base = tile === "castle" ? "#3B4670" : "#4B5680";
			hi = "#8AC7FF";
			lo = "#202644";
		}
		ctx.fillStyle = base;
		ctx.fillRect(x, y, s, s);
		ctx.fillStyle = hi;
		ctx.fillRect(x + 3, y + 3, s * .44, 4);
		ctx.fillRect(x + s * .5, y + s * .52, s * .44, 4);
		ctx.fillStyle = lo;
		ctx.fillRect(x + 3, y + s * .44, s * .44, 4);
		ctx.fillRect(x + s * .5, y + s - 6, s * .44, 4);
		if (theme === "factory") {
			ctx.fillStyle = INK;
			ctx.fillRect(x + 4, y + 4, 5, 5);
			ctx.fillRect(x + s - 9, y + 4, 5, 5);
			ctx.fillRect(x + 4, y + s - 9, 5, 5);
			ctx.fillRect(x + s - 9, y + s - 9, 5, 5);
			ctx.fillStyle = "#E5B263";
			ctx.fillRect(x + 5, y + 5, 3, 3);
			ctx.fillRect(x + s - 8, y + 5, 3, 3);
			ctx.fillRect(x + 5, y + s - 8, 3, 3);
			ctx.fillRect(x + s - 8, y + s - 8, 3, 3);
		}
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.strokeRect(x + 1, y + 1, 46, 46);
		return;
	}
	if (tile === "brick" || tile === "crackedBrick") {
		drawWorldBrick(ctx, x, y, s, theme, tile === "crackedBrick");
		return;
	}
	if (tile === "crate") {
		roundRectPath(ctx, x + 2, y + 2, 44, 44, 4);
		ctx.fillStyle = "#E0A96D";
		ctx.fill();
		ctx.fillStyle = "#F5CF9A";
		ctx.fillRect(x + 4, y + 4, 40, 4);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.8;
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(x + 8, y + 8);
		ctx.lineTo(x + s - 8, y + s - 8);
		ctx.moveTo(x + s - 8, y + 8);
		ctx.lineTo(x + 8, y + s - 8);
		ctx.stroke();
		return;
	}
	if (tile === "citrusBlock") {
		drawWorldFruitBasket(ctx, x, y, s, col, time, theme);
		return;
	}
	if (tile === "usedBlock") {
		drawWorldUsedBasket(ctx, x, y, s, theme);
		return;
	}
	if (tile === "pow") {
		roundRectPath(ctx, x + 1, y + 1, 46, 46, 8);
		ctx.fillStyle = "#4B7EC9";
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.stroke();
		ctx.fillStyle = "#FFF7D6";
		ctx.font = "700 16px Fredoka, sans-serif";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText("POW", x + s / 2, y + s / 2 + 1);
		return;
	}
	if (tile === "platform") {
		roundRectPath(ctx, x - 1, y + 2, 50, 16, 4);
		ctx.fillStyle = "#D2945B";
		ctx.fill();
		ctx.fillStyle = "#EBB780";
		ctx.fillRect(x, y + 4, s, 4);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.moveTo(x - 1, y + 2);
		ctx.lineTo(x + s + 1, y + 2);
		ctx.moveTo(x - 1, y + 18);
		ctx.lineTo(x + s + 1, y + 18);
		ctx.stroke();
	}
}
function drawMovingPlatform(ctx, plat) {
	roundRectPath(ctx, plat.x, plat.y, plat.w, plat.h, 8);
	ctx.fillStyle = "#C9894C";
	ctx.fill();
	ctx.fillStyle = "#E8B782";
	ctx.fillRect(plat.x + 6, plat.y + 3, plat.w - 12, 4);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.8;
	ctx.stroke();
}
function drawLiquidTile(ctx, tile, x, y, isTop, time, col, row, totalRows) {
	const s = 48;
	const waveAt = (wx) => Math.sin(wx * .055 + time * 3.4) * 4.5;
	const depthT = Math.max(0, Math.min(1, (row - (totalRows - 5)) / 5));
	if (tile === "lava") {
		if (!isTop) {
			ctx.fillStyle = depthT > .66 ? "#B83610" : depthT > .33 ? "#CE4215" : "#E2501A";
			ctx.fillRect(x - .5, y - .5, 49, 49);
			return;
		}
		ctx.fillStyle = "#FF7624";
		ctx.beginPath();
		ctx.moveTo(x - .5, y + s + 1);
		for (let i = 0; i <= 4; i++) {
			const px = x + s * i / 4;
			ctx.lineTo(px, y + 7 + waveAt(px));
		}
		ctx.lineTo(x + s + .5, y + s + 1);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = "#FFD35C";
		ctx.lineWidth = 4.5;
		ctx.lineCap = "round";
		ctx.beginPath();
		for (let i = 0; i <= 4; i++) {
			const px = x + s * i / 4;
			const py = y + 7 + waveAt(px);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
		const bubblePhase = (time * .85 + col * .43) % 2.6;
		if (bubblePhase < .72) {
			const br = 2.5 + Math.sin(bubblePhase * Math.PI * 1.4) * 5;
			ctx.fillStyle = "#FFE491";
			ctx.beginPath();
			ctx.arc(x + 24, y + 10 - bubblePhase * 7, Math.max(1, br), 0, Math.PI * 2);
			ctx.fill();
		}
	} else {
		if (!isTop) {
			ctx.fillStyle = "rgba(62, 148, 192, 0.82)";
			ctx.fillRect(x, y, s, s);
			return;
		}
		ctx.fillStyle = "rgba(98, 190, 228, 0.78)";
		ctx.beginPath();
		ctx.moveTo(x - .5, y + s + 1);
		for (let i = 0; i <= 4; i++) {
			const px = x + s * i / 4;
			ctx.lineTo(px, y + 7 + waveAt(px) * .7);
		}
		ctx.lineTo(x + s + .5, y + s + 1);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = "#E8F8FF";
		ctx.lineWidth = 3;
		ctx.beginPath();
		for (let i = 0; i <= 4; i++) {
			const px = x + s * i / 4;
			const py = y + 7 + waveAt(px) * .7;
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
	}
}
function drawGoalArch(ctx, level, time) {
	drawThemedGoalDoor(ctx, level, time);
}
function drawGrassTuft(ctx, tuft, time) {
	const sway = Math.sin(time * 3.8 + tuft.swayPhase) * 3;
	ctx.save();
	ctx.translate(tuft.x, tuft.y);
	const isCitrus = tuft.content === "lava" || tuft.content === "pineapple" || tuft.content === "jump" || tuft.content === "shield";
	if (isCitrus) {
		ctx.fillStyle = "rgba(255, 224, 102, 0.36)";
		ctx.beginPath();
		ctx.arc(0, -10, 18 + Math.sin(time * 5 + tuft.swayPhase) * 3, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.fillStyle = isCitrus ? "#68BA54" : "#7BC25C";
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.6;
	ctx.beginPath();
	ctx.moveTo(-14, 0);
	ctx.quadraticCurveTo(-18 + sway, -18, -8 + sway, -24);
	ctx.quadraticCurveTo(-2 + sway, -12, 0 + sway * .7, -28);
	ctx.quadraticCurveTo(4 + sway, -12, 10 + sway, -23);
	ctx.quadraticCurveTo(18 + sway, -16, 14, 0);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	if (isCitrus) {
		ctx.fillStyle = CITRUS_DEFS[tuft.content].color;
		ctx.beginPath();
		ctx.arc(0, -6, 6.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	}
	ctx.restore();
}
function drawCitrusIcon(ctx, kind, x, y, r, time) {
	ctx.save();
	ctx.translate(x, y);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.6;
	ctx.lineJoin = "round";
	ctx.fillStyle = CITRUS_DEFS[kind].highlight;
	ctx.globalAlpha = .38 + Math.sin(time * 6) * .14;
	ctx.beginPath();
	ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
	ctx.fill();
	ctx.globalAlpha = 1;
	if (kind === "lava") {
		ctx.fillStyle = "#FF622E";
		ctx.beginPath();
		ctx.arc(0, 2, r * .96, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFB547";
		ctx.beginPath();
		ctx.ellipse(-r * .3, -r * .18, r * .28, r * .18, -.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFD15C";
		ctx.beginPath();
		ctx.moveTo(-4, -r * .72);
		ctx.quadraticCurveTo(0, -r * 1.45, 6, -r * .75);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#58A84D";
		ctx.beginPath();
		ctx.ellipse(r * .48, -r * .78, r * .38, r * .2, -.45, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (kind === "pineapple") {
		ctx.fillStyle = "#F8D947";
		ctx.beginPath();
		ctx.ellipse(0, 3, r * .95, r * .82, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "rgba(196, 128, 12, 0.55)";
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(-r * .45, -2);
		ctx.lineTo(r * .35, r * .55);
		ctx.moveTo(r * .45, -2);
		ctx.lineTo(-r * .35, r * .55);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.fillStyle = "#4E9C45";
		ctx.beginPath();
		ctx.moveTo(-7, -r * .6);
		ctx.lineTo(-11, -r * 1.25);
		ctx.lineTo(-3, -r * .85);
		ctx.lineTo(0, -r * 1.42);
		ctx.lineTo(4, -r * .85);
		ctx.lineTo(11, -r * 1.22);
		ctx.lineTo(7, -r * .6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (kind === "jump") {
		const flap = Math.sin(time * 12) * .25;
		ctx.fillStyle = "#FFF9E5";
		ctx.save();
		ctx.rotate(-.2 + flap);
		ctx.beginPath();
		ctx.ellipse(-r * 1.05, 0, r * .5, r * .26, -.35, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.save();
		ctx.rotate(.2 - flap);
		ctx.beginPath();
		ctx.ellipse(r * 1.05, 0, r * .5, r * .26, .35, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#F48C25";
		ctx.beginPath();
		ctx.arc(0, 1, r * .9, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFD08A";
		ctx.beginPath();
		ctx.arc(-r * .28, -r * .24, r * .22, 0, Math.PI * 2);
		ctx.fill();
	} else {
		ctx.fillStyle = "#FFF4DA";
		ctx.beginPath();
		ctx.arc(0, 0, r, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F4728C";
		ctx.beginPath();
		ctx.arc(0, 0, r * .78, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#FFF4DA";
		ctx.lineWidth = 1.8;
		for (let i = 0; i < 6; i++) {
			const a = i * Math.PI / 3;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78);
			ctx.stroke();
		}
	}
	ctx.restore();
}
function drawPickup(ctx, item, time) {
	const bob = Math.sin(time * 5 + item.bobPhase) * 4;
	const cx = item.x + item.w / 2;
	const cy = item.y + item.h / 2 + bob;
	if (item.kind === "lava" || item.kind === "pineapple" || item.kind === "jump" || item.kind === "shield") {
		drawCitrusIcon(ctx, item.kind, cx, cy, 15, time);
		return;
	}
	ctx.save();
	ctx.translate(cx, cy);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.6;
	if (item.kind === "coin") {
		const squeeze = .72 + Math.abs(Math.sin(time * 4 + item.bobPhase)) * .28;
		ctx.scale(squeeze, 1);
		ctx.fillStyle = "#F7D560";
		ctx.beginPath();
		ctx.arc(0, 0, 12, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFEFA6";
		ctx.beginPath();
		ctx.arc(-3, -3, 3.5, 0, Math.PI * 2);
		ctx.fill();
	} else if (item.kind === "cherry") {
		ctx.strokeStyle = "#4B8E3F";
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.moveTo(-6, 4);
		ctx.quadraticCurveTo(-2, -14, 6, -12);
		ctx.moveTo(6, 6);
		ctx.quadraticCurveTo(8, -8, 6, -12);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.fillStyle = "#DF4B57";
		ctx.beginPath();
		ctx.arc(-6, 6, 7.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(7, 8, 7.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (item.kind === "heart") {
		ctx.fillStyle = "#F06A78";
		ctx.beginPath();
		ctx.moveTo(0, 10);
		ctx.bezierCurveTo(-15, -1, -13, -13, 0, -5);
		ctx.bezierCurveTo(13, -13, 15, -1, 0, 10);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (item.kind === "bird") drawZyzio(ctx, time, {
		flying: false,
		phase: item.bobPhase,
		scale: 1.25
	});
	else if (item.kind === "turnip") drawTurnipShape(ctx, 0, 2, 11);
	else if (item.kind === "hat" && item.hatId) {
		ctx.fillStyle = `rgba(255, 228, 94, ${.35 + Math.sin(time * 7 + item.bobPhase) * .14})`;
		ctx.beginPath();
		ctx.arc(0, 0, 19, 0, Math.PI * 2);
		ctx.fill();
		drawFunnyHat(ctx, item.hatId, 0, 8, 1.05, time);
	}
	ctx.restore();
}
function drawTurnipShape(ctx, x, y, r) {
	ctx.save();
	ctx.translate(x, y);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.4;
	ctx.fillStyle = "#62B356";
	ctx.beginPath();
	ctx.moveTo(0, -r * .6);
	ctx.ellipse(-5, -r * 1.1, 4, 7, -.45, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.beginPath();
	ctx.ellipse(5, -r * 1.1, 4, 7, .45, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FFF9EE";
	ctx.beginPath();
	ctx.arc(0, 0, r, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#DE6B9A";
	ctx.beginPath();
	ctx.arc(0, r * .25, r * .55, 0, Math.PI);
	ctx.fill();
	ctx.restore();
}
function drawZyzio(ctx, time, opts) {
	ctx.save();
	const { flying, phase, scale, vx = 1, vy = 0 } = opts;
	const pulse = .72 + Math.sin(time * (flying ? 12 : 6) + phase) * .2;
	const auraR = (flying ? 26 : 21) * scale;
	const haloGrad = flying ? getCachedRadialGrad(ctx, "zyzio-fly-halo", 0, 0, 4, 0, 0, 26, [
		[0, "rgba(114, 239, 224, 0.52)"],
		[.55, "rgba(255, 228, 94, 0.24)"],
		[1, "rgba(114, 239, 224, 0)"]
	]) : getCachedRadialGrad(ctx, "zyzio-wait-halo", 0, 0, 4, 0, 0, 21, [
		[0, "rgba(255, 228, 94, 0.5)"],
		[.6, "rgba(114, 239, 224, 0.2)"],
		[1, "rgba(255, 228, 94, 0)"]
	]);
	ctx.save();
	ctx.globalAlpha *= pulse;
	ctx.translate(0, flying ? 0 : -2);
	ctx.scale(scale, scale);
	ctx.fillStyle = haloGrad;
	ctx.beginPath();
	ctx.arc(0, 0, auraR / scale, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	const facing = vx < -1 ? -1 : 1;
	ctx.scale(facing * scale, scale);
	if (flying) {
		const tilt = Math.max(-.45, Math.min(.45, Math.atan2(vy, Math.abs(vx) || 1)));
		ctx.rotate(tilt);
	} else ctx.translate(0, -2 + Math.sin(time * 5 + phase) * 1.5);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 1.9;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	const flap = Math.sin(time * (flying ? 22 : 8) + phase);
	ctx.save();
	ctx.translate(-11, 2);
	ctx.rotate((flying ? -.15 : .08) + flap * .12);
	ctx.fillStyle = "#FFD166";
	ctx.beginPath();
	ctx.ellipse(-6, -3, 7, 3, -.45, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#2EC4B6";
	ctx.beginPath();
	ctx.ellipse(-7, 1, 7.5, 3, -.1, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.restore();
	ctx.strokeStyle = "#FB8500";
	ctx.lineWidth = 2.4;
	if (flying) {
		ctx.beginPath();
		ctx.moveTo(-4, 7);
		ctx.lineTo(-10, 10);
		ctx.moveTo(-1, 8);
		ctx.lineTo(-7, 12);
		ctx.stroke();
	} else {
		ctx.beginPath();
		ctx.moveTo(-3, 8);
		ctx.lineTo(-3, 13);
		ctx.lineTo(0, 13);
		ctx.moveTo(3, 8);
		ctx.lineTo(3, 13);
		ctx.lineTo(6, 13);
		ctx.stroke();
	}
	ctx.strokeStyle = INK;
	ctx.lineWidth = 1.9;
	ctx.fillStyle = "#2EC4B6";
	ctx.beginPath();
	ctx.ellipse(-1, 1, 12.5, 9.5, -.08, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FFF3C4";
	ctx.beginPath();
	ctx.ellipse(2, 4.5, 8.2, 5.2, -.1, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#2EC4B6";
	ctx.beginPath();
	ctx.arc(8, -5, 7.5, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#72EFE0";
	ctx.beginPath();
	ctx.ellipse(6.5, -8.5, 4.2, 2.1, -.3, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#FFD166";
	ctx.beginPath();
	ctx.moveTo(5, -11.5);
	ctx.quadraticCurveTo(3, -18, 7, -16);
	ctx.quadraticCurveTo(8, -19, 10.5, -14.5);
	ctx.quadraticCurveTo(13, -17, 11.5, -11);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FFC300";
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.moveTo(13.5, -8);
	ctx.lineTo(23.5, -4);
	ctx.lineTo(13.5, -.5);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.lineWidth = 1.05;
	ctx.beginPath();
	ctx.moveTo(14.2, -4.2);
	ctx.lineTo(21.2, -4);
	ctx.stroke();
	ctx.lineWidth = 1.3;
	ctx.fillStyle = "#FFFFFF";
	ctx.beginPath();
	ctx.arc(10.5, -6.2, 2.9, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = INK;
	ctx.beginPath();
	ctx.arc(11.3, -6.2, 1.55, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#FFFFFF";
	ctx.beginPath();
	ctx.arc(11.9, -6.9, .75, 0, Math.PI * 2);
	ctx.fill();
	ctx.lineWidth = 1.9;
	ctx.fillStyle = "rgba(255, 130, 155, 0.72)";
	ctx.beginPath();
	ctx.ellipse(8, -2.5, 2.3, 1.4, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.save();
	ctx.translate(-2, -1);
	const wingAngle = flying ? -.35 + flap * .72 : -.2 + flap * .18;
	ctx.rotate(wingAngle);
	ctx.fillStyle = "#5CE6D6";
	ctx.beginPath();
	ctx.moveTo(4, -2);
	ctx.quadraticCurveTo(-5, -10, -11, -3);
	ctx.quadraticCurveTo(-13, 3, -6, 5);
	ctx.quadraticCurveTo(0, 6, 4, 2);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#FFD166";
	ctx.beginPath();
	ctx.ellipse(-6, -1.5, 4.5, 1.8, -.25, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	ctx.restore();
}
function drawProjectile(ctx, proj, time) {
	ctx.save();
	ctx.translate(proj.x, proj.y);
	if (proj.kind !== "bird") ctx.rotate(proj.spin);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.4;
	if (proj.kind === "pineapple") {
		ctx.fillStyle = "#4E9C45";
		ctx.beginPath();
		ctx.moveTo(0, -8);
		ctx.lineTo(-7, -21);
		ctx.lineTo(-1, -13);
		ctx.lineTo(0, -23);
		ctx.lineTo(3, -13);
		ctx.lineTo(8, -20);
		ctx.lineTo(5, -8);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7C93A";
		ctx.beginPath();
		ctx.ellipse(0, 2, 11, 13, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#B87B0E";
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(-6, -4);
		ctx.lineTo(6, 8);
		ctx.moveTo(6, -4);
		ctx.lineTo(-6, 8);
		ctx.stroke();
	} else if (proj.kind === "turnip") drawTurnipShape(ctx, 0, 0, 11);
	else if (proj.kind === "coconut") {
		ctx.fillStyle = "#855336";
		ctx.beginPath();
		ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#2C1A12";
		ctx.beginPath();
		ctx.arc(-4, -2, 2.2, 0, Math.PI * 2);
		ctx.arc(3, -3, 2.2, 0, Math.PI * 2);
		ctx.arc(0, 3, 2.2, 0, Math.PI * 2);
		ctx.fill();
	} else if (proj.kind === "seed") {
		ctx.fillStyle = "#4E7D34";
		ctx.beginPath();
		ctx.ellipse(0, 0, proj.radius + 2, proj.radius - 1, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (proj.kind === "bandage") {
		ctx.fillStyle = "#E8DCC2";
		roundRectPath(ctx, -proj.radius - 4, -proj.radius, proj.radius * 2 + 8, proj.radius * 2, 6);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#A99A7B";
		ctx.beginPath();
		ctx.moveTo(-proj.radius - 1, -3);
		ctx.lineTo(proj.radius + 1, 3);
		ctx.moveTo(-proj.radius, 4);
		ctx.lineTo(proj.radius, -4);
		ctx.stroke();
	} else if (proj.kind === "lightning") {
		ctx.strokeStyle = "#FFF1A8";
		ctx.lineWidth = 5;
		ctx.beginPath();
		ctx.moveTo(-2, -proj.radius - 4);
		ctx.lineTo(3, -3);
		ctx.lineTo(-2, -1);
		ctx.lineTo(4, proj.radius + 5);
		ctx.stroke();
		ctx.strokeStyle = "#8BD7F0";
		ctx.lineWidth = 2;
		ctx.stroke();
	} else if (proj.kind === "bird") drawZyzio(ctx, time, {
		flying: true,
		phase: proj.id * .7,
		scale: 1.42,
		vx: proj.vx,
		vy: proj.vy
	});
	else if (drawNewProjectile(ctx, proj)) {} else {
		ctx.fillStyle = "#FF6B26";
		ctx.beginPath();
		ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	}
	ctx.restore();
}
function drawEnemy(ctx, enemy, time) {
	ctx.save();
	const cx = enemy.x + enemy.w / 2;
	const cy = enemy.y + enemy.h;
	ctx.translate(cx, cy);
	if (enemy.state === "ko") {
		ctx.rotate(Math.sin(enemy.timer * 14) * .5 + 3.14);
		ctx.globalAlpha = Math.max(.2, 1 - enemy.timer * 1.4);
	} else if (enemy.state === "windup") {
		const shake = Math.sin(time * 40) * 2.5;
		ctx.translate(shake, 0);
		ctx.scale(1.12, .88);
	}
	ctx.scale(enemy.facing, 1);
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.8;
	ctx.lineJoin = "round";
	const flash = enemy.hitFlash > 0;
	const hop = Math.abs(Math.sin(enemy.walkDist * .08)) * 4;
	if (drawNewEnemy(ctx, enemy, time, flash)) {
		ctx.restore();
		return;
	}
	if (enemy.kind === "burbaczek") {
		const step = Math.sin(enemy.walkDist * .14) * 5;
		const armBob = Math.sin(enemy.walkDist * .12) * 2;
		ctx.fillStyle = "#252029";
		ctx.beginPath();
		ctx.ellipse(-6 + step, -4, 7.5, 4.5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(7 - step, -4, 7.5, 4.5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#3E3347";
		ctx.beginPath();
		ctx.moveTo(-14, -22 - hop);
		ctx.lineTo(14, -22 - hop);
		ctx.lineTo(15, -7 - hop);
		ctx.lineTo(8, -11 - hop);
		ctx.lineTo(1, -6 - hop);
		ctx.lineTo(-6, -11 - hop);
		ctx.lineTo(-15, -7 - hop);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#7FA37A";
		roundRectPath(ctx, 8, -21 - hop + armBob, 14, 6.5, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#7FA37A";
		roundRectPath(ctx, -14, -40 - hop, 28, 22, 5);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#222624";
		ctx.beginPath();
		ctx.moveTo(-14, -33 - hop);
		ctx.lineTo(-14, -41 - hop);
		ctx.lineTo(14, -41 - hop);
		ctx.lineTo(14, -33 - hop);
		ctx.lineTo(8, -36 - hop);
		ctx.lineTo(2, -32 - hop);
		ctx.lineTo(-5, -36 - hop);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#C9D6DF";
		roundRectPath(ctx, -19, -27 - hop, 6, 5, 1.5);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.moveTo(-7, -33 - hop);
		ctx.lineTo(2, -31 - hop);
		ctx.moveTo(-4, -35 - hop);
		ctx.lineTo(-5, -29 - hop);
		ctx.moveTo(-1, -34 - hop);
		ctx.lineTo(-2, -29 - hop);
		ctx.stroke();
		ctx.fillStyle = "#FFE76B";
		ctx.beginPath();
		ctx.arc(6, -27 - hop, 3.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#1B0E14";
		ctx.beginPath();
		ctx.arc(7, -27 - hop, 1.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(0, -21 - hop);
		ctx.lineTo(11, -21 - hop);
		ctx.stroke();
	} else if (enemy.kind === "hopper") {
		const bob = hop * .8;
		ctx.fillStyle = flash ? "#FFF" : "#D8CEBA";
		roundRectPath(ctx, -10, -14 - bob, 20, 11, 3);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-4, -14 - bob);
		ctx.lineTo(-4, -3 - bob);
		ctx.moveTo(2, -14 - bob);
		ctx.lineTo(2, -3 - bob);
		ctx.moveTo(7, -14 - bob);
		ctx.lineTo(7, -3 - bob);
		ctx.stroke();
		ctx.lineWidth = 2.8;
		ctx.fillStyle = flash ? "#FFF" : "#F4ECDC";
		ctx.beginPath();
		ctx.ellipse(0, -23 - bob, 17, 14, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#6E6254";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.moveTo(-6, -35 - bob);
		ctx.lineTo(-3, -30 - bob);
		ctx.lineTo(-7, -27 - bob);
		ctx.stroke();
		ctx.fillStyle = "#1B0E14";
		ctx.beginPath();
		ctx.ellipse(-2, -23 - bob, 4.4, 5.2, -.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.ellipse(9, -23 - bob, 4.4, 5.2, .1, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FF3B30";
		ctx.beginPath();
		ctx.arc(-1, -23 - bob, 2, 0, Math.PI * 2);
		ctx.arc(10, -23 - bob, 2, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#1B0E14";
		ctx.beginPath();
		ctx.moveTo(4, -19 - bob);
		ctx.lineTo(1.5, -14.5 - bob);
		ctx.lineTo(6.5, -14.5 - bob);
		ctx.closePath();
		ctx.fill();
	} else if (enemy.kind === "spitter") {
		const sway = Math.sin(time * 5) * 1.5;
		ctx.fillStyle = flash ? "#FFF" : "#D4C7AD";
		ctx.beginPath();
		ctx.moveTo(-14, -28);
		ctx.lineTo(-24, -24 + sway * 2);
		ctx.lineTo(-21, -18 + sway * 2);
		ctx.lineTo(-14, -22);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#E3D8C0";
		roundRectPath(ctx, -16, -39, 32, 37, 10);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#8F8066";
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(-15, -12);
		ctx.lineTo(15, -16);
		ctx.moveTo(-15, -20);
		ctx.lineTo(15, -24);
		ctx.moveTo(-15, -34);
		ctx.lineTo(15, -36);
		ctx.stroke();
		ctx.fillStyle = "#1B0E14";
		roundRectPath(ctx, -4, -32, 19, 8, 3);
		ctx.fill();
		ctx.fillStyle = enemy.state === "windup" ? "#FF3B30" : "#9CE077";
		ctx.beginPath();
		ctx.arc(3, -28, 2.7, 0, Math.PI * 2);
		ctx.arc(11, -28, 2.7, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.fillStyle = enemy.state === "windup" ? "#FFD15C" : "#3C2F3D";
		roundRectPath(ctx, 11, -22, 11, 9, 4);
		ctx.fill();
		ctx.stroke();
	} else if (enemy.kind === "swooper") {
		const flap = Math.sin(time * 14) * 9;
		ctx.fillStyle = flash ? "#FFF" : "#372647";
		ctx.beginPath();
		ctx.moveTo(-2, -20);
		ctx.lineTo(-26, -32 - flap);
		ctx.lineTo(-20, -18 - flap * .4);
		ctx.lineTo(-14, -22 - flap * .3);
		ctx.lineTo(-8, -14);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#563D6E";
		ctx.beginPath();
		ctx.moveTo(-8, -28);
		ctx.lineTo(-11, -40);
		ctx.lineTo(-1, -30);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(2, -28);
		ctx.lineTo(8, -40);
		ctx.lineTo(11, -28);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#563D6E";
		ctx.beginPath();
		ctx.ellipse(0, -19, 14, 12, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#2E1E3B";
		ctx.beginPath();
		ctx.moveTo(-2, -17);
		ctx.lineTo(-20, -8 + flap * .7);
		ctx.lineTo(-12, -14 + flap * .35);
		ctx.lineTo(-5, -9);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF3B30";
		ctx.beginPath();
		ctx.arc(3, -21, 2.8, 0, Math.PI * 2);
		ctx.arc(10, -21, 2.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFDF5";
		ctx.beginPath();
		ctx.moveTo(2, -14);
		ctx.lineTo(4.5, -8.5);
		ctx.lineTo(6.5, -14);
		ctx.moveTo(7.5, -14);
		ctx.lineTo(10, -8.5);
		ctx.lineTo(11.5, -14);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (enemy.kind === "lavaFrog") {
		const flicker = Math.sin(time * 16) * .15 + .85;
		ctx.fillStyle = "#3B542E";
		ctx.beginPath();
		ctx.moveTo(-3, -31);
		ctx.lineTo(-2, -41);
		ctx.lineTo(5, -39);
		ctx.lineTo(3, -31);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#E05B1E";
		ctx.beginPath();
		ctx.ellipse(-7, -17, 13, 15, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(7, -17, 13, 15, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#F27427";
		ctx.beginPath();
		ctx.ellipse(0, -17, 12, 16, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = `rgba(255, 224, 92, ${flicker})`;
		ctx.beginPath();
		ctx.moveTo(-9, -20);
		ctx.lineTo(-4, -27);
		ctx.lineTo(0, -20);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(2, -20);
		ctx.lineTo(7, -27);
		ctx.lineTo(12, -20);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-10, -12);
		ctx.lineTo(-6, -8);
		ctx.lineTo(-2, -11);
		ctx.lineTo(2, -8);
		ctx.lineTo(6, -11);
		ctx.lineTo(10, -8);
		ctx.lineTo(12, -13);
		ctx.lineTo(6, -14);
		ctx.lineTo(0, -13);
		ctx.lineTo(-6, -14);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (enemy.kind === "ghost") {
		const float = Math.sin(time * 4.5 + enemy.id) * 4;
		const wave = Math.sin(time * 7 + enemy.id) * 3;
		ctx.save();
		ctx.globalAlpha = .26;
		ctx.fillStyle = "#7CE8FF";
		ctx.beginPath();
		ctx.arc(0, -19 + float, 23, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
		ctx.fillStyle = flash ? "#FFF" : "#DDF2FF";
		ctx.beginPath();
		ctx.ellipse(15, -18 + float, 7, 4.5, -.35, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#EFF8FF";
		ctx.beginPath();
		ctx.arc(0, -23 + float, 15, Math.PI, 0, false);
		ctx.lineTo(15, -4 + float + wave * .4);
		ctx.lineTo(8, -10 + float - wave * .5);
		ctx.lineTo(1, -3 + float + wave * .6);
		ctx.lineTo(-7, -10 + float - wave * .4);
		ctx.lineTo(-15, -4 + float + wave * .5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#B8DAF2";
		ctx.globalAlpha = .55;
		ctx.beginPath();
		ctx.ellipse(0, -11 + float, 11, 4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalAlpha = 1;
		ctx.fillStyle = "#191D32";
		ctx.beginPath();
		ctx.ellipse(1, -24 + float, 3.6, 4.8, 0, 0, Math.PI * 2);
		ctx.ellipse(10, -24 + float, 3.2, 4.4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#7CE8FF";
		ctx.beginPath();
		ctx.arc(2.2, -24 + float, 1.3, 0, Math.PI * 2);
		ctx.arc(10.8, -24 + float, 1.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#191D32";
		ctx.beginPath();
		ctx.ellipse(5.5, -15 + float, 3.8, 4.5, 0, 0, Math.PI * 2);
		ctx.fill();
	} else if (enemy.kind === "crow") {
		const flap = Math.sin(time * 16 + enemy.id) * 11;
		ctx.save();
		ctx.globalAlpha = .2;
		ctx.fillStyle = "#9EB4F0";
		ctx.beginPath();
		ctx.ellipse(0, -19, 26, 20, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
		ctx.fillStyle = flash ? "#FFF" : "#2C2545";
		ctx.beginPath();
		ctx.moveTo(-12, -16);
		ctx.lineTo(-27, -20);
		ctx.lineTo(-21, -14);
		ctx.lineTo(-26, -8);
		ctx.lineTo(-10, -10);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#453B6B";
		ctx.beginPath();
		ctx.moveTo(-2, -22);
		ctx.lineTo(-18, -40 - flap * .6);
		ctx.lineTo(-8, -32 - flap * .35);
		ctx.lineTo(2, -37 - flap * .5);
		ctx.lineTo(6, -21);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#31294E";
		ctx.beginPath();
		ctx.ellipse(0, -17, 15, 11, -.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#413766";
		ctx.beginPath();
		ctx.arc(9, -25, 9.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#2C2545";
		ctx.beginPath();
		ctx.moveTo(4, -33);
		ctx.lineTo(0, -40);
		ctx.lineTo(7, -34);
		ctx.lineTo(9, -41);
		ctx.lineTo(12, -33);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#241E3B";
		ctx.beginPath();
		ctx.moveTo(1, -18);
		ctx.lineTo(-16, -6 + flap * .75);
		ctx.lineTo(-8, -11 + flap * .4);
		ctx.lineTo(-2, -5 + flap * .5);
		ctx.lineTo(4, -12);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFBE3B";
		ctx.beginPath();
		ctx.moveTo(16, -27);
		ctx.lineTo(28, -23);
		ctx.lineTo(24, -18);
		ctx.lineTo(16, -20);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF3B30";
		ctx.beginPath();
		ctx.arc(12.5, -26, 3, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(9.5, -30);
		ctx.lineTo(16, -27.5);
		ctx.stroke();
	} else if (enemy.kind === "werewolf") {
		const snarl = enemy.state === "windup" ? 2 : 0;
		ctx.fillStyle = flash ? "#FFF" : "#66506B";
		ctx.beginPath();
		ctx.ellipse(-1, -17, 15, 15, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-12, -28);
		ctx.lineTo(-16, -43);
		ctx.lineTo(-5, -34);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(4, -31);
		ctx.lineTo(12, -44);
		ctx.lineTo(14, -29);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#D9C6B0";
		ctx.beginPath();
		ctx.ellipse(7, -18, 11, 8, .1, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF4D45";
		ctx.beginPath();
		ctx.arc(1, -28, 2.4, 0, Math.PI * 2);
		ctx.arc(11, -27, 2.4, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#382331";
		ctx.beginPath();
		ctx.ellipse(15, -20, 2.5, 2, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFF7E9";
		ctx.beginPath();
		ctx.moveTo(4, -14);
		ctx.lineTo(6, -8 + snarl);
		ctx.lineTo(8, -14);
		ctx.moveTo(11, -14);
		ctx.lineTo(13, -8 + snarl);
		ctx.lineTo(15, -14);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#443344";
		ctx.fillRect(-10, -5, 8, 5);
		ctx.fillRect(4, -5, 8, 5);
	} else if (enemy.kind === "hauntedDoll") {
		const sway = Math.sin(time * 5 + enemy.id) * 2;
		ctx.fillStyle = flash ? "#FFF" : "#67455A";
		ctx.beginPath();
		ctx.moveTo(-17, -4);
		ctx.lineTo(-11, -28);
		ctx.lineTo(10, -28);
		ctx.lineTo(17, -4);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#EBD8BE";
		ctx.beginPath();
		ctx.arc(0, -31 + sway, 12, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#B44B56";
		ctx.beginPath();
		ctx.moveTo(-9, -38 + sway);
		ctx.quadraticCurveTo(0, -49 + sway, 10, -38 + sway);
		ctx.lineTo(7, -35 + sway);
		ctx.lineTo(-7, -35 + sway);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#3A2635";
		ctx.beginPath();
		ctx.arc(-4, -31 + sway, 2.2, 0, Math.PI * 2);
		ctx.arc(4, -31 + sway, 2.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#9F4851";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-4, -22 + sway);
		ctx.lineTo(4, -22 + sway);
		ctx.stroke();
		ctx.fillStyle = "#D8C6AE";
		ctx.beginPath();
		ctx.arc(-14, -13, 3, 0, Math.PI * 2);
		ctx.arc(14, -13, 3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (enemy.kind === "facelessShadow") {
		const drift = Math.sin(time * 4 + enemy.id) * 3;
		ctx.save();
		ctx.globalAlpha = .82;
		ctx.fillStyle = flash ? "#FFF" : "#28223F";
		ctx.beginPath();
		ctx.moveTo(-15, -6 + drift);
		ctx.quadraticCurveTo(-23, -29 + drift, -9, -39 + drift);
		ctx.quadraticCurveTo(0, -48 + drift, 10, -39 + drift);
		ctx.quadraticCurveTo(23, -27 + drift, 16, -6 + drift);
		ctx.lineTo(8, -12 + drift);
		ctx.lineTo(1, -4 + drift);
		ctx.lineTo(-6, -12 + drift);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#8B84B2";
		ctx.globalAlpha = .75;
		ctx.beginPath();
		ctx.ellipse(0, -29 + drift, 8, 3, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalAlpha = 1;
	} else if (enemy.kind === "boss") drawBossSprite(ctx, enemy, time, flash);
	ctx.restore();
}
function drawBossSprite(ctx, enemy, time, flash) {
	const id = enemy.bossId ?? "vampire";
	const windup = enemy.state === "windup";
	const bob = Math.sin(time * 3.8) * 3;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	ctx.save();
	ctx.fillStyle = "rgba(20, 16, 30, 0.28)";
	ctx.beginPath();
	ctx.ellipse(0, -1, 34 - bob * .4, 7, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	const makeGrad = (x0, y0, x1, y1, stops) => {
		const q = (v) => Math.round(v / 2) * 2;
		const rx0 = q(x0);
		const ry0 = q(y0);
		const rx1 = q(x1);
		const ry1 = q(y1);
		let stopKey = "";
		for (let i = 0; i < stops.length; i++) stopKey += stops[i][1];
		return getCachedLinearGrad(ctx, `boss|${id}|${rx0},${ry0},${rx1},${ry1}|${stopKey}`, rx0, ry0, rx1, ry1, stops);
	};
	if (id === "patchwork") {
		const stomp = Math.sin(time * 5) * 2.5;
		const armSwing = Math.sin(time * 5) * .16;
		ctx.fillStyle = flash ? "#FFF" : "#3C363B";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		roundRectPath(ctx, -26, -15, 22, 14, 5);
		ctx.fill();
		ctx.stroke();
		roundRectPath(ctx, 4, -15, 22, 14, 5);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#6C646B";
		ctx.fillRect(-23, -12, 16, 4);
		ctx.fillRect(7, -12, 16, 4);
		ctx.save();
		ctx.translate(-29, -46 + stomp);
		ctx.rotate(armSwing + (windup ? -.6 : .2));
		ctx.fillStyle = flash ? "#FFF" : "#5E7C6B";
		roundRectPath(ctx, -12, 0, 16, 30, 7);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#D9CBB0";
		ctx.beginPath();
		ctx.arc(-4, 30, 10, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.save();
		ctx.translate(29, -46 + stomp);
		ctx.rotate(-armSwing + (windup ? -.9 : -.25));
		ctx.fillStyle = flash ? "#FFF" : "#9B6F4B";
		roundRectPath(ctx, -4, 0, 16, 30, 7);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#C9B499";
		ctx.beginPath();
		ctx.arc(4, 30, 10, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = flash ? "#FFF" : makeGrad(-28, -58 + stomp, 28, -12 + stomp, [
			[0, "#4E6560"],
			[.5, "#60766E"],
			[1, "#3E4F4C"]
		]);
		roundRectPath(ctx, -28, -56 + stomp, 56, 44, 14);
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.fillStyle = "#A86452";
			roundRectPath(ctx, -22, -48 + stomp, 17, 17, 4);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#C99B4E";
			roundRectPath(ctx, 5, -36 + stomp, 17, 18, 4);
			ctx.fill();
			ctx.stroke();
			ctx.strokeStyle = "#E8DEC8";
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(-4, -50 + stomp);
			ctx.lineTo(2, -44 + stomp);
			ctx.moveTo(2, -50 + stomp);
			ctx.lineTo(-4, -44 + stomp);
			ctx.moveTo(-1, -30 + stomp);
			ctx.lineTo(5, -24 + stomp);
			ctx.moveTo(5, -30 + stomp);
			ctx.lineTo(-1, -24 + stomp);
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 3;
		}
		ctx.fillStyle = "#A6B1BA";
		ctx.fillRect(-35, -67 + stomp, 12, 8);
		ctx.strokeRect(-35, -67 + stomp, 12, 8);
		ctx.fillRect(23, -67 + stomp, 12, 8);
		ctx.strokeRect(23, -67 + stomp, 12, 8);
		ctx.beginPath();
		ctx.arc(-36, -63 + stomp, 5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(36, -63 + stomp, 5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -90 + stomp, 0, -52 + stomp, [
			[0, "#D8E0C0"],
			[.55, "#B7C79E"],
			[1, "#8CA076"]
		]);
		roundRectPath(ctx, -24, -89 + stomp, 48, 36, 10);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#2B242B";
		ctx.beginPath();
		ctx.moveTo(-25, -77 + stomp);
		ctx.lineTo(-22, -91 + stomp);
		ctx.lineTo(22, -91 + stomp);
		ctx.lineTo(25, -77 + stomp);
		ctx.lineTo(14, -82 + stomp);
		ctx.lineTo(3, -76 + stomp);
		ctx.lineTo(-8, -82 + stomp);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#3B2828";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(-12, -73 + stomp);
		ctx.lineTo(11, -76 + stomp);
		for (let sx = -9; sx <= 9; sx += 6) {
			ctx.moveTo(sx, -77 + stomp);
			ctx.lineTo(sx, -72 + stomp);
		}
		ctx.stroke();
		ctx.fillStyle = "#FFAE2B";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.arc(-9, -68 + stomp, 5.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = INK;
		ctx.beginPath();
		ctx.arc(-8, -68 + stomp, 2.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#4B3A40";
		ctx.beginPath();
		ctx.arc(10, -68 + stomp, 6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#F7E7C6";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(7, -71 + stomp);
		ctx.lineTo(13, -65 + stomp);
		ctx.moveTo(13, -71 + stomp);
		ctx.lineTo(7, -65 + stomp);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.moveTo(-10, -58 + stomp);
		ctx.lineTo(12, -60 + stomp);
		ctx.stroke();
		for (let mx = -6; mx <= 8; mx += 5) {
			ctx.beginPath();
			ctx.moveTo(mx, -62 + stomp);
			ctx.lineTo(mx, -56 + stomp);
			ctx.stroke();
		}
		if (windup) {
			ctx.fillStyle = "rgba(255, 190, 60, 0.45)";
			ctx.beginPath();
			ctx.arc(-36, -63 + stomp, 13 + Math.sin(time * 32) * 3, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(36, -63 + stomp, 13 + Math.sin(time * 32) * 3, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (id === "pharaoh") {
		const fl = Math.sin(time * 3.1) * 4.5;
		const bandWave = Math.sin(time * 5.2) * 6;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.5;
		ctx.fillStyle = flash ? "#FFF" : "#E3D4B0";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 16, -24 + fl);
			ctx.quadraticCurveTo(side * (34 + bandWave * .5), -14 + fl, side * (38 - bandWave * .4), -2 + fl * .4);
			ctx.lineTo(side * (28 - bandWave * .4), 0 + fl * .3);
			ctx.quadraticCurveTo(side * 24, -14 + fl, side * 12, -18 + fl);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -64 + fl, 0, -6 + fl, [
			[0, "#EFE2C1"],
			[.5, "#D9C396"],
			[1, "#B39B6F"]
		]);
		ctx.beginPath();
		ctx.moveTo(-25, -56 + fl);
		ctx.lineTo(25, -56 + fl);
		ctx.lineTo(19, -12 + fl);
		ctx.lineTo(0, -3 + fl);
		ctx.lineTo(-19, -12 + fl);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.strokeStyle = "#9E855B";
			ctx.lineWidth = 2.2;
			for (const yy of [
				-42,
				-33,
				-24,
				-16
			]) {
				ctx.beginPath();
				ctx.moveTo(-22 + Math.abs(yy + 40) * .15, yy + fl);
				ctx.lineTo(22 - Math.abs(yy + 40) * .15, yy - 4 + fl);
				ctx.stroke();
			}
			ctx.strokeStyle = INK;
			ctx.lineWidth = 3;
		}
		ctx.fillStyle = flash ? "#FFF" : "#F4BE3B";
		ctx.beginPath();
		ctx.moveTo(-27, -55 + fl);
		ctx.quadraticCurveTo(0, -34 + fl, 27, -55 + fl);
		ctx.lineTo(22, -62 + fl);
		ctx.lineTo(-22, -62 + fl);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.strokeStyle = "#1D5E96";
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(-20, -52 + fl);
			ctx.quadraticCurveTo(0, -39 + fl, 20, -52 + fl);
			ctx.stroke();
			ctx.strokeStyle = "#38D2C8";
			ctx.lineWidth = 2.5;
			ctx.beginPath();
			ctx.moveTo(-14, -55 + fl);
			ctx.quadraticCurveTo(0, -45 + fl, 14, -55 + fl);
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 3;
		}
		ctx.fillStyle = flash ? "#FFF" : "#1E4C8A";
		ctx.beginPath();
		ctx.moveTo(-36, -54 + fl);
		ctx.lineTo(-30, -82 + fl);
		ctx.lineTo(-14, -92 + fl);
		ctx.lineTo(14, -92 + fl);
		ctx.lineTo(30, -82 + fl);
		ctx.lineTo(36, -54 + fl);
		ctx.lineTo(20, -52 + fl);
		ctx.lineTo(18, -68 + fl);
		ctx.lineTo(-18, -68 + fl);
		ctx.lineTo(-20, -52 + fl);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.strokeStyle = "#F7C948";
			ctx.lineWidth = 3.5;
			for (const sx of [
				-28,
				-22,
				22,
				28
			]) {
				ctx.beginPath();
				ctx.moveTo(sx * .72, -88 + fl);
				ctx.lineTo(sx, -56 + fl);
				ctx.stroke();
			}
			ctx.beginPath();
			ctx.moveTo(-20, -84 + fl);
			ctx.lineTo(20, -84 + fl);
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 3;
		}
		ctx.fillStyle = "#FFD34D";
		ctx.beginPath();
		ctx.ellipse(0, -96 + fl, 6, 8, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#E84248";
		ctx.beginPath();
		ctx.arc(0, -96 + fl, 2.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = flash ? "#FFF" : "#212B3D";
		roundRectPath(ctx, -17, -79 + fl, 34, 24, 9);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFF39C" : "#4CF2EA";
		ctx.beginPath();
		ctx.moveTo(-13, -68 + fl);
		ctx.lineTo(-4, -71 + fl);
		ctx.lineTo(-3, -65 + fl);
		ctx.closePath();
		ctx.moveTo(13, -68 + fl);
		ctx.lineTo(4, -71 + fl);
		ctx.lineTo(3, -65 + fl);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#F4BE3B";
		roundRectPath(ctx, -5, -56 + fl, 10, 15, 3);
		ctx.fill();
		ctx.stroke();
		ctx.save();
		ctx.translate(34, -44 + fl);
		ctx.rotate(windup ? -.35 : .12 + Math.sin(time * 3) * .08);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 6;
		ctx.beginPath();
		ctx.moveTo(0, -14);
		ctx.lineTo(0, 26);
		ctx.stroke();
		ctx.strokeStyle = "#FFD24C";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(0, -14);
		ctx.lineTo(0, 26);
		ctx.stroke();
		ctx.fillStyle = windup ? "#4CF2EA" : "#FFD24C";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.ellipse(0, -21, 7, 9, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		if (windup) {
			ctx.strokeStyle = "#4CF2EA";
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.arc(0, -52 + fl, 40 + Math.sin(time * 28) * 4, 0, Math.PI * 2);
			ctx.stroke();
		}
	} else if (id === "pumpkin") {
		const flicker = Math.sin(time * 18) * 2.5;
		const sway = Math.sin(time * 3.4) * 3;
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -48, 0, -2, [
			[0, "#44264F"],
			[.6, "#2D1736"],
			[1, "#1B0E24"]
		]);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(-26, -40);
		ctx.lineTo(26, -40);
		ctx.lineTo(34, -6);
		ctx.lineTo(18, -14);
		ctx.lineTo(7, -3);
		ctx.lineTo(-4, -14);
		ctx.lineTo(-18, -3);
		ctx.lineTo(-34, -10);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#437A3A";
		ctx.beginPath();
		ctx.moveTo(-28, -40);
		ctx.lineTo(-18, -30);
		ctx.lineTo(-6, -38);
		ctx.lineTo(4, -29);
		ctx.lineTo(16, -38);
		ctx.lineTo(28, -30);
		ctx.lineTo(22, -46);
		ctx.lineTo(-22, -46);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		for (const side of [-1, 1]) {
			ctx.save();
			ctx.translate(side * 24, -36);
			ctx.rotate(side * (windup ? -.55 : .28 + Math.sin(time * 4 + side) * .14));
			ctx.fillStyle = flash ? "#FFF" : "#5E3D28";
			ctx.beginPath();
			ctx.moveTo(0, -4);
			ctx.lineTo(side * 18, -14);
			ctx.lineTo(side * 26, -24);
			ctx.lineTo(side * 21, -10);
			ctx.lineTo(side * 28, -6);
			ctx.lineTo(side * 17, 2);
			ctx.lineTo(0, 6);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			if (windup) {
				ctx.fillStyle = "rgba(255, 130, 30, 0.55)";
				ctx.beginPath();
				ctx.arc(side * 25, -15, 11 + flicker, 0, Math.PI * 2);
				ctx.fill();
				ctx.fillStyle = "#FFE97A";
				ctx.beginPath();
				ctx.arc(side * 25, -15, 5.5, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.restore();
		}
		ctx.fillStyle = flash ? "#FFF" : "#3C6932";
		ctx.beginPath();
		ctx.moveTo(-8, -82 + sway * .4);
		ctx.quadraticCurveTo(-4, -104, 14, -99);
		ctx.lineTo(9, -86);
		ctx.quadraticCurveTo(4, -84, 8, -78 + sway * .4);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		const headY = -62 + sway * .5;
		const pGrad = makeGrad(0, headY - 26, 0, headY + 26, [
			[0, "#FF9E36"],
			[.45, "#F06A1E"],
			[1, "#B33B10"]
		]);
		ctx.fillStyle = flash ? "#FFF" : pGrad;
		ctx.beginPath();
		ctx.ellipse(-18, headY, 17, 23, -.08, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(18, headY, 17, 23, .08, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(-9, headY, 16, 25, -.04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(9, headY, 16, 25, .04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(0, headY, 14, 26, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFFFFF" : "#FFE46B";
		ctx.beginPath();
		ctx.moveTo(-19, headY - 3);
		ctx.lineTo(-9, headY - 16 + flicker * .5);
		ctx.lineTo(-4, headY - 2);
		ctx.closePath();
		ctx.moveTo(4, headY - 2);
		ctx.lineTo(10, headY - 16 - flicker * .5);
		ctx.lineTo(19, headY - 3);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-3, headY + 3);
		ctx.lineTo(0, headY - 4);
		ctx.lineTo(3, headY + 3);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#FFE46B";
		ctx.beginPath();
		ctx.moveTo(-19, headY + 7);
		ctx.lineTo(-11, headY + 13);
		ctx.lineTo(-6, headY + 7);
		ctx.lineTo(0, headY + 13);
		ctx.lineTo(6, headY + 7);
		ctx.lineTo(11, headY + 13);
		ctx.lineTo(19, headY + 7);
		ctx.lineTo(15, headY + 19);
		ctx.lineTo(-15, headY + 19);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (id === "gargoyle") {
		const flap = Math.sin(time * 8.5) * 9;
		const hover = Math.sin(time * 4.2) * 3.5;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		for (const side of [-1, 1]) {
			ctx.fillStyle = flash ? "#FFF" : makeGrad(side * 10, -56 + hover, side * 52, -26 + hover, [
				[0, "#5A6D7E"],
				[.6, "#404E5C"],
				[1, "#2D3742"]
			]);
			ctx.beginPath();
			ctx.moveTo(side * 12, -52 + hover);
			ctx.lineTo(side * 46, -86 - flap + hover);
			ctx.lineTo(side * 54, -56 - flap * .6 + hover);
			ctx.quadraticCurveTo(side * 40, -52 - flap * .3 + hover, side * 42, -32 + hover);
			ctx.quadraticCurveTo(side * 28, -36 + hover, side * 26, -24 + hover);
			ctx.quadraticCurveTo(side * 18, -30 + hover, side * 12, -26 + hover);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = flash ? "#FFF" : "#536270";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 6, -12 + hover * .4);
			ctx.lineTo(side * 22, -12 + hover * .4);
			ctx.lineTo(side * 26, -2);
			ctx.lineTo(side * 14, -4);
			ctx.lineTo(side * 12, -1);
			ctx.lineTo(side * 5, -5);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -64 + hover, 0, -12 + hover, [
			[0, "#96A6B5"],
			[.5, "#728291"],
			[1, "#4C5A68"]
		]);
		ctx.beginPath();
		ctx.moveTo(-27, -56 + hover);
		ctx.lineTo(27, -56 + hover);
		ctx.lineTo(19, -14 + hover);
		ctx.lineTo(-19, -14 + hover);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.strokeStyle = windup ? "#FFF" : "#66E3FF";
			ctx.lineWidth = 2.6;
			ctx.beginPath();
			ctx.moveTo(-5, -48 + hover);
			ctx.lineTo(3, -38 + hover);
			ctx.lineTo(-4, -30 + hover);
			ctx.lineTo(4, -21 + hover);
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 3;
		}
		ctx.fillStyle = flash ? "#FFF" : "#8596A6";
		ctx.beginPath();
		ctx.ellipse(0, -64 + hover, 19, 17, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#4E5D6B";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 11, -76 + hover);
			ctx.quadraticCurveTo(side * 26, -95 + hover, side * 19, -99 + hover);
			ctx.quadraticCurveTo(side * 16, -86 + hover, side * 4, -78 + hover);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = "#9BF6FF";
		ctx.beginPath();
		ctx.moveTo(-13, -66 + hover);
		ctx.lineTo(-3, -64 + hover);
		ctx.lineTo(-6, -70 + hover);
		ctx.closePath();
		ctx.moveTo(13, -66 + hover);
		ctx.lineTo(3, -64 + hover);
		ctx.lineTo(6, -70 + hover);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#3B4854";
		roundRectPath(ctx, -10, -58 + hover, 20, 8, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#E8F7FF";
		ctx.beginPath();
		ctx.moveTo(-7, -58 + hover);
		ctx.lineTo(-5, -52 + hover);
		ctx.lineTo(-3, -58 + hover);
		ctx.moveTo(3, -58 + hover);
		ctx.lineTo(5, -52 + hover);
		ctx.lineTo(7, -58 + hover);
		ctx.fill();
		if (windup) {
			ctx.strokeStyle = "#9BF6FF";
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(-22, -96 + hover);
			ctx.lineTo(-10, -84 + hover);
			ctx.lineTo(0, -102 + hover);
			ctx.lineTo(10, -84 + hover);
			ctx.lineTo(22, -96 + hover);
			ctx.stroke();
		}
	} else if (id === "frostKing") {
		const breath = Math.sin(time * 3.2) * 3;
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -68 + breath, 0, -4, [
			[0, "#1B4B7A"],
			[.6, "#14385C"],
			[1, "#0E243B"]
		]);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(-30, -56 + breath);
		ctx.lineTo(30, -56 + breath);
		ctx.lineTo(36, -6);
		ctx.lineTo(-36, -6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : makeGrad(-20, -60 + breath, 20, -16 + breath, [
			[0, "#9CEEFF"],
			[.5, "#4DBCE8"],
			[1, "#2B83B8"]
		]);
		ctx.beginPath();
		ctx.moveTo(-24, -56 + breath);
		ctx.lineTo(24, -56 + breath);
		ctx.lineTo(17, -14 + breath);
		ctx.lineTo(0, -8 + breath);
		ctx.lineTo(-17, -14 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		for (const side of [-1, 1]) {
			ctx.fillStyle = flash ? "#FFF" : "#BFF6FF";
			ctx.beginPath();
			ctx.moveTo(side * 18, -56 + breath);
			ctx.lineTo(side * 38, -68 + breath);
			ctx.lineTo(side * 33, -48 + breath);
			ctx.lineTo(side * 22, -44 + breath);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = "#F2FCFF";
		roundRectPath(ctx, -26, -60 + breath, 52, 10, 5);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#D9F6FF";
		ctx.beginPath();
		ctx.ellipse(0, -70 + breath, 16, 15, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#FFFFFF";
		ctx.beginPath();
		ctx.moveTo(-14, -64 + breath);
		ctx.lineTo(-10, -40 + breath);
		ctx.lineTo(-4, -47 + breath);
		ctx.lineTo(0, -34 + breath);
		ctx.lineTo(4, -47 + breath);
		ctx.lineTo(10, -40 + breath);
		ctx.lineTo(14, -64 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFF" : "#00D9FF";
		ctx.beginPath();
		ctx.arc(-6, -71 + breath, 3.6, 0, Math.PI * 2);
		ctx.arc(6, -71 + breath, 3.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#FFFFFF";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(-12, -77 + breath);
		ctx.lineTo(-2, -74 + breath);
		ctx.moveTo(12, -77 + breath);
		ctx.lineTo(2, -74 + breath);
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : "#4EE8FF";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.moveTo(-17, -81 + breath);
		ctx.lineTo(-20, -98 + breath);
		ctx.lineTo(-9, -89 + breath);
		ctx.lineTo(0, -108 + breath);
		ctx.lineTo(9, -89 + breath);
		ctx.lineTo(20, -98 + breath);
		ctx.lineTo(17, -81 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#E8FFFF";
		ctx.beginPath();
		ctx.moveTo(0, -104 + breath);
		ctx.lineTo(4, -89 + breath);
		ctx.lineTo(-4, -89 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.save();
		ctx.translate(-34, -36 + breath);
		ctx.rotate(windup ? -.45 : -.1 + Math.sin(time * 3) * .05);
		ctx.strokeStyle = INK;
		ctx.lineWidth = 6.5;
		ctx.beginPath();
		ctx.moveTo(0, -28);
		ctx.lineTo(0, 30);
		ctx.stroke();
		ctx.strokeStyle = "#8FE8FF";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.moveTo(0, -28);
		ctx.lineTo(0, 30);
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFFFFF" : "#63F2FF";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.moveTo(0, -48);
		ctx.lineTo(9, -28);
		ctx.lineTo(0, -20);
		ctx.lineTo(-9, -28);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
	} else if (id === "kraken") {
		const pulse = Math.sin(time * 4.2) * 3;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		const tentacleAngles = [
			-34,
			-22,
			-10,
			10,
			22,
			34
		];
		for (let ti = 0; ti < tentacleAngles.length; ti++) {
			const tx = tentacleAngles[ti];
			const wave = Math.sin(time * 5.2 + ti * 1.1) * 7;
			const dir = tx < 0 ? -1 : 1;
			ctx.fillStyle = flash ? "#FFF" : ti % 2 === 0 ? "#1F6C7A" : "#324E78";
			ctx.beginPath();
			ctx.moveTo(tx - 7, -34 + pulse * .5);
			ctx.quadraticCurveTo(tx + dir * 16 + wave, -18, tx + dir * 12 + wave * .6, -2);
			ctx.quadraticCurveTo(tx + dir * 2 + wave * .4, 2, tx - dir * 2 + wave * .4, -7);
			ctx.quadraticCurveTo(tx + 4 + wave * .5, -18, tx + 7, -34 + pulse * .5);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			if (!flash) {
				ctx.fillStyle = "#B8F2E6";
				ctx.beginPath();
				ctx.arc(tx + dir * 6 + wave * .5, -13, 2.4, 0, Math.PI * 2);
				ctx.fill();
				ctx.beginPath();
				ctx.arc(tx + dir * 9 + wave * .5, -7, 2, 0, Math.PI * 2);
				ctx.fill();
			}
		}
		ctx.fillStyle = flash ? "#FFF" : "#2C8C8C";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 16, -68 + pulse);
			ctx.quadraticCurveTo(side * 44, -84 + pulse, side * 38, -50 + pulse);
			ctx.quadraticCurveTo(side * 28, -54 + pulse, side * 20, -48 + pulse);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -90 + pulse, 0, -28 + pulse, [
			[0, "#4E3C8C"],
			[.45, "#2A728A"],
			[1, "#1A4E5E"]
		]);
		ctx.beginPath();
		ctx.ellipse(0, -56 + pulse, 28, 30, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.fillStyle = "#6CF2D5";
			ctx.beginPath();
			ctx.arc(-14, -68 + pulse, 4, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(14, -71 + pulse, 3.2, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(-4, -77 + pulse, 2.8, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.fillStyle = "#FFE45E";
		ctx.beginPath();
		ctx.ellipse(-11, -46 + pulse, 7, 5.5, .25, 0, Math.PI * 2);
		ctx.ellipse(11, -46 + pulse, 7, 5.5, -.25, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = INK;
		ctx.beginPath();
		ctx.ellipse(-10, -46 + pulse, 2, 4.5, 0, 0, Math.PI * 2);
		ctx.ellipse(10, -46 + pulse, 2, 4.5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.save();
		ctx.translate(4, -84 + pulse);
		ctx.rotate(.16);
		ctx.fillStyle = "#F7C93A";
		ctx.beginPath();
		ctx.moveTo(-13, 2);
		ctx.lineTo(-15, -14);
		ctx.lineTo(-5, -6);
		ctx.lineTo(0, -18);
		ctx.lineTo(5, -6);
		ctx.lineTo(15, -14);
		ctx.lineTo(13, 2);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		if (windup) {
			ctx.fillStyle = "rgba(20, 12, 40, 0.65)";
			ctx.beginPath();
			ctx.arc(28, -32, 13 + Math.sin(time * 30) * 3, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#6CF2D5";
			ctx.beginPath();
			ctx.arc(28, -32, 5, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (id === "megaBot") {
		const chug = Math.sin(time * 9) * 1.8;
		const gearRot = time * 2.5;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		for (const side of [-1, 1]) {
			ctx.fillStyle = "#B87333";
			roundRectPath(ctx, side * 20 - 5, -94 + chug, 10, 24, 3);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(235, 242, 248, 0.72)";
			const puffY = (time * 30 + (side > 0 ? 15 : 0)) % 24;
			ctx.beginPath();
			ctx.arc(side * 20 + side * 4, -96 - puffY, 5 + puffY * .18, 0, Math.PI * 2);
			ctx.fill();
		}
		for (const side of [-1, 1]) {
			ctx.save();
			ctx.translate(side * 32, -52 + chug);
			ctx.rotate(gearRot * side);
			ctx.fillStyle = flash ? "#FFF" : "#D99E3A";
			for (let t = 0; t < 6; t++) {
				ctx.rotate(Math.PI / 3);
				ctx.fillRect(-4, -14, 8, 6);
				ctx.strokeRect(-4, -14, 8, 6);
			}
			ctx.beginPath();
			ctx.arc(0, 0, 10, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.restore();
		}
		ctx.fillStyle = flash ? "#FFF" : "#3E4752";
		roundRectPath(ctx, -30, -18, 60, 16, 8);
		ctx.fill();
		ctx.stroke();
		for (const wx of [
			-19,
			-6,
			6,
			19
		]) {
			ctx.fillStyle = "#8C99A8";
			ctx.beginPath();
			ctx.arc(wx, -10, 5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = flash ? "#FFF" : makeGrad(-28, -68 + chug, 28, -16 + chug, [
			[0, "#8A98A6"],
			[.5, "#647280"],
			[1, "#434E59"]
		]);
		roundRectPath(ctx, -28, -66 + chug, 56, 49, 10);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFFFFF" : "#39F28B";
		ctx.beginPath();
		ctx.arc(0, -34 + chug, 12, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#1B5E38";
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.arc(0, -34 + chug, 7, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.fillStyle = flash ? "#FFF" : "#C98A42";
		roundRectPath(ctx, -21, -84 + chug, 42, 22, 10);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#122126";
		roundRectPath(ctx, -17, -77 + chug, 34, 11, 5);
		ctx.fill();
		ctx.stroke();
		const scanX = Math.sin(time * 4.5) * 9;
		ctx.fillStyle = windup ? "#FF5252" : "#4DFF9A";
		ctx.beginPath();
		ctx.arc(scanX, -71.5 + chug, 4.2, 0, Math.PI * 2);
		ctx.fill();
		for (const side of [-1, 1]) {
			ctx.save();
			ctx.translate(side * 28, -42 + chug);
			ctx.fillStyle = flash ? "#FFF" : "#768494";
			ctx.fillRect(side > 0 ? 0 : -14, -4, 14, 8);
			ctx.strokeRect(side > 0 ? 0 : -14, -4, 14, 8);
			ctx.fillStyle = "#D99E3A";
			ctx.beginPath();
			ctx.arc(side * 16, 0, 7, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.restore();
		}
		if (windup) {
			ctx.fillStyle = "rgba(77, 255, 154, 0.42)";
			ctx.beginPath();
			ctx.arc(0, -34 + chug, 20 + Math.sin(time * 36) * 4, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (id === "crystalQueen") {
		const fl = Math.sin(time * 3) * 5;
		const rot = time * 1.4;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.save();
		ctx.translate(0, -52 + fl);
		ctx.rotate(rot);
		for (let i = 0; i < 6; i++) {
			ctx.rotate(Math.PI / 3);
			ctx.fillStyle = flash ? "#FFF" : i % 2 === 0 ? "#7EF7FF" : "#F28CFF";
			ctx.beginPath();
			ctx.moveTo(0, -18);
			ctx.lineTo(8, -32);
			ctx.lineTo(0, -48);
			ctx.lineTo(-8, -32);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.restore();
		ctx.fillStyle = flash ? "#FFF" : makeGrad(-24, -64 + fl, 24, -4 + fl, [
			[0, "#FF8AE2"],
			[.45, "#9F6BFF"],
			[1, "#4CE8FF"]
		]);
		ctx.beginPath();
		ctx.moveTo(-18, -56 + fl);
		ctx.lineTo(18, -56 + fl);
		ctx.lineTo(29, -12 + fl);
		ctx.lineTo(11, -22 + fl);
		ctx.lineTo(0, -2 + fl);
		ctx.lineTo(-11, -22 + fl);
		ctx.lineTo(-29, -12 + fl);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(0, -56 + fl);
			ctx.lineTo(0, -6 + fl);
			ctx.moveTo(-12, -46 + fl);
			ctx.lineTo(0, -28 + fl);
			ctx.lineTo(12, -46 + fl);
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.6;
		}
		ctx.fillStyle = flash ? "#FFF" : "#F5E6FF";
		ctx.beginPath();
		ctx.ellipse(0, -67 + fl, 15, 16, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFFFFF" : "#B829FF";
		ctx.beginPath();
		ctx.ellipse(-6, -68 + fl, 3.8, 5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.ellipse(6, -68 + fl, 3.8, 5, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.arc(-6, -70 + fl, 1.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(6, -70 + fl, 1.8, 0, Math.PI * 2);
		ctx.fill();
		const crownY = -88 + fl + Math.sin(time * 4.8) * 2.5;
		ctx.fillStyle = flash ? "#FFF" : "#9CF7FF";
		ctx.beginPath();
		ctx.moveTo(0, crownY - 18);
		ctx.lineTo(9, crownY);
		ctx.lineTo(0, crownY + 8);
		ctx.lineTo(-9, crownY);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF7CEB";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 16, crownY - 10);
			ctx.lineTo(side * 22, crownY + 2);
			ctx.lineTo(side * 14, crownY + 8);
			ctx.lineTo(side * 10, crownY);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		if (windup) {
			ctx.strokeStyle = "#FFFFFF";
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.arc(0, -52 + fl, 44 + Math.sin(time * 32) * 3, 0, Math.PI * 2);
			ctx.stroke();
		}
	} else if (id === "starLord") {
		const hover = Math.sin(time * 3.6) * 4;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -68 + hover, 0, -2, [
			[0, "#1B1A4A"],
			[.5, "#331C63"],
			[1, "#0F0D2E"]
		]);
		ctx.beginPath();
		ctx.moveTo(-28, -58 + hover);
		ctx.lineTo(28, -58 + hover);
		ctx.lineTo(42, -6 + hover * .3);
		ctx.lineTo(18, -16 + hover * .3);
		ctx.lineTo(0, -3 + hover * .3);
		ctx.lineTo(-18, -16 + hover * .3);
		ctx.lineTo(-42, -6 + hover * .3);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		if (!flash) {
			ctx.fillStyle = "#FFEFA8";
			ctx.beginPath();
			ctx.arc(-22, -24 + hover, 1.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(20, -34 + hover, 2.2, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(10, -18 + hover, 1.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.arc(-10, -40 + hover, 1.8, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.strokeStyle = "#FFD352";
		ctx.lineWidth = 4;
		ctx.beginPath();
		ctx.ellipse(-29, -54 + hover, 12, 6, -.45, 0, Math.PI * 2);
		ctx.stroke();
		ctx.beginPath();
		ctx.ellipse(29, -54 + hover, 12, 6, .45, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -64 + hover, 0, -12 + hover, [
			[0, "#363C6B"],
			[.5, "#1D203D"],
			[1, "#101226"]
		]);
		ctx.beginPath();
		ctx.moveTo(-24, -56 + hover);
		ctx.lineTo(24, -56 + hover);
		ctx.lineTo(15, -14 + hover);
		ctx.lineTo(0, -8 + hover);
		ctx.lineTo(-15, -14 + hover);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = windup ? "#FFFFFF" : "#FF4CD2";
		ctx.beginPath();
		ctx.arc(0, -36 + hover, 9 + (windup ? 3 : 0), 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#6CF2FF";
		ctx.beginPath();
		ctx.arc(0, -36 + hover, 4.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = flash ? "#FFF" : "#262A52";
		ctx.beginPath();
		ctx.ellipse(0, -70 + hover, 18, 17, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFD352";
		for (const side of [-1, 1]) {
			ctx.beginPath();
			ctx.moveTo(side * 12, -81 + hover);
			ctx.quadraticCurveTo(side * 30, -104 + hover, side * 18, -109 + hover);
			ctx.quadraticCurveTo(side * 15, -90 + hover, side * 4, -84 + hover);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = windup ? "#FFFFFF" : "#5EF7FF";
		roundRectPath(ctx, -15, -73 + hover, 30, 8, 4);
		ctx.fill();
		ctx.stroke();
		for (const side of [-1, 1]) {
			ctx.fillStyle = "#FFD352";
			ctx.fillRect(side * 24 - 4, -40 + hover, 8, 18);
			ctx.strokeRect(side * 24 - 4, -40 + hover, 8, 18);
			ctx.fillStyle = "#FF52C8";
			ctx.beginPath();
			ctx.moveTo(side * 24, -22 + hover);
			ctx.lineTo(side * 36, -10 + hover);
			ctx.lineTo(side * 22, -12 + hover);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
		if (windup) {
			ctx.fillStyle = "rgba(255, 76, 210, 0.35)";
			ctx.beginPath();
			ctx.arc(0, -36 + hover, 28 + Math.sin(time * 36) * 5, 0, Math.PI * 2);
			ctx.fill();
		}
	} else {
		const breath = Math.sin(time * 3.8) * 3;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 3;
		for (let bi = 0; bi < 2; bi++) {
			const ang = time * 2.8 + bi * Math.PI;
			const bx = Math.cos(ang) * 40;
			const by = -70 + Math.sin(ang) * 14 + breath;
			ctx.fillStyle = "#1D1029";
			ctx.beginPath();
			ctx.moveTo(bx, by);
			ctx.lineTo(bx - 9, by - 5);
			ctx.lineTo(bx - 5, by + 3);
			ctx.lineTo(bx, by + 1);
			ctx.lineTo(bx + 5, by + 3);
			ctx.lineTo(bx + 9, by - 5);
			ctx.closePath();
			ctx.fill();
		}
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -84 + breath, 0, -4, [
			[0, "#361D45"],
			[.6, "#21102B"],
			[1, "#12081A"]
		]);
		ctx.beginPath();
		ctx.moveTo(-40, -68 + breath);
		ctx.lineTo(-24, -86 + breath);
		ctx.lineTo(24, -86 + breath);
		ctx.lineTo(40, -68 + breath);
		ctx.lineTo(36, -6);
		ctx.lineTo(18, -16);
		ctx.lineTo(0, -4);
		ctx.lineTo(-18, -16);
		ctx.lineTo(-36, -6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = flash ? "#FFF" : makeGrad(0, -66 + breath, 0, -14, [[0, "#D12A3E"], [1, "#7D1221"]]);
		ctx.beginPath();
		ctx.moveTo(-24, -66 + breath);
		ctx.lineTo(24, -66 + breath);
		ctx.lineTo(22, -14);
		ctx.lineTo(-22, -14);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7C93A";
		ctx.beginPath();
		ctx.arc(0, -44 + breath, 7, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF2B4A";
		ctx.beginPath();
		ctx.arc(0, -44 + breath, 3.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = flash ? "#FFF" : "#EDE4F2";
		ctx.beginPath();
		ctx.ellipse(0, -62 + breath, 19, 18, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#1B1124";
		ctx.beginPath();
		ctx.moveTo(-19, -62 + breath);
		ctx.lineTo(-17, -79 + breath);
		ctx.lineTo(17, -79 + breath);
		ctx.lineTo(19, -62 + breath);
		ctx.lineTo(10, -71 + breath);
		ctx.lineTo(0, -61 + breath);
		ctx.lineTo(-10, -71 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7C93A";
		ctx.beginPath();
		ctx.moveTo(-15, -78 + breath);
		ctx.lineTo(-12, -96 + breath);
		ctx.lineTo(-4, -85 + breath);
		ctx.lineTo(0, -100 + breath);
		ctx.lineTo(4, -85 + breath);
		ctx.lineTo(12, -96 + breath);
		ctx.lineTo(15, -78 + breath);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF3040";
		ctx.beginPath();
		ctx.arc(-7, -60 + breath, 4.2, 0, Math.PI * 2);
		ctx.arc(7, -60 + breath, 4.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = windup ? "#FFD15C" : "#2E111B";
		roundRectPath(ctx, -10, -52 + breath, 20, 8, 3);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFFDF5";
		ctx.beginPath();
		ctx.moveTo(-7, -52 + breath);
		ctx.lineTo(-4.5, -45 + breath);
		ctx.lineTo(-2, -52 + breath);
		ctx.moveTo(2, -52 + breath);
		ctx.lineTo(4.5, -45 + breath);
		ctx.lineTo(7, -52 + breath);
		ctx.fill();
		if (windup) {
			ctx.fillStyle = "rgba(255, 48, 64, 0.45)";
			ctx.beginPath();
			ctx.arc(28, -42 + breath, 14 + Math.sin(time * 34) * 3, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#FFE28A";
			ctx.beginPath();
			ctx.arc(28, -42 + breath, 6, 0, Math.PI * 2);
			ctx.fill();
		}
	}
}
function drawCompanionAnimal(ctx, skin, options) {
	const fill = options.hurt ? "#FFF3E6" : options.flashColor ?? skin.fur;
	const dark = options.flashColor ?? skin.furDark;
	const cream = "#FFF8E8";
	const blush = "#F09A9E";
	const step = Math.sin(options.walk) * 3.4;
	const bob = Math.abs(Math.cos(options.walk)) * 2;
	const blink = !options.hurt && Math.sin(options.time * 1.65) > .965;
	const breathe = Math.sin(options.time * 3.2) * .6;
	const bodyY = -20 - bob - breathe * .5;
	const headY = -31 - bob - breathe;
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.8;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	if (skin.species === "frenchBulldog") {
		const legDark = options.hurt ? "#F3E5D8" : options.flashColor ?? "#6D757E";
		const wag = Math.sin(options.time * 9.5 + options.walk) * 2.8;
		ctx.fillStyle = dark;
		ctx.beginPath();
		ctx.ellipse(-20, bodyY + 1 + wag * .35, 5.2, 4.2, -.45 + wag * .08, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		for (const lx of [-10 - step * .55, 5 + step * .55]) {
			ctx.fillStyle = legDark;
			roundRectPath(ctx, lx, -15, 8.5, 13.5, 3.8);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = cream;
			roundRectPath(ctx, lx + .5, -7, 8, 6.2, 3);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.ellipse(-1, bodyY, 20.5, 13.2, -.04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(63, 72, 81, 0.24)";
		ctx.beginPath();
		ctx.ellipse(-5, bodyY - 5, 11, 5.5, -.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = cream;
		ctx.beginPath();
		ctx.ellipse(2, bodyY + 6.5, 14, 6.5, -.08, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		for (const lx of [-13.5 + step * .65, 3.5 - step * .65]) {
			ctx.fillStyle = fill;
			roundRectPath(ctx, lx, -14.5, 9.2, 13.5, 4);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = cream;
			roundRectPath(ctx, lx, -7.2, 9.4, 6.8, 3.2);
			ctx.fill();
			ctx.stroke();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.moveTo(lx + 4.2, -4.6);
			ctx.lineTo(lx + 4.2, -.8);
			ctx.moveTo(lx + 6.8, -4.2);
			ctx.lineTo(lx + 6.8, -.9);
			ctx.stroke();
			ctx.lineWidth = 2.8;
		}
		ctx.fillStyle = skin.accent;
		ctx.beginPath();
		ctx.moveTo(-2, bodyY - 1);
		ctx.quadraticCurveTo(9, bodyY + 7, 17, bodyY + 1);
		ctx.lineTo(17, bodyY + 6.5);
		ctx.quadraticCurveTo(9, bodyY + 12, -2, bodyY + 4.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F7D560";
		ctx.beginPath();
		ctx.arc(14.5, bodyY + 9, 3.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		const twitch = Math.sin(options.time * 2.7) > .9 ? .08 : 0;
		ctx.save();
		ctx.translate(18, headY - 8);
		ctx.rotate(.14 - twitch);
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.moveTo(-6, 4);
		ctx.quadraticCurveTo(-2, -22, 8, -16);
		ctx.quadraticCurveTo(12, -6, 6, 6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#EBB0B7";
		ctx.beginPath();
		ctx.moveTo(-2, 1);
		ctx.quadraticCurveTo(0, -14, 6, -11);
		ctx.quadraticCurveTo(8, -5, 4, 2);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.ellipse(8.5, headY, 15.8, 13.5, .06, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
		ctx.beginPath();
		ctx.ellipse(6, headY - 7.5, 7, 3.4, -.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.save();
		ctx.translate(1, headY - 9);
		ctx.rotate(-.18 + twitch);
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.moveTo(-7, 5);
		ctx.quadraticCurveTo(-8, -21, 5, -16);
		ctx.quadraticCurveTo(10, -7, 7, 5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#EBB0B7";
		ctx.beginPath();
		ctx.moveTo(-3.5, 2);
		ctx.quadraticCurveTo(-3.5, -13, 3.5, -10.5);
		ctx.quadraticCurveTo(6.5, -5, 3.5, 2.5);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
		ctx.strokeStyle = dark;
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.arc(11.5, headY - 4.5, 5.5, Math.PI * 1.15, Math.PI * 1.85);
		ctx.moveTo(9, headY - 7);
		ctx.quadraticCurveTo(12, headY - 9, 15.5, headY - 7);
		ctx.stroke();
		ctx.fillStyle = dark;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.beginPath();
		ctx.ellipse(17.5, headY + 4.5, 10, 7.6, .04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F28B99";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.ellipse(20.5, headY + 10, 2.9, 3.1, .12, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(240, 154, 158, 0.42)";
		ctx.beginPath();
		ctx.ellipse(4.5, headY + 4.5, 3.5, 2.2, 0, 0, Math.PI * 2);
		ctx.fill();
		if (blink) {
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.4;
			ctx.beginPath();
			ctx.arc(9.5, headY - 1.5, 2.8, .2, Math.PI - .2);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(19.5, headY - .8, 2.5, .2, Math.PI - .2);
			ctx.stroke();
		} else for (const eye of [{
			x: 9.5,
			y: headY - 2,
			r: 3.1
		}, {
			x: 19.5,
			y: headY - 1.4,
			r: 2.8
		}]) {
			ctx.fillStyle = "#FFFFFF";
			ctx.strokeStyle = INK;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.arc(eye.x, eye.y, eye.r + .5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = INK;
			ctx.beginPath();
			ctx.arc(eye.x + .4, eye.y + .2, eye.r - .8, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(eye.x - .5, eye.y - .9, 1.1, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.fillStyle = "#1E1B1D";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.ellipse(22.2, headY + 2.2, 3.6, 2.7, .04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(255,255,255,0.65)";
		ctx.beginPath();
		ctx.ellipse(21.2, headY + 1.2, 1.1, .7, -.3, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#1E1B1D";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.moveTo(22.2, headY + 4.8);
		ctx.lineTo(22, headY + 7.2);
		ctx.moveTo(14.5, headY + 7.4);
		ctx.quadraticCurveTo(18.5, headY + 9.6, 22, headY + 7.2);
		ctx.quadraticCurveTo(24.5, headY + 8.8, 25.5, headY + 6.8);
		ctx.stroke();
	} else {
		const legDark = options.hurt ? "#F3DFC8" : options.flashColor ?? "#D86F1F";
		const tailSwish = Math.sin(options.time * 4.2 + options.walk * .4) * 4.2;
		const tailBaseY = bodyY + 1;
		const tailCtrl1X = -32;
		const tailCtrl1Y = bodyY - 4 + tailSwish * .25;
		const tailCtrl2X = -31 + tailSwish * .6;
		const tailCtrl2Y = bodyY - 24;
		const tailTipX = -20 + tailSwish;
		const tailTipY = bodyY - 22 + Math.abs(tailSwish) * .2;
		ctx.lineWidth = 11.2;
		ctx.strokeStyle = INK;
		ctx.beginPath();
		ctx.moveTo(-15.5, tailBaseY);
		ctx.bezierCurveTo(tailCtrl1X, tailCtrl1Y, tailCtrl2X, tailCtrl2Y, tailTipX, tailTipY);
		ctx.stroke();
		ctx.lineWidth = 6.4;
		ctx.strokeStyle = fill;
		ctx.beginPath();
		ctx.moveTo(-15.5, tailBaseY);
		ctx.bezierCurveTo(tailCtrl1X, tailCtrl1Y, tailCtrl2X, tailCtrl2Y, tailTipX, tailTipY);
		ctx.stroke();
		ctx.strokeStyle = dark;
		ctx.lineWidth = 3.2;
		ctx.beginPath();
		ctx.moveTo(-22.5, tailBaseY - 3);
		ctx.lineTo(-20.5, tailBaseY - 6.5);
		ctx.moveTo(-26.8, tailBaseY - 10 + tailSwish * .15);
		ctx.lineTo(-24, tailBaseY - 12.5 + tailSwish * .15);
		ctx.stroke();
		ctx.fillStyle = cream;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.arc(tailTipX, tailTipY, 3.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		for (const lx of [-8.5 - step * .65, 8 + step * .65]) {
			ctx.fillStyle = legDark;
			ctx.lineWidth = 2.3;
			roundRectPath(ctx, lx, -13.5, 6.8, 12.2, 3.2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = cream;
			roundRectPath(ctx, lx, -6.2, 7.2, 5.5, 2.7);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = fill;
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.ellipse(-2, bodyY, 19.5, 12.5, -.05, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = cream;
		ctx.beginPath();
		ctx.ellipse(0, bodyY + 6.5, 13.5, 5.6, -.05, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = dark;
		for (const sx of [
			-11.5,
			-4,
			3
		]) {
			ctx.beginPath();
			ctx.ellipse(sx, bodyY - 7.5, 2.3, 5.6, sx < 0 ? .18 : -.1, 0, Math.PI * 2);
			ctx.fill();
		}
		for (const lx of [-15 + step * .75, 1.5 - step * .75]) {
			ctx.fillStyle = fill;
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.6;
			roundRectPath(ctx, lx, -14.2, 7.8, 13.5, 3.5);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = dark;
			ctx.fillRect(lx + 1.2, -11.4, 5.4, 2.1);
			ctx.fillStyle = cream;
			roundRectPath(ctx, lx - .1, -6.4, 8.1, 5.9, 2.8);
			ctx.fill();
			ctx.stroke();
			ctx.lineWidth = 1.3;
			ctx.beginPath();
			ctx.moveTo(lx + 3.6, -4.3);
			ctx.lineTo(lx + 3.6, -.9);
			ctx.moveTo(lx + 5.7, -3.9);
			ctx.lineTo(lx + 5.7, -1);
			ctx.stroke();
		}
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.6;
		ctx.fillStyle = "#D44E49";
		ctx.beginPath();
		ctx.moveTo(-2, bodyY - 1.5);
		ctx.quadraticCurveTo(8, bodyY + 6, 16, bodyY + .5);
		ctx.lineTo(16, bodyY + 5.5);
		ctx.quadraticCurveTo(8, bodyY + 10.5, -2, bodyY + 3.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = skin.accent;
		ctx.beginPath();
		ctx.arc(14, bodyY + 8, 4.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = INK;
		ctx.beginPath();
		ctx.arc(14.5, bodyY + 9, 1.1, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = fill;
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.moveTo(9, headY - 8);
		ctx.lineTo(20, headY - 22);
		ctx.lineTo(21, headY - 4);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F6B8BA";
		ctx.beginPath();
		ctx.moveTo(12, headY - 9);
		ctx.lineTo(18.5, headY - 18);
		ctx.lineTo(19, headY - 7);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.ellipse(8.2, headY, 14.5, 12.6, .04, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.moveTo(-4, headY + 1);
		ctx.lineTo(-9, headY + 4);
		ctx.lineTo(-3, headY + 7);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.moveTo(-2.5, headY - 6);
		ctx.lineTo(-1, headY - 22.5);
		ctx.lineTo(9, headY - 10);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#F6B8BA";
		ctx.beginPath();
		ctx.moveTo(.2, headY - 8);
		ctx.lineTo(.6, headY - 17.5);
		ctx.lineTo(6.6, headY - 10);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = dark;
		ctx.lineWidth = 2.1;
		ctx.beginPath();
		ctx.moveTo(6.5, headY - 11.2);
		ctx.lineTo(8.2, headY - 7.5);
		ctx.moveTo(10.5, headY - 11.5);
		ctx.lineTo(11.6, headY - 7.5);
		ctx.moveTo(14.2, headY - 10.6);
		ctx.lineTo(14.6, headY - 7.2);
		ctx.moveTo(-3.2, headY - 1);
		ctx.lineTo(1.5, headY);
		ctx.moveTo(-3, headY + 2.6);
		ctx.lineTo(1.8, headY + 2.8);
		ctx.stroke();
		ctx.fillStyle = cream;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.ellipse(15.2, headY + 5, 7.6, 5.4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "rgba(240, 154, 158, 0.5)";
		ctx.beginPath();
		ctx.ellipse(4.8, headY + 4, 3.2, 1.9, 0, 0, Math.PI * 2);
		ctx.fill();
		if (blink) {
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2.3;
			ctx.beginPath();
			ctx.arc(6.5, headY - 1.5, 2.7, .15, Math.PI - .15);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(15.8, headY - 1.2, 2.5, .15, Math.PI - .15);
			ctx.stroke();
		} else for (const eye of [{
			x: 6.5,
			y: headY - 1.8,
			rx: 3.1,
			ry: 3.4
		}, {
			x: 15.8,
			y: headY - 1.6,
			rx: 2.8,
			ry: 3.2
		}]) {
			ctx.fillStyle = "#9FE070";
			ctx.strokeStyle = INK;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.ellipse(eye.x, eye.y, eye.rx, eye.ry, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = INK;
			ctx.beginPath();
			ctx.ellipse(eye.x + .5, eye.y + .2, 1.35, 2.45, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(eye.x - .7, eye.y - 1.1, 1.05, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.fillStyle = blush;
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(15.2, headY + 2);
		ctx.lineTo(19.2, headY + 2.6);
		ctx.lineTo(16.8, headY + 5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(16.8, headY + 5);
		ctx.quadraticCurveTo(15, headY + 8.1, 12.6, headY + 6.9);
		ctx.moveTo(16.8, headY + 5);
		ctx.quadraticCurveTo(18.6, headY + 8.1, 20.6, headY + 6.6);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.25;
		ctx.beginPath();
		ctx.moveTo(11, headY + 4.2);
		ctx.quadraticCurveTo(4, headY + 3.8, -1, headY + 2.2);
		ctx.moveTo(11.2, headY + 6);
		ctx.quadraticCurveTo(4.5, headY + 7, 0, headY + 8.2);
		ctx.moveTo(20, headY + 4.2);
		ctx.quadraticCurveTo(25.5, headY + 3.5, 29.5, headY + 2);
		ctx.moveTo(19.8, headY + 5.8);
		ctx.quadraticCurveTo(25.5, headY + 6.8, 29.2, headY + 7.9);
		ctx.stroke();
	}
	if (options.shieldActive) {
		ctx.fillStyle = "rgba(244, 114, 140, 0.22)";
		ctx.strokeStyle = "#F4728C";
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.arc(2, -20, 32, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	}
}
var MIX_HEX_CACHE = /* @__PURE__ */ new Map();
function mixHex(a, b, t) {
	const key = `${a}|${b}|${t}`;
	const cached = MIX_HEX_CACHE.get(key);
	if (cached) return cached;
	const pa = a.replace("#", "");
	const pb = b.replace("#", "");
	const ra = parseInt(pa.slice(0, 2), 16);
	const ga = parseInt(pa.slice(2, 4), 16);
	const ba = parseInt(pa.slice(4, 6), 16);
	const rb = parseInt(pb.slice(0, 2), 16);
	const gb = parseInt(pb.slice(2, 4), 16);
	const bb = parseInt(pb.slice(4, 6), 16);
	const r = Math.round(ra + (rb - ra) * t);
	const g = Math.round(ga + (gb - ga) * t);
	const bl = Math.round(ba + (bb - ba) * t);
	const out = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bl.toString(16).padStart(2, "0")}`;
	MIX_HEX_CACHE.set(key, out);
	return out;
}
function drawCapybaraSprite(ctx, skinId, options) {
	const skin = SKINS[skinId];
	const sc = options.scale ?? 1;
	const facing = options.facing ?? 1;
	const walk = options.walkPhase ?? 0;
	const time = options.time ?? 0;
	const isSleepy = options.sleepy ?? skinId === "sleepy";
	const sx = options.scaleX ?? 1;
	const sy = options.scaleY ?? 1;
	ctx.save();
	ctx.translate(options.x, options.y);
	ctx.scale(sc * facing * sx, sc * sy);
	if (options.activePower === "lava") {
		ctx.save();
		const auraR = 30 + Math.sin(time * 9) * 3;
		ctx.fillStyle = options.inLava ? "rgba(255, 190, 62, 0.42)" : "rgba(255, 108, 36, 0.28)";
		ctx.beginPath();
		ctx.ellipse(0, -18, auraR, auraR * .82, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "#FFCF54";
		ctx.lineWidth = 2.4;
		ctx.stroke();
		ctx.restore();
	}
	if (options.activePower === "jump") {
		const flap = Math.sin(time * 14) * .35;
		ctx.save();
		ctx.translate(-12, -24);
		ctx.rotate(-.4 + flap);
		ctx.fillStyle = "#FFF7DB";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.ellipse(-8, 0, 9, 5, -.3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
	}
	ctx.strokeStyle = INK;
	ctx.lineWidth = 3;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	const pawStep = Math.sin(walk) * 4.5;
	const bob = Math.abs(Math.cos(walk)) * 2.2;
	const flashColor = options.hurt ? null : options.flashColor ?? null;
	if (flashColor) {
		ctx.save();
		ctx.fillStyle = flashColor;
		ctx.globalAlpha = .34;
		ctx.beginPath();
		ctx.ellipse(2, -20 - bob, 32, 25, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
	if (skin.species !== "capybara") {
		drawCompanionAnimal(ctx, skin, {
			hurt: options.hurt ?? false,
			flashColor,
			walk,
			time,
			shieldActive: options.shieldActive ?? false
		});
		if (options.hatId) {
			const compBob = Math.abs(Math.cos(walk)) * 2 + Math.sin(time * 3.2) * .6;
			drawFunnyHat(ctx, options.hatId, 9, -45 - compBob, .92, time);
		}
		ctx.restore();
		return;
	}
	const lightTint = mixHex(skin.fur, "#FFFFFF", skinId === "unicorn" ? .9 : skinId === "lava" ? .25 : .38);
	const headLightTint = mixHex(skin.fur, "#FFFFFF", skinId === "unicorn" ? .95 : skinId === "lava" ? .3 : .45);
	const snoutTop = skinId === "unicorn" ? "#F7CBE3" : skinId === "ninja" ? "#3B415C" : skinId === "astronaut" ? "#CFD8E3" : mixHex(skin.fur, skin.furDark, .48);
	const earInner = skinId === "ninja" || skinId === "lava" ? "#7C4D59" : skinId === "bamboo" ? "#7CB368" : skinId === "astronaut" || skinId === "knight" ? "#B4C6D9" : "#E8928B";
	const usePlainFill = Boolean(options.hurt || flashColor);
	const bodyGrad = usePlainFill ? options.hurt ? "#FFF3E6" : flashColor ?? skin.fur : getCachedLinearGrad(ctx, `body-v2|${skinId}`, -16, -34, 8, -4, [
		[0, lightTint],
		[.52, skin.fur],
		[1, skin.furDark]
	]);
	const headGrad = usePlainFill ? options.hurt ? "#FFF3E6" : flashColor ?? skin.fur : getCachedRadialGrad(ctx, `head-v2|${skinId}`, 8, -32, 2, 10, -25, 16, [
		[0, headLightTint],
		[.58, skin.fur],
		[1, skin.furDark]
	]);
	const blink = !options.hurt && Math.sin(time * 1.55 + (facing > 0 ? 2.4 : 3.2)) > .985;
	drawNewSkinBack(ctx, skinId, bob, time);
	const backPawFill = flashColor ?? (skinId === "bamboo" ? "#2E3B28" : skinId === "scarf" || skinId === "bell" || skinId === "sleepy" ? "#FBF3E4" : skinId === "astronaut" ? "#B8C4D4" : skin.furDark);
	const frontPawFill = flashColor ?? (skinId === "bamboo" ? "#35452D" : skinId === "scarf" || skinId === "bell" || skinId === "sleepy" || skinId === "chef" ? "#FFF8EC" : skinId === "astronaut" ? "#DCE5F0" : skin.fur);
	const toeTint = flashColor ?? (skinId === "lava" ? "#FF7B29" : skinId === "knight" ? "#7B8A9C" : skinId === "astronaut" ? "#5D6E82" : skin.furDark);
	for (const px of [-17 - pawStep, 5 + pawStep]) {
		ctx.fillStyle = backPawFill;
		roundRectPath(ctx, px, -10.5, 9.5, 10.5, 4.2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "rgba(44, 26, 18, 0.5)";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(px + 4, -4);
		ctx.lineTo(px + 4, -.5);
		ctx.moveTo(px + 6.8, -3.5);
		ctx.lineTo(px + 6.8, -.5);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.8;
	}
	ctx.save();
	ctx.translate(0, -bob);
	ctx.fillStyle = bodyGrad;
	ctx.beginPath();
	ctx.ellipse(-2, -19.5, 20.5, 14.8, -.05, 0, Math.PI * 2);
	ctx.fill();
	if (!options.hurt && !flashColor) {
		ctx.save();
		ctx.clip();
		if (skinId === "scarf") {
			ctx.fillStyle = "#FFF3DF";
			ctx.beginPath();
			ctx.ellipse(3, -8, 15, 7.5, -.04, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "rgba(133, 81, 47, 0.32)";
			ctx.beginPath();
			ctx.ellipse(-11, -24, 4.2, 2.8, .3, 0, Math.PI * 2);
			ctx.ellipse(-6, -18, 2.8, 2, -.2, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "dj") {
			ctx.fillStyle = "#59C3F0";
			ctx.fillRect(-24, -22, 46, 4.8);
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(-24, -17.2, 46, 2.2);
			ctx.fillStyle = "#FF6E5E";
			ctx.fillRect(-24, -15, 46, 2.4);
		} else if (skinId === "bell") {
			ctx.fillStyle = "#FFF6DC";
			ctx.beginPath();
			ctx.ellipse(2, -9.5, 14.5, 7.5, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.ellipse(12, -16, 7, 8, .15, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "sleepy") {
			ctx.fillStyle = "#D9CCF7";
			ctx.fillRect(-24, -28, 46, 24);
			ctx.fillStyle = "#8F7AE6";
			for (let sxOff = -20; sxOff <= 16; sxOff += 9) ctx.fillRect(sxOff, -28, 3.6, 24);
			ctx.fillStyle = "#FFF2A6";
			ctx.beginPath();
			ctx.arc(-8, -19, 1.8, 0, Math.PI * 2);
			ctx.arc(3, -13, 1.4, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "yuzu") {
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(-16, -24, 24, 19);
			ctx.fillStyle = "#4BB4C9";
			ctx.fillRect(-16, -21, 24, 3);
			ctx.fillRect(-16, -12, 24, 3);
		} else if (skinId === "sky") {
			ctx.fillStyle = "#F2F7FC";
			ctx.beginPath();
			ctx.ellipse(2, -9, 15, 6.5, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#8C522E";
			ctx.fillRect(-6, -34, 6.5, 29);
			ctx.fillRect(-23, -21, 42, 4.2);
			ctx.fillStyle = "#FFE366";
			ctx.fillRect(-5.5, -21.5, 5.5, 5.2);
		} else if (skinId === "bamboo") {
			ctx.fillStyle = "#2E4026";
			ctx.beginPath();
			ctx.ellipse(6, -24, 10, 14, -.25, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.ellipse(-18, -19, 9, 13, .2, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "cactus") {
			ctx.fillStyle = "#E6463B";
			ctx.fillRect(-24, -27, 36, 13);
			ctx.fillStyle = "#FFD94D";
			ctx.fillRect(-24, -22, 36, 3);
			ctx.fillStyle = "#2A9D8F";
			ctx.fillRect(-24, -17.5, 36, 3.2);
			ctx.fillStyle = "#FFF5DC";
			for (let zx = -20; zx <= 8; zx += 6) {
				ctx.beginPath();
				ctx.moveTo(zx, -23.5);
				ctx.lineTo(zx + 3, -26);
				ctx.lineTo(zx + 6, -23.5);
				ctx.fill();
			}
		} else if (skinId === "lava") {
			ctx.strokeStyle = "#FF541C";
			ctx.lineWidth = 3.2;
			ctx.beginPath();
			ctx.moveTo(-16, -26);
			ctx.lineTo(-9, -20);
			ctx.lineTo(-12, -13);
			ctx.moveTo(-9, -20);
			ctx.lineTo(-1, -18);
			ctx.lineTo(4, -23);
			ctx.stroke();
			ctx.strokeStyle = "#FFE45C";
			ctx.lineWidth = 1.4;
			ctx.stroke();
			ctx.fillStyle = "#FFD652";
			ctx.beginPath();
			ctx.arc(-13, -10, 1.5, 0, Math.PI * 2);
			ctx.arc(3, -11, 1.3, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "knight") {
			ctx.fillStyle = "#CBD5E1";
			ctx.fillRect(-10, -34, 24, 26);
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(-8, -32, 4, 22);
			ctx.fillStyle = "#3B7DF5";
			ctx.fillRect(-2, -23, 12, 12);
			ctx.fillStyle = "#FFD94D";
			ctx.beginPath();
			ctx.arc(4, -17, 2.2, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(-10, -34);
			ctx.lineTo(-10, -6);
			ctx.stroke();
		} else if (skinId === "king") {
			ctx.fillStyle = "#FFF9EB";
			ctx.beginPath();
			ctx.ellipse(2, -9, 15, 7, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#C92828";
			ctx.beginPath();
			ctx.moveTo(-12, -34);
			ctx.lineTo(-2, -34);
			ctx.lineTo(14, -6);
			ctx.lineTo(2, -6);
			ctx.closePath();
			ctx.fill();
			ctx.strokeStyle = "#FFD94D";
			ctx.lineWidth = 2;
			ctx.stroke();
		} else if (skinId === "kajtek") {
			ctx.fillStyle = "#FFF3D6";
			ctx.beginPath();
			ctx.ellipse(5, -14, 15, 13, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#3A6B35";
			ctx.fillRect(-10, -29, 14, 26);
			ctx.fillStyle = "#FFD94D";
			ctx.beginPath();
			ctx.arc(-2, -20, 1.7, 0, Math.PI * 2);
			ctx.arc(-2, -13, 1.7, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "unicorn") {
			ctx.fillStyle = "#FFE066";
			ctx.beginPath();
			ctx.arc(-9, -20, 3.6, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#66E3EF";
			ctx.beginPath();
			ctx.arc(-14, -14, 2.2, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#FF6DA6";
			ctx.beginPath();
			ctx.arc(-4, -13, 1.9, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "pirate") {
			ctx.fillStyle = "#FFF5DC";
			ctx.fillRect(-16, -29, 32, 20);
			ctx.fillStyle = "#1E3A5F";
			ctx.fillRect(-16, -27, 32, 4);
			ctx.fillRect(-16, -19, 32, 4);
			ctx.fillStyle = "#2B2129";
			ctx.fillRect(-24, -14, 46, 5);
			ctx.fillStyle = "#FFD94D";
			ctx.fillRect(0, -14.5, 6, 6);
		} else if (skinId === "ninja") {
			ctx.fillStyle = "#1D2234";
			ctx.fillRect(-24, -18, 46, 13);
			ctx.fillStyle = "#EC3B3B";
			ctx.fillRect(-24, -17, 46, 4);
			ctx.strokeStyle = "#64748B";
			ctx.lineWidth = 2.2;
			ctx.beginPath();
			ctx.moveTo(-10, -34);
			ctx.lineTo(10, -14);
			ctx.stroke();
		} else if (skinId === "wizard") {
			ctx.fillStyle = "#4B2FA0";
			ctx.beginPath();
			ctx.ellipse(-5, -20, 17, 15, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#FFE066";
			ctx.beginPath();
			ctx.arc(-12, -23, 2, 0, Math.PI * 2);
			ctx.arc(-3, -15, 1.7, 0, Math.PI * 2);
			ctx.arc(3, -24, 1.5, 0, Math.PI * 2);
			ctx.fill();
		} else if (skinId === "astronaut") {
			ctx.fillStyle = "#F2F6FA";
			ctx.fillRect(-24, -34, 46, 30);
			ctx.fillStyle = "#FF8547";
			ctx.fillRect(-24, -22, 46, 3.6);
			ctx.fillStyle = "#4CC9F0";
			ctx.fillRect(-24, -18.4, 46, 3.6);
			ctx.fillStyle = "#334155";
			roundRectPath(ctx, -6, -29, 10, 6.5, 2);
			ctx.fill();
			ctx.fillStyle = "#4CC9F0";
			ctx.fillRect(-4, -27, 3, 2.5);
			ctx.fillStyle = "#FF595E";
			ctx.fillRect(0, -27, 2.5, 2.5);
		} else if (skinId === "chef") {
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(-10, -34, 28, 30);
			ctx.strokeStyle = "#CBD5E1";
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(4, -32);
			ctx.lineTo(4, -6);
			ctx.stroke();
			ctx.fillStyle = "#2C1A12";
			for (const by of [
				-22,
				-16,
				-10
			]) {
				ctx.beginPath();
				ctx.arc(0, by, 1.4, 0, Math.PI * 2);
				ctx.arc(8, by, 1.4, 0, Math.PI * 2);
				ctx.fill();
			}
		}
		ctx.restore();
	}
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.8;
	ctx.beginPath();
	ctx.ellipse(-2, -19.5, 20.5, 14.8, -.05, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();
	if (!options.hurt && !flashColor) {
		ctx.strokeStyle = "rgba(255, 250, 240, 0.48)";
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.arc(-3, -20 - bob, 16, Math.PI * 1.18, Math.PI * 1.72);
		ctx.stroke();
		if (skinId === "scarf" || skinId === "bell" || skinId === "cactus" || skinId === "kajtek" || skinId === "yuzu") {
			ctx.strokeStyle = "rgba(44, 26, 18, 0.25)";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(-14, -22 - bob);
			ctx.lineTo(-10, -20 - bob);
			ctx.moveTo(-12, -16 - bob);
			ctx.lineTo(-8, -15 - bob);
			ctx.stroke();
		}
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.8;
	}
	for (const px of [-12 + pawStep, 10 - pawStep]) {
		ctx.fillStyle = frontPawFill;
		roundRectPath(ctx, px, -9.5, 9, 9.5, 3.8);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = toeTint;
		roundRectPath(ctx, px + .5, -4.5, 8.2, 4.4, 2.2);
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.3;
		ctx.beginPath();
		ctx.moveTo(px + 3.8, -3.8);
		ctx.lineTo(px + 3.8, -.4);
		ctx.moveTo(px + 6.5, -3.4);
		ctx.lineTo(px + 6.5, -.4);
		ctx.stroke();
		ctx.lineWidth = 2.8;
	}
	ctx.fillStyle = flashColor ?? (skinId === "bamboo" ? "#2E4026" : skin.furDark);
	ctx.beginPath();
	ctx.ellipse(1.5, -36.5 - bob, 4.6, 5.2, -.35, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = earInner;
	ctx.beginPath();
	ctx.ellipse(2, -36 - bob, 2.2, 2.8, -.35, 0, Math.PI * 2);
	ctx.fill();
	ctx.save();
	ctx.translate(0, -bob);
	ctx.fillStyle = headGrad;
	ctx.beginPath();
	ctx.ellipse(10, -27.5, 14, 11.8, .08, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.restore();
	if (!options.hurt && !flashColor && skinId === "bamboo") {
		ctx.fillStyle = "#2E4026";
		ctx.beginPath();
		ctx.ellipse(11, -28.2 - bob, 5.2, 4.6, -.18, 0, Math.PI * 2);
		ctx.fill();
	}
	if (!options.hurt && !flashColor) {
		ctx.strokeStyle = "rgba(255, 250, 240, 0.5)";
		ctx.lineWidth = 2.1;
		ctx.beginPath();
		ctx.arc(9, -28 - bob, 10.5, Math.PI * 1.15, Math.PI * 1.72);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.8;
	}
	const snoutGrad = flashColor ? flashColor : getCachedLinearGrad(ctx, `snout-v2|${skinId}`, 15, -31, 25, -18, [[0, snoutTop], [1, skin.furDark]]);
	ctx.save();
	ctx.translate(0, -bob);
	ctx.fillStyle = snoutGrad;
	roundRectPath(ctx, 15, -31.5, 11, 13, 5.2);
	ctx.fill();
	ctx.stroke();
	ctx.restore();
	ctx.fillStyle = INK;
	ctx.beginPath();
	ctx.ellipse(22.2, -26.5 - bob, 2.2, 1.5, .25, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "rgba(255,255,255,0.45)";
	ctx.beginPath();
	ctx.arc(21.6, -27.1 - bob, .7, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = INK;
	ctx.lineWidth = 1.9;
	ctx.beginPath();
	ctx.moveTo(22.5, -24.8 - bob);
	ctx.lineTo(22.5, -20.5 - bob);
	ctx.moveTo(22.5, -20.8 - bob);
	ctx.quadraticCurveTo(21, -19, 19.2, -19.8 - bob);
	ctx.stroke();
	ctx.fillStyle = skinId === "unicorn" ? "#FF8DC2" : skinId === "yuzu" ? "#FF7B54" : PALETTE.blush;
	ctx.globalAlpha = skinId === "sleepy" || skinId === "yuzu" || skinId === "unicorn" ? .78 : .55;
	ctx.beginPath();
	ctx.ellipse(11, -22.2 - bob, 4.1, 2.4, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.globalAlpha = 1;
	if (skinId === "scarf" && !options.hurt) {
		ctx.fillStyle = "#8A512E";
		ctx.beginPath();
		ctx.arc(9.5, -22.6 - bob, .8, 0, Math.PI * 2);
		ctx.arc(12.2, -21.8 - bob, .8, 0, Math.PI * 2);
		ctx.arc(11.4, -23.6 - bob, .7, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.strokeStyle = INK;
	ctx.fillStyle = INK;
	ctx.lineWidth = 2.2;
	if (options.hurt) {
		ctx.beginPath();
		ctx.moveTo(9, -30.5 - bob);
		ctx.lineTo(13.5, -26.5 - bob);
		ctx.moveTo(13.5, -30.5 - bob);
		ctx.lineTo(9, -26.5 - bob);
		ctx.stroke();
	} else if (skinId === "ninja") {
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.moveTo(6.8, -31.2 - bob);
		ctx.lineTo(14.5, -28.4 - bob);
		ctx.lineTo(8.2, -27 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.6;
		ctx.stroke();
	} else if (skinId === "dj") {
		ctx.beginPath();
		ctx.moveTo(7.8, -27.5 - bob);
		ctx.quadraticCurveTo(10.8, -31.8 - bob, 13.8, -27.5 - bob);
		ctx.stroke();
	} else if (isSleepy || skinId === "yuzu" || blink) {
		ctx.beginPath();
		ctx.moveTo(8, -28.8 - bob);
		ctx.quadraticCurveTo(10.8, -26.8 - bob, 13.6, -28.3 - bob);
		ctx.stroke();
	} else {
		ctx.fillStyle = skinId === "bamboo" ? "#FFFFFF" : "#3B2316";
		ctx.beginPath();
		ctx.ellipse(11, -28.6 - bob, 2.95, 2.8, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#140B07";
		ctx.beginPath();
		ctx.arc(11.4, -28.5 - bob, 1.65, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.arc(10.2, -29.6 - bob, 1, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(12.2, -27.6 - bob, .55, 0, Math.PI * 2);
		ctx.fill();
		if (skinId === "unicorn" || skinId === "king") {
			ctx.strokeStyle = INK;
			ctx.lineWidth = 1.7;
			ctx.beginPath();
			ctx.moveTo(13.2, -30.5 - bob);
			ctx.lineTo(15.2, -32.2 - bob);
			ctx.moveTo(12.1, -31.2 - bob);
			ctx.lineTo(13.4, -33.2 - bob);
			ctx.stroke();
		} else {
			ctx.strokeStyle = "rgba(44, 26, 18, 0.6)";
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.moveTo(8.2, -32.2 - bob);
			ctx.quadraticCurveTo(11, skinId === "knight" || skinId === "cactus" || skinId === "lava" ? -31.2 - bob : -33.4 - bob, 13.8, -32 - bob);
			ctx.stroke();
		}
	}
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.5;
	if (skinId === "scarf") {
		const scarfGrad = getCachedLinearGrad(ctx, "acc-scarf-v2", -2, -22, 14, -14, [[0, "#72DEC2"], [1, "#2C7F6B"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = scarfGrad;
		roundRectPath(ctx, -3, -22, 17, 7.6, 3.6);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		const flutter = Math.sin(time * 8 + walk) * 2.5;
		ctx.fillStyle = "#4FB89D";
		ctx.beginPath();
		ctx.moveTo(-1, -16 - bob);
		ctx.quadraticCurveTo(-5, -10 + flutter * .4 - bob, -9, -6 + flutter - bob);
		ctx.lineTo(-2.5, -5 + flutter - bob);
		ctx.quadraticCurveTo(1, -10 - bob, 4, -15 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#E6FFF6";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.moveTo(2, -21 - bob);
		ctx.lineTo(2, -15.5 - bob);
		ctx.moveTo(8, -21 - bob);
		ctx.lineTo(8, -15.5 - bob);
		ctx.stroke();
		ctx.fillStyle = "#FFFFFF";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 1.4;
		for (let p = 0; p < 5; p++) {
			const a = p / 5 * Math.PI * 2;
			ctx.beginPath();
			ctx.arc(3.5 + Math.cos(a) * 3.4, -37.5 - bob + Math.sin(a) * 3.4, 2.3, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = "#FFD94D";
		ctx.beginPath();
		ctx.arc(3.5, -37.5 - bob, 2.1, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "dj") {
		ctx.strokeStyle = INK;
		ctx.lineWidth = 4;
		ctx.beginPath();
		ctx.arc(8, -32.5 - bob, 10.2, Math.PI * 1.1, Math.PI * 1.9);
		ctx.stroke();
		ctx.strokeStyle = "#A8E6FF";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.arc(8, -32.5 - bob, 10.2, Math.PI * 1.2, Math.PI * 1.78);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.5;
		const cupGrad = getCachedLinearGrad(ctx, "acc-dj-cup-v2", -2, -35, 7, -22, [[0, "#85DCFF"], [1, "#2681B5"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = cupGrad;
		roundRectPath(ctx, -2.5, -35.5, 9.2, 13, 4.4);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FF6E5E";
		ctx.beginPath();
		ctx.arc(2.1, -29, 2.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = getCachedRadialGrad(ctx, "acc-dj-pom-v2", 6.5, -44, 1, 8, -42.5, 5.5, [[0, "#FFC2B5"], [1, "#E04D3C"]]);
		ctx.beginPath();
		ctx.arc(8, -42.8, 5.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.strokeStyle = "#6AA84F";
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(22, -21 - bob);
		ctx.lineTo(29, -15 - bob);
		ctx.moveTo(22, -21 - bob);
		ctx.lineTo(30, -20 - bob);
		ctx.stroke();
	} else if (skinId === "bell") {
		ctx.fillStyle = "#D93B36";
		roundRectPath(ctx, -2.5, -21.5 - bob, 16.5, 6.8, 3.2);
		ctx.fill();
		ctx.stroke();
		const bellGrad = getCachedRadialGrad(ctx, "acc-bell-v2", 10.5, -16, 1, 12.5, -13.5, 6.8, [
			[0, "#FFF9C4"],
			[.5, "#FFD94D"],
			[1, "#C48A18"]
		]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = bellGrad;
		ctx.beginPath();
		ctx.arc(12.5, -13.5, 6.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = INK;
		ctx.beginPath();
		ctx.arc(12.5, -12.3 - bob, 1.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillRect(11.9, -12.3 - bob, 1.2, 3.8);
		ctx.fillStyle = "rgba(255,255,255,0.85)";
		ctx.beginPath();
		ctx.arc(10.2, -16.2 - bob, 1.5, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "sleepy") {
		ctx.fillStyle = "#8F7AE6";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		ctx.beginPath();
		ctx.moveTo(0, -35 - bob);
		ctx.quadraticCurveTo(4, -52 - bob, -10, -49 - bob);
		ctx.quadraticCurveTo(-16, -47 - bob, -17, -41 - bob);
		ctx.quadraticCurveTo(-7, -38 - bob, 16, -34.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE875";
		ctx.beginPath();
		ctx.arc(1, -43 - bob, 2, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		roundRectPath(ctx, -1, -39 - bob, 17.5, 5.2, 2.6);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFF9EB";
		ctx.beginPath();
		ctx.arc(-18, -40.5 - bob, 4.4, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "yuzu") {
		ctx.fillStyle = "#FFFFFF";
		roundRectPath(ctx, .5, -42 - bob, 15.5, 6, 2.8);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#90C4D4";
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(2.5, -39 - bob);
		ctx.lineTo(14, -39 - bob);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		const yzGrad = getCachedRadialGrad(ctx, "acc-yuzu-v2", 7, -49, 1, 9, -47.5, 7.6, [
			[0, "#FFEB85"],
			[.55, "#FF9E1F"],
			[1, "#C9540D"]
		]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = yzGrad;
		ctx.beginPath();
		ctx.arc(9, -47.5, 7.4, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#53AD52";
		ctx.beginPath();
		ctx.ellipse(13, -55 - bob, 5.2, 2.5, -.45, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#85D46B";
		ctx.beginPath();
		ctx.ellipse(6, -54.5 - bob, 4, 2, .4, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "sky") {
		const capGrad = getCachedLinearGrad(ctx, "acc-sky-cap-v2", 0, -45, 17, -30, [[0, "#6EB0FF"], [1, "#2253B8"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = capGrad;
		ctx.beginPath();
		ctx.arc(8, -32.5, 12.8, Math.PI * 1.02, Math.PI * 1.96);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFF7DE";
		roundRectPath(ctx, -4.5, -33, 8, 12, 3.6);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFD94D";
		ctx.beginPath();
		ctx.arc(14.5, -35.8, 5.6, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = getCachedLinearGrad(ctx, "acc-sky-glass-v2", 11, -39, 18, -32, [
			[0, "#FFFFFF"],
			[.45, "#9CEEFF"],
			[1, "#319BD1"]
		]);
		ctx.beginPath();
		ctx.arc(14.5, -35.8, 3.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	} else if (skinId === "bamboo") {
		const flutter = Math.sin(time * 9 + walk) * 3;
		ctx.fillStyle = "#3F9E4A";
		ctx.beginPath();
		ctx.moveTo(-2, -35.5 - bob);
		ctx.lineTo(-16, -40 + flutter - bob);
		ctx.lineTo(-13, -31 + flutter - bob);
		ctx.lineTo(-1, -31.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		const bandGrad = getCachedLinearGrad(ctx, "acc-bamboo-v2", 0, -38, 19, -31, [[0, "#78DC6E"], [1, "#2D7333"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = bandGrad;
		roundRectPath(ctx, -1.5, -38, 20.5, 6.2, 2.8);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#B8F27E";
		ctx.beginPath();
		ctx.ellipse(6.5, -42.5 - bob, 5.6, 2.8, -.55, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#7CD65E";
		ctx.beginPath();
		ctx.ellipse(13, -41.8 - bob, 4.6, 2.3, .45, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "cactus") {
		ctx.fillStyle = "#E6463B";
		ctx.beginPath();
		ctx.moveTo(-3, -21 - bob);
		ctx.lineTo(15, -21 - bob);
		ctx.lineTo(6.5, -8.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		const hatGrad = getCachedLinearGrad(ctx, "acc-cactus-hat-v2", -6, -54, 22, -36, [[0, "#F5BD7A"], [1, "#A65B20"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = hatGrad;
		roundRectPath(ctx, -8, -41, 35, 5.8, 2.8);
		ctx.fill();
		ctx.stroke();
		roundRectPath(ctx, 1, -53, 18, 13, 5);
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#E6463B";
		ctx.fillRect(1.5, -44.2 - bob, 17, 3.6);
		ctx.fillStyle = "#FFD94D";
		ctx.fillRect(10.5, -44.6 - bob, 4, 4.4);
		ctx.fillStyle = "#FF6DA6";
		ctx.beginPath();
		ctx.arc(3.5, -52.5 - bob, 3.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFE066";
		ctx.beginPath();
		ctx.arc(3.5, -52.5 - bob, 1.4, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "lava") {
		ctx.fillStyle = "#2B1C1B";
		roundRectPath(ctx, -1, -41 - bob, 19.5, 6.8, 3);
		ctx.fill();
		ctx.stroke();
		const flicker = Math.sin(time * 13) * 2.2;
		ctx.fillStyle = "#FF541C";
		ctx.beginPath();
		ctx.moveTo(1.5, -39.5 - bob);
		ctx.lineTo(4, -55 + flicker - bob);
		ctx.lineTo(8.5, -44.5 - bob);
		ctx.lineTo(12, -60 - flicker - bob);
		ctx.lineTo(16, -43.5 - bob);
		ctx.lineTo(18.5, -51 + flicker - bob);
		ctx.lineTo(17.5, -39.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#FFF07C";
		ctx.beginPath();
		ctx.moveTo(5.5, -39.5 - bob);
		ctx.lineTo(11.5, -52 - flicker * .5 - bob);
		ctx.lineTo(14.8, -39.5 - bob);
		ctx.closePath();
		ctx.fill();
	} else if (skinId === "knight") {
		ctx.fillStyle = "#3B7DF5";
		ctx.beginPath();
		ctx.moveTo(3, -43 - bob);
		ctx.quadraticCurveTo(-11, -60 - bob, 12, -57 - bob);
		ctx.quadraticCurveTo(16, -48 - bob, 10, -42 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		const steelGrad = getCachedLinearGrad(ctx, "acc-knight-steel-v2", -2, -46, 19, -28, [
			[0, "#FFFFFF"],
			[.45, "#BDD3E8"],
			[1, "#586F87"]
		]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = steelGrad;
		ctx.beginPath();
		ctx.arc(8.5, -33, 12.2, Math.PI * 1.04, Math.PI * 1.96);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#475E75";
		roundRectPath(ctx, 11.5, -36 - bob, 10.5, 4.8, 2);
		ctx.fill();
		ctx.stroke();
	} else if (skinId === "king") {
		ctx.fillStyle = "#FFFFFF";
		ctx.beginPath();
		ctx.ellipse(4.5, -16.8 - bob, 10.5, 4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = INK;
		ctx.beginPath();
		ctx.arc(.5, -16.8 - bob, 1.05, 0, Math.PI * 2);
		ctx.arc(6.8, -15.8 - bob, 1.05, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#FFD94D";
		ctx.beginPath();
		ctx.arc(11, -16.2 - bob, 3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		const goldGrad = getCachedLinearGrad(ctx, "acc-king-gold-v2", 0, -56, 18, -38, [
			[0, "#FFF8B8"],
			[.5, "#FFD94D"],
			[1, "#C48A18"]
		]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = goldGrad;
		ctx.beginPath();
		ctx.moveTo(0, -37.5);
		ctx.lineTo(1, -54);
		ctx.lineTo(6, -44);
		ctx.lineTo(10, -57);
		ctx.lineTo(14, -44);
		ctx.lineTo(19, -54);
		ctx.lineTo(19, -37.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#E53E3E";
		ctx.beginPath();
		ctx.arc(10, -42.5 - bob, 2.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#3B82F6";
		ctx.beginPath();
		ctx.arc(4.2, -42 - bob, 1.7, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#22C55E";
		ctx.beginPath();
		ctx.arc(15.5, -42 - bob, 1.7, 0, Math.PI * 2);
		ctx.fill();
	} else if (skinId === "kajtek") {
		ctx.fillStyle = "#4A6E43";
		ctx.beginPath();
		ctx.ellipse(9, -38.5 - bob, 12.5, 5, -.06, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#334F2E";
		ctx.beginPath();
		ctx.moveTo(14, -37 - bob);
		ctx.lineTo(24.5, -35 - bob);
		ctx.lineTo(17, -33.5 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "#FFD94D";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.arc(11.2, -28.6 - bob, 4.8, 0, Math.PI * 2);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(6.5, -29 - bob);
		ctx.lineTo(0, -31 - bob);
		ctx.stroke();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.4;
		const bowGrad = getCachedLinearGrad(ctx, "acc-kajtek-bow-v2", -2, -23, 14, -13, [[0, "#78DC6E"], [1, "#2D7333"]]);
		ctx.save();
		ctx.translate(0, -bob);
		ctx.fillStyle = bowGrad;
		ctx.beginPath();
		ctx.moveTo(6.5, -18);
		ctx.lineTo(-2, -23.5);
		ctx.lineTo(-.5, -12.5);
		ctx.closePath();
		ctx.moveTo(6.5, -18);
		ctx.lineTo(15, -23.5);
		ctx.lineTo(13.5, -12.5);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#FFE066";
		ctx.beginPath();
		ctx.arc(6.5, -18 - bob, 2.8, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else drawNewSkinAccessory(ctx, skinId, bob, time);
	if (options.hatId) drawFunnyHat(ctx, options.hatId, 10, -37.5 - bob, .95, time);
	if (options.activePower === "pineapple") {
		ctx.fillStyle = "#4E9C45";
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(4, -38 - bob);
		ctx.lineTo(2, -49 - bob);
		ctx.lineTo(8, -42 - bob);
		ctx.lineTo(11, -50 - bob);
		ctx.lineTo(14, -42 - bob);
		ctx.lineTo(18, -47 - bob);
		ctx.lineTo(15, -37 - bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	}
	if (options.shieldActive) {
		ctx.fillStyle = "rgba(244, 114, 140, 0.22)";
		ctx.strokeStyle = "#F4728C";
		ctx.lineWidth = 2.8;
		ctx.beginPath();
		ctx.arc(2, -20, 32, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = "rgba(255,255,255,0.75)";
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.arc(2, -20, 27, Math.PI * 1.15, Math.PI * 1.48);
		ctx.stroke();
	}
	ctx.restore();
}
function drawCapybaraPlayer(ctx, player, time, showTag, isTitle, tagSuffix = "G") {
	const cx = player.x + player.w / 2;
	const cy = player.y + player.h;
	ctx.save();
	if (player.invulnTimer > 0 && Math.floor(time * 16) % 2 === 0 && !player.bubble) ctx.globalAlpha = .5;
	if (player.bubble) {
		const floatY = Math.sin(time * 4) * 5;
		drawCapybaraSprite(ctx, player.skin, {
			x: cx,
			y: cy + floatY,
			scale: .72,
			facing: player.facing,
			sleepy: true,
			time
		});
		ctx.fillStyle = "rgba(138, 199, 229, 0.35)";
		ctx.strokeStyle = "#FFF";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.arc(cx, cy - 16 + floatY, 27, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
		if (showTag) {
			const tagBg = player.id === 1 ? "#82BFA8" : "#F07D6C";
			roundRectPath(ctx, cx - 14, cy - 62 + floatY, 28, 17, 6);
			ctx.fillStyle = tagBg;
			ctx.fill();
			ctx.strokeStyle = INK;
			ctx.lineWidth = 2;
			ctx.stroke();
			ctx.fillStyle = INK;
			ctx.font = "700 11px Fredoka, sans-serif";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillText(`${player.id}${tagSuffix}`, cx, cy - 53.5 + floatY);
		}
		ctx.restore();
		return;
	}
	const blinkPhase = (POWER_FLASH_DURATION - player.powerFlashTimer) * 10;
	const flashColor = player.powerFlashTimer > 0 && player.powerFlashColor && Math.floor(blinkPhase) % 2 === 0 ? player.powerFlashColor : null;
	drawCapybaraSprite(ctx, player.skin, {
		x: cx,
		y: cy,
		scale: 1.12,
		facing: player.facing,
		walkPhase: player.grounded ? player.walkDist * .13 : .4,
		sleepy: player.skin === "sleepy" && Math.abs(player.vx) < 20,
		hurt: player.hitFlash > 0,
		flashColor,
		scaleX: player.scaleX,
		scaleY: player.scaleY,
		time,
		activePower: player.activePower,
		shieldActive: player.shieldActive,
		inLava: player.inLava,
		isTitle,
		hatId: player.hatId
	});
	if (player.carrying?.kind === "turnip") drawTurnipShape(ctx, cx, cy - 52, 11);
	if (player.idleTimer > 1.8 && player.skin === "sleepy") {
		const zOff = time * 18 % 24;
		ctx.fillStyle = INK;
		ctx.font = "700 13px Fredoka, sans-serif";
		ctx.globalAlpha = Math.max(0, 1 - zOff / 24);
		ctx.fillText("z", cx + player.facing * 20, cy - 42 - zOff);
		ctx.globalAlpha = 1;
	}
	if (showTag) {
		const tagBg = player.id === 1 ? "#82BFA8" : "#F07D6C";
		roundRectPath(ctx, cx - 14, cy - 68, 28, 17, 6);
		ctx.fillStyle = tagBg;
		ctx.fill();
		ctx.strokeStyle = INK;
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.fillStyle = INK;
		ctx.font = "700 11px Fredoka, sans-serif";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(`${player.id}${tagSuffix}`, cx, cy - 59.5);
	}
	ctx.restore();
}
function drawParticles(ctx, particles) {
	ctx.save();
	for (let i = 0; i < particles.length; i++) {
		const p = particles[i];
		if (!p.active) continue;
		ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
		if (p.shape === "note") {
			ctx.fillStyle = p.color;
			ctx.font = `700 ${Math.round(p.size)}px Fredoka, sans-serif`;
			ctx.fillText("♪", p.x, p.y);
		} else if (p.shape === "puff") {
			ctx.fillStyle = p.color;
			ctx.strokeStyle = INK;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		} else if (p.shape === "ring") {
			ctx.strokeStyle = p.color;
			ctx.lineWidth = 2.6;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
			ctx.stroke();
		} else {
			ctx.fillStyle = p.color;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	ctx.restore();
}
function drawFloatingTexts(ctx, texts) {
	let hasActive = false;
	for (let i = 0; i < texts.length; i++) if (texts[i].active) {
		hasActive = true;
		break;
	}
	if (!hasActive) return;
	ctx.save();
	ctx.font = "700 16px Fredoka, sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.lineWidth = 4;
	ctx.strokeStyle = INK;
	for (let i = 0; i < texts.length; i++) {
		const ft = texts[i];
		if (!ft.active) continue;
		ctx.globalAlpha = Math.max(0, Math.min(1, ft.life / ft.maxLife));
		ctx.strokeText(ft.text, ft.x, ft.y);
		ctx.fillStyle = ft.color;
		ctx.fillText(ft.text, ft.x, ft.y);
	}
	ctx.restore();
}
// src/components/CapybaraFullPreview.tsx
function CapybaraFullPreview({ skin, width = 160, height = 128, scale = 1.9, locked = false }) {
	const canvasRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
		canvas.width = Math.round(width * dpr);
		canvas.height = Math.round(height * dpr);
		let raf = 0;
		let lastDraw = 0;
		const start = performance.now();
		const draw = (now) => {
			if (lastDraw === 0 || now - lastDraw >= 32) {
				lastDraw = now;
				const t = (now - start) / 1e3;
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, width, height);
				ctx.fillStyle = "rgba(44, 26, 18, 0.14)";
				ctx.beginPath();
				ctx.ellipse(width * .5, height - 16, 42, 7, 0, 0, Math.PI * 2);
				ctx.fill();
				drawCapybaraSprite(ctx, skin, {
					x: width * .49,
					y: height - 16,
					scale,
					facing: 1,
					walkPhase: locked ? 0 : t * 4.5,
					time: locked ? 0 : t,
					isTitle: true
				});
			}
			if (!locked) raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [
		skin,
		width,
		height,
		scale,
		locked
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
		ref: canvasRef,
		style: {
			width: `${width}px`,
			height: `${height}px`
		},
		className: `block ${locked ? "grayscale opacity-55" : ""}`,
		"aria-hidden": "true"
	});
}
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = import_react.useState(null);
	const [isInstalled, setIsInstalled] = import_react.useState(false);
	const [isIOS, setIsIOS] = import_react.useState(false);
	const [isAndroid, setIsAndroid] = import_react.useState(false);
	import_react.useEffect(() => {
		const standaloneQuery = window.matchMedia("(display-mode: standalone)");
		const fullscreenQuery = window.matchMedia("(display-mode: fullscreen)");
		const isNative = Capacitor.isNativePlatform();
		const syncInstalled = () => {
			setIsInstalled(isNative || standaloneQuery.matches || fullscreenQuery.matches || window.navigator.standalone === true);
		};
		syncInstalled();
		const ua = window.navigator.userAgent.toLowerCase();
		const isModernIPad = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
		setIsIOS(/iphone|ipad|ipod/.test(ua) || isModernIPad);
		setIsAndroid(/android/.test(ua));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		standaloneQuery.addEventListener?.("change", syncInstalled);
		fullscreenQuery.addEventListener?.("change", syncInstalled);
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			standaloneQuery.removeEventListener?.("change", syncInstalled);
			fullscreenQuery.removeEventListener?.("change", syncInstalled);
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		try {
			await deferredPrompt.prompt();
			const { outcome } = await deferredPrompt.userChoice;
			if (outcome === "accepted") {
				setIsInstalled(true);
				setDeferredPrompt(null);
				return true;
			}
			return false;
		} catch {
			setDeferredPrompt(null);
			return false;
		}
	};
	return {
		isInstallable: !!deferredPrompt,
		isInstalled,
		isIOS,
		isAndroid,
		install
	};
}
// src/components/PWAInstallButton.tsx
function AndroidLogo({ size = 18 }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: "shrink-0",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M7.2 7.4L5.6 4.7a.55.55 0 0 1 .95-.55l1.65 2.86A8.1 8.1 0 0 1 12 6.1c1.35 0 2.63.32 3.8.91l1.65-2.86a.55.55 0 1 1 .95.55l-1.6 2.7c2.05 1.32 3.45 3.48 3.66 6.02H3.54c.21-2.54 1.61-4.7 3.66-6.02ZM9 10.6a.95.95 0 1 0 0-1.9.95.95 0 0 0 0 1.9Zm6 0a.95.95 0 1 0 0-1.9.95.95 0 0 0 0 1.9ZM4.5 14.6h15v2.2a2.2 2.2 0 0 1-2.2 2.2H6.7a2.2 2.2 0 0 1-2.2-2.2v-2.2Z",
			fill: "#A4C639"
		})
	});
}
function AppleLogo({ size = 17, color = "#FFFFFF" }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: "shrink-0",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M16.36 12.68c.02 2.23 1.96 2.97 1.98 2.98-.02.05-.31 1.06-1.02 2.1-.61.89-1.25 1.78-2.25 1.8-.98.02-1.3-.58-2.42-.58-1.13 0-1.48.56-2.41.6-.96.03-1.7-.96-2.32-1.85-1.27-1.84-2.24-5.19-.94-7.46.65-1.13 1.81-1.84 3.07-1.86.95-.02 1.85.64 2.43.64.58 0 1.67-.79 2.81-.67.48.02 1.83.19 2.7 1.46-.07.04-1.61.94-1.63 2.94Zm-1.86-5.53c.51-.62.86-1.48.77-2.35-.74.03-1.64.49-2.17 1.11-.47.55-.89 1.43-.78 2.27.83.06 1.67-.42 2.18-1.03Z",
			fill: color
		})
	});
}
function PWAInstallButton({ lang }) {
	const t = UI_TEXT[lang];
	const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
	const [showGuide, setShowGuide] = import_react.useState(false);
	const [guideTab, setGuideTab] = import_react.useState("android");
	const [isMacLike, setIsMacLike] = import_react.useState(false);
	import_react.useEffect(() => {
		if (typeof navigator !== "undefined") {
			const ua = navigator.userAgent.toLowerCase();
			setIsMacLike(/macintosh|mac os x/.test(ua));
		}
	}, []);
	const showAppleIcon = isIOS || isMacLike && !isAndroid;
	import_react.useEffect(() => {
		if (showGuide) setGuideTab(showAppleIcon ? "ios" : "android");
	}, [showGuide, showAppleIcon]);
	if (isInstalled) return null;
	const label = isInstallable ? t.pwa.install : showAppleIcon ? t.pwa.iosBtn : t.pwa.androidBtn;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		onClick: () => {
			if (isInstallable) install();
			else setShowGuide(true);
		},
		title: label,
		"aria-label": label,
		"data-testid": "platform-install-btn",
		className: `w-9 h-9 [@media(max-height:520px)]:w-8 [@media(max-height:520px)]:h-8 rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/92 border ${isInstallable ? "border-[#72EFDD]/60" : "border-[#FFF3C4]/35"} shadow-[0_4px_14px_rgba(0,0,0,0.4)] cursor-pointer flex items-center justify-center transition-transform active:scale-95`,
		children: showAppleIcon ? /* @__PURE__ */ import_jsx_runtime.jsx(AppleLogo, { size: 17 }) : /* @__PURE__ */ import_jsx_runtime.jsx(AndroidLogo, { size: 19 })
	}), showGuide && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#2C1A12]/50 pointer-events-auto",
		onClick: () => setShowGuide(false),
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t.pwa.dialogAria,
			className: "card-ink rounded-3xl w-full max-w-[380px] p-5 flex flex-col gap-3 text-left",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [guideTab === "ios" ? /* @__PURE__ */ import_jsx_runtime.jsx(AppleLogo, {
							size: 20,
							color: "#2C1A12"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx(AndroidLogo, { size: 22 }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-display text-lg font-bold text-[#2C1A12]",
							children: guideTab === "ios" ? t.pwa.iosTitle : t.pwa.androidTitle
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setShowGuide(false),
						"aria-label": t.pwa.close,
						className: "w-8 h-8 rounded-lg bg-[#F2E4B3] border-2 border-[#2C1A12] flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EADBA8] border-2 border-[#2C1A12]/20",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setGuideTab("android"),
						className: `flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors ${guideTab === "android" ? "bg-[#2C1A12] text-[#A4C639]" : "text-[#2C1A12]/75 hover:bg-[#F5E8BF]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(AndroidLogo, { size: 15 }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Android" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setGuideTab("ios"),
						className: `flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors ${guideTab === "ios" ? "bg-[#2C1A12] text-white" : "text-[#2C1A12]/75 hover:bg-[#F5E8BF]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(AppleLogo, {
							size: 14,
							color: guideTab === "ios" ? "#FFFFFF" : "#2C1A12"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "iOS" })]
					})]
				}),
				guideTab === "ios" ? /* @__PURE__ */ import_jsx_runtime.jsxs("ol", {
					className: "text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
							t.pwa.iosStep1Before,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: t.pwa.iosStep1Strong }),
							t.pwa.iosStep1After
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
							t.pwa.iosStep2Before,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: t.pwa.iosStep2Strong }),
							t.pwa.iosStep2After
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
							t.pwa.iosStep3Before,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: t.pwa.iosStep3Strong }),
							t.pwa.iosStep3After
						] })
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("ol", {
					className: "text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
							t.pwa.androidStep1Before,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "⋮" }),
							t.pwa.androidStep1After
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
							t.pwa.androidStep2Before,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: t.pwa.androidStep2Strong1 }),
							t.pwa.androidStep2Mid,
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: t.pwa.androidStep2Strong2 }),
							t.pwa.androidStep2After
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: isAndroid ? t.pwa.androidStep3Mobile : t.pwa.androidStep3Desktop })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setShowGuide(false),
					className: "btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2 font-display text-base font-bold text-[#2C1A12] cursor-pointer",
					children: t.pwa.understood
				})
			]
		})
	})] });
}
// src/components/AtlasMaps.tsx
function CompassRose({ x = 46, y = 142, color = "#F5DFAA", stroke = "#2C1A12" }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
		transform: `translate(${x},${y})`,
		opacity: "0.88",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "0",
				cy: "0",
				r: "20",
				fill: "none",
				stroke: color,
				strokeWidth: "1.2",
				opacity: "0.7"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "0",
				cy: "0",
				r: "16",
				fill: "none",
				stroke: color,
				strokeWidth: "0.9",
				strokeDasharray: "2 2.5",
				opacity: "0.65"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "0,-22 4.5,-4.5 22,0 4.5,4.5 0,22 -4.5,4.5 -22,0 -4.5,-4.5",
				fill: stroke,
				opacity: "0.55"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "0,-19 3.6,-3.6 0,0",
				fill: color
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "0,-19 -3.6,-3.6 0,0",
				fill: color,
				opacity: "0.58"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "19,0 3.6,3.6 0,0",
				fill: color
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "19,0 3.6,-3.6 0,0",
				fill: color,
				opacity: "0.58"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "0,19 -3.6,3.6 0,0",
				fill: color
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "0,19 3.6,3.6 0,0",
				fill: color,
				opacity: "0.58"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "-19,0 -3.6,-3.6 0,0",
				fill: color
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "-19,0 -3.6,3.6 0,0",
				fill: color,
				opacity: "0.58"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "0",
				cy: "0",
				r: "2.8",
				fill: color,
				stroke,
				strokeWidth: "1"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: "0",
				y: "-24",
				textAnchor: "middle",
				fontSize: "6.8",
				fontWeight: "700",
				fill: color,
				fontFamily: "serif",
				children: "N"
			})
		]
	});
}
function MapBorderFrame({ color = "#F2DCAA" }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
		pointerEvents: "none",
		opacity: "0.55",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "6",
				y: "6",
				width: "388",
				height: "168",
				rx: "6",
				fill: "none",
				stroke: color,
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "9.5",
				y: "9.5",
				width: "381",
				height: "161",
				rx: "4",
				fill: "none",
				stroke: color,
				strokeWidth: "0.7",
				strokeDasharray: "6 4"
			}),
			[
				[6, 6],
				[394, 6],
				[6, 174],
				[394, 174]
			].map(([cx, cy], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx,
				cy,
				r: "3",
				fill: color
			}, i))
		]
	});
}
/**
* Hand-crafted top-down cartographic overworld SVG maps for worlds without
* a raster chart_* image (4: sky, 5: night, 8: factory, 9: crystal, 10: space).
*/
function CartographicAtlasSvg({ worldId, theme }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 400 180",
		preserveAspectRatio: "xMidYMid slice",
		className: "absolute inset-0 w-full h-full",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: `atlasVignette-${worldId}`,
					cx: "50%",
					cy: "50%",
					r: "70%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "68%",
						stopColor: "rgba(0,0,0,0)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "rgba(16,10,6,0.22)"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "skySea",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#8FD0F7"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#65ACE8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#B8E4FA"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: "nightVellum",
					cx: "56%",
					cy: "46%",
					r: "68%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#2E3B75"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "70%",
							stopColor: "#1B224D"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#111533"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: "factoryParchment",
					cx: "50%",
					cy: "50%",
					r: "72%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#C9A26B"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "68%",
							stopColor: "#966A3E"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#5C3B22"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: "crystalCavern",
					cx: "58%",
					cy: "42%",
					r: "70%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#4F2487"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "62%",
							stopColor: "#2B1252"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#16082E"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: "spaceChart",
					cx: "62%",
					cy: "38%",
					r: "75%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#1F2B6B"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "60%",
							stopColor: "#0E143B"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#070A21"
						})
					]
				})
			] }),
			theme === "sky" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "0",
					y: "0",
					width: "400",
					height: "180",
					fill: "url(#skySea)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "rgba(255,255,255,0.28)",
					strokeWidth: "0.9",
					strokeDasharray: "4 5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M-10 42 Q180 18 410 46" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M-10 96 Q200 72 410 98" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M-10 148 Q200 124 410 148" })
					]
				}),
				[
					[
						42,
						34,
						24
					],
					[
						64,
						30,
						18
					],
					[
						156,
						26,
						22
					],
					[
						244,
						152,
						26
					],
					[
						274,
						148,
						19
					],
					[
						362,
						134,
						24
					],
					[
						116,
						154,
						20
					],
					[
						34,
						92,
						17
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "rgba(255,255,255,0.46)"
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "#FFFDF5",
					strokeWidth: "1.4",
					strokeLinecap: "round",
					opacity: "0.65",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M98 48 C118 40, 132 54, 142 46" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M294 128 C312 120, 326 132, 336 122" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M168 144 C188 136, 198 148, 212 140" })
					]
				}),
				[
					{
						x: 56,
						y: 126,
						rx: 32,
						ry: 20
					},
					{
						x: 132,
						y: 84,
						rx: 34,
						ry: 21
					},
					{
						x: 204,
						y: 122,
						rx: 30,
						ry: 19
					},
					{
						x: 274,
						y: 84,
						rx: 28,
						ry: 18
					},
					{
						x: 344,
						y: 64,
						rx: 40,
						ry: 24
					}
				].map((isl, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						cx: isl.x,
						cy: isl.y + 7,
						rx: isl.rx + 4,
						ry: isl.ry * .72,
						fill: "#FFFDF5",
						stroke: "#365E8A",
						strokeWidth: "1.5"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						cx: isl.x - 10,
						cy: isl.y + 11,
						rx: isl.rx * .5,
						ry: 9,
						fill: "#E6F3FF"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						cx: isl.x,
						cy: isl.y + 2,
						rx: isl.rx,
						ry: isl.ry,
						fill: "#C49A6C",
						stroke: "#2C1A12",
						strokeWidth: "1.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						cx: isl.x,
						cy: isl.y - 1.5,
						rx: isl.rx - 2,
						ry: isl.ry - 3.5,
						fill: "#88D96C",
						stroke: "#2F6F28",
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						cx: isl.x - 6,
						cy: isl.y - 5,
						rx: isl.rx * .45,
						ry: isl.ry * .35,
						fill: "#B8F092",
						opacity: "0.7"
					})
				] }, idx)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "#8C5A2B",
					strokeWidth: "4.5",
					strokeLinecap: "round",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M84 114 Q98 92 108 94" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M158 94 Q172 114 182 116" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M228 112 Q242 92 254 92" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M298 78 Q312 68 320 68" })
					]
				}),
				[
					[40, 118],
					[48, 112],
					[116, 76],
					[190, 116],
					[262, 76]
				].map(([tx, ty], i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: tx,
					cy: ty,
					r: "4.5",
					fill: "#469E3C",
					stroke: "#2C1A12",
					strokeWidth: "1"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: tx - 1.2,
					cy: ty - 1.2,
					r: "1.8",
					fill: "#A0EA7C"
				})] }, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(342, 46)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-18",
							y: "-2",
							width: "36",
							height: "16",
							rx: "2",
							fill: "#FFFDF5",
							stroke: "#2C1A12",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-22",
							y: "-12",
							width: "10",
							height: "26",
							fill: "#E9F2FC",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "12",
							y: "-12",
							width: "10",
							height: "26",
							fill: "#E9F2FC",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-7",
							y: "-20",
							width: "14",
							height: "28",
							fill: "#FFFDF5",
							stroke: "#2C1A12",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-24,-12 -17,-25 -10,-12",
							fill: "#4E9AF1",
							stroke: "#2C1A12",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "10,-12 17,-25 24,-12",
							fill: "#4E9AF1",
							stroke: "#2C1A12",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-9,-20 0,-34 9,-20",
							fill: "#F7C948",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M0 -34 L0 -41 L8 -38 L0 -35",
							fill: "#F07D6C",
							stroke: "#2C1A12",
							strokeWidth: "1"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(CompassRose, {
					x: 46,
					y: 146,
					color: "#FFF8DE",
					stroke: "#27476E"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(MapBorderFrame, { color: "#FFF5D6" })
			] }),
			theme === "night" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "0",
					y: "0",
					width: "400",
					height: "180",
					fill: "url(#nightVellum)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: "rgba(220,230,255,0.16)",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "90",
							x2: "400",
							y2: "90"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "200",
							y1: "0",
							x2: "200",
							y2: "180"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "200",
							cy: "90",
							r: "68",
							fill: "none",
							strokeDasharray: "3 5"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "48",
					cy: "36",
					r: "16",
					fill: "#FFE899",
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "54",
					cy: "31",
					r: "14",
					fill: "#1E2754"
				}),
				[
					[
						92,
						22,
						1.5
					],
					[
						136,
						36,
						1.8
					],
					[
						182,
						18,
						1.3
					],
					[
						228,
						30,
						1.7
					],
					[
						274,
						20,
						1.4
					],
					[
						380,
						148,
						1.5
					],
					[
						148,
						158,
						1.6
					],
					[
						308,
						152,
						1.8
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "#FFF5C2",
					opacity: "0.85"
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 134 C24 92, 76 58, 134 56 C188 54, 232 68, 266 50 C306 28, 376 34, 384 74 C390 112, 342 134, 290 132 C240 130, 198 158, 140 152 C78 146, 12 162, 18 134 Z",
					fill: "#2E3B6E",
					stroke: "#0F1430",
					strokeWidth: "2.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M36 126 C46 98, 92 70, 138 68 C184 66, 228 80, 272 60 C310 42, 364 46, 368 78 C372 104, 326 118, 280 116 C228 114, 188 140, 138 136 C86 132, 30 144, 36 126 Z",
					fill: "#3D4C87",
					stroke: "#6C82CC",
					strokeWidth: "1",
					opacity: "0.78"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "144",
					cy: "120",
					rx: "28",
					ry: "14",
					fill: "#1E517A",
					stroke: "#7BA4E8",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M132 117 Q144 114 156 117",
					stroke: "#A8D0FF",
					strokeWidth: "1",
					fill: "none",
					opacity: "0.65"
				}),
				[
					[72, 92],
					[84, 86],
					[94, 96],
					[166, 86],
					[178, 82],
					[188, 92],
					[236, 108],
					[248, 114],
					[262, 104],
					[296, 98],
					[312, 104]
				].map(([tx, ty], i) => /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: `${tx},${ty - 10} ${tx - 5},${ty + 2} ${tx + 5},${ty + 2}`,
					fill: "#192145",
					stroke: "#0B0F26",
					strokeWidth: "0.9"
				}, i)),
				[
					[62, 118],
					[116, 78],
					[198, 114],
					[268, 78]
				].map(([lx, ly], i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: lx,
						cy: ly,
						r: "8",
						fill: "#FFB703",
						opacity: "0.22"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
						x: lx - 3,
						y: ly - 3,
						width: "6",
						height: "5",
						fill: "#1E1826",
						stroke: "#2C1A12",
						strokeWidth: "0.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: lx,
						cy: ly,
						r: "1.4",
						fill: "#FFE066"
					})
				] }, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(344, 52)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-18",
							y: "-4",
							width: "36",
							height: "20",
							fill: "#2A2442",
							stroke: "#0D0A1A",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-21",
							y: "-14",
							width: "9",
							height: "30",
							fill: "#211C38",
							stroke: "#0D0A1A",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "12",
							y: "-14",
							width: "9",
							height: "30",
							fill: "#211C38",
							stroke: "#0D0A1A",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-6",
							y: "-22",
							width: "12",
							height: "30",
							fill: "#322B4D",
							stroke: "#0D0A1A",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-23,-14 -16.5,-28 -10,-14",
							fill: "#5A2A5E",
							stroke: "#0D0A1A",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "10,-14 16.5,-28 23,-14",
							fill: "#5A2A5E",
							stroke: "#0D0A1A",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-8,-22 0,-38 8,-22",
							fill: "#7B2F68",
							stroke: "#0D0A1A",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-2",
							y: "-12",
							width: "4",
							height: "6",
							rx: "1.5",
							fill: "#FFE066"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-18",
							y: "-4",
							width: "3",
							height: "5",
							rx: "1",
							fill: "#FFE066"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "15",
							y: "-4",
							width: "3",
							height: "5",
							rx: "1",
							fill: "#FFE066"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(CompassRose, {
					x: 46,
					y: 146,
					color: "#E6DCFF",
					stroke: "#111533"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(MapBorderFrame, { color: "#B9C8FF" })
			] }),
			theme === "factory" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "0",
					y: "0",
					width: "400",
					height: "180",
					fill: "url(#factoryParchment)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: "rgba(44,26,18,0.16)",
					strokeWidth: "0.7",
					children: [[
						40,
						80,
						120,
						160,
						200,
						240,
						280,
						320,
						360
					].map((gx) => /* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: gx,
						y1: "0",
						x2: gx,
						y2: "180"
					}, gx)), [
						36,
						72,
						108,
						144
					].map((gy) => /* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: "0",
						y1: gy,
						x2: "400",
						y2: gy
					}, gy))]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M170 -5 C160 40, 198 66, 178 106 C160 140, 206 164, 194 190",
					fill: "none",
					stroke: "#3B5C66",
					strokeWidth: "20"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M170 -5 C160 40, 198 66, 178 106 C160 140, 206 164, 194 190",
					fill: "none",
					stroke: "#6AA3B0",
					strokeWidth: "12",
					opacity: "0.45"
				}),
				[
					{
						cx: 88,
						cy: 76,
						r: 30,
						fill: "#B87B32"
					},
					{
						cx: 136,
						cy: 118,
						r: 22,
						fill: "#D99E48"
					},
					{
						cx: 256,
						cy: 122,
						r: 28,
						fill: "#A86E2D"
					},
					{
						cx: 308,
						cy: 96,
						r: 20,
						fill: "#D99E48"
					}
				].map((g, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: g.cx,
						cy: g.cy,
						r: g.r,
						fill: g.fill,
						stroke: "#2C1A12",
						strokeWidth: "5.5",
						strokeDasharray: "7 5",
						opacity: "0.72"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: g.cx,
						cy: g.cy,
						r: g.r * .62,
						fill: "#704B28",
						stroke: "#2C1A12",
						strokeWidth: "1.6",
						opacity: "0.85"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: g.cx,
						cy: g.cy,
						r: g.r * .28,
						fill: "#FFE08A",
						stroke: "#2C1A12",
						strokeWidth: "1.4"
					})
				] }, i)),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "160",
					y: "96",
					width: "44",
					height: "14",
					rx: "2",
					fill: "#5C4030",
					stroke: "#2C1A12",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "164",
					y1: "100",
					x2: "200",
					y2: "100",
					stroke: "#FFE08A",
					strokeWidth: "1.5",
					strokeDasharray: "4 3"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "164",
					y1: "106",
					x2: "200",
					y2: "106",
					stroke: "#FFE08A",
					strokeWidth: "1.5",
					strokeDasharray: "4 3"
				}),
				[
					[52, 114],
					[128, 70],
					[272, 74]
				].map(([fx, fy], i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: `translate(${fx},${fy})`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-12",
							y: "-6",
							width: "24",
							height: "14",
							fill: "#6E4432",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-9",
							y: "-14",
							width: "5",
							height: "9",
							fill: "#3B251E",
							stroke: "#2C1A12",
							strokeWidth: "1.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "-6",
							cy: "-20",
							r: "4",
							fill: "#FFF3DC",
							opacity: "0.45"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-4",
							y: "-2",
							width: "4",
							height: "5",
							fill: "#FFD166"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "3",
							y: "-2",
							width: "4",
							height: "5",
							fill: "#FFD166"
						})
					]
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(342, 54)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-22",
							y: "-6",
							width: "44",
							height: "22",
							fill: "#593524",
							stroke: "#2C1A12",
							strokeWidth: "1.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-16",
							y: "-26",
							width: "9",
							height: "24",
							fill: "#3B241A",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "8",
							y: "-22",
							width: "8",
							height: "20",
							fill: "#3B241A",
							stroke: "#2C1A12",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "-12",
							r: "11",
							fill: "#F2B84B",
							stroke: "#2C1A12",
							strokeWidth: "1.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "-12",
							r: "7",
							fill: "#FFF5D6",
							stroke: "#2C1A12",
							strokeWidth: "1.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "-12",
							x2: "0",
							y2: "-17",
							stroke: "#2C1A12",
							strokeWidth: "1.5",
							strokeLinecap: "round"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "-12",
							x2: "4",
							y2: "-11",
							stroke: "#2C1A12",
							strokeWidth: "1.4",
							strokeLinecap: "round"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "-12",
							cy: "-32",
							r: "5",
							fill: "#FFF3DC",
							opacity: "0.52"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "-5",
							cy: "-39",
							r: "7",
							fill: "#FFF3DC",
							opacity: "0.38"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(CompassRose, {
					x: 46,
					y: 146,
					color: "#FFF0C4",
					stroke: "#2C1A12"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(MapBorderFrame, { color: "#FFE49E" })
			] }),
			theme === "crystal" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "0",
					y: "0",
					width: "400",
					height: "180",
					fill: "url(#crystalCavern)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "#C77DFF",
					strokeWidth: "1",
					opacity: "0.28",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "200",
							cy: "96",
							rx: "184",
							ry: "82"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "204",
							cy: "94",
							rx: "154",
							ry: "66"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "212",
							cy: "92",
							rx: "116",
							ry: "48",
							strokeDasharray: "5 4"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M84 114 C96 86, 152 84, 178 106 C198 124, 166 150, 128 144 C94 138, 72 138, 84 114 Z",
					fill: "#1D788F",
					stroke: "#72EFDD",
					strokeWidth: "1.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "132",
					cy: "116",
					rx: "22",
					ry: "8",
					fill: "#80FFDB",
					opacity: "0.24"
				}),
				[
					{
						x: 40,
						y: 72,
						s: 1,
						c: "#E0AAFF"
					},
					{
						x: 86,
						y: 44,
						s: .9,
						c: "#72EFDD"
					},
					{
						x: 184,
						y: 48,
						s: 1.1,
						c: "#FF8AD4"
					},
					{
						x: 256,
						y: 136,
						s: 1.15,
						c: "#C77DFF"
					},
					{
						x: 316,
						y: 142,
						s: .85,
						c: "#72EFDD"
					},
					{
						x: 368,
						y: 112,
						s: .95,
						c: "#E0AAFF"
					},
					{
						x: 36,
						y: 122,
						s: .85,
						c: "#FF8AD4"
					}
				].map((cr, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: `translate(${cr.x},${cr.y}) scale(${cr.s})`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-8,10 -12,-6 -4,-10 2,10",
							fill: cr.c,
							stroke: "#1B0A33",
							strokeWidth: "1.3",
							opacity: "0.88"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "0,12 0,-18 8,-10 6,12",
							fill: cr.c,
							stroke: "#1B0A33",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "0,-18 4,-10 2,12 0,12",
							fill: "#FFFFFF",
							opacity: "0.38"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "5,10 12,-4 15,2 9,10",
							fill: cr.c,
							stroke: "#1B0A33",
							strokeWidth: "1.2",
							opacity: "0.82"
						})
					]
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(342, 54)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "-6",
							r: "32",
							fill: "#C77DFF",
							opacity: "0.22"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-20,16 -12,-14 -4,16",
							fill: "#9D4EDD",
							stroke: "#16082E",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "4,16 12,-14 20,16",
							fill: "#9D4EDD",
							stroke: "#16082E",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "-11,16 0,-32 11,16",
							fill: "#F3C4FB",
							stroke: "#16082E",
							strokeWidth: "1.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "0,-32 11,16 2,16",
							fill: "#C77DFF",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "-35",
							r: "4",
							fill: "#FFFFFF"
						})
					]
				}),
				[
					[118, 62],
					[156, 32],
					[224, 72],
					[278, 36],
					[308, 64],
					[198, 152]
				].map(([sx, sy], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: sx,
					cy: sy,
					r: "2",
					fill: "#FFF0FF",
					opacity: "0.85"
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsx(CompassRose, {
					x: 46,
					y: 146,
					color: "#F3C4FB",
					stroke: "#16082E"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(MapBorderFrame, { color: "#D8A7FF" })
			] }),
			theme === "space" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "0",
					y: "0",
					width: "400",
					height: "180",
					fill: "url(#spaceChart)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "140",
					cy: "82",
					rx: "120",
					ry: "44",
					transform: "rotate(-14 140 82)",
					fill: "#7B2CBF",
					opacity: "0.24"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "290",
					cy: "96",
					rx: "108",
					ry: "40",
					transform: "rotate(18 290 96)",
					fill: "#2EC4B6",
					opacity: "0.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "rgba(128,255,219,0.25)",
					strokeWidth: "0.95",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "344",
							cy: "64",
							rx: "88",
							ry: "42"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "344",
							cy: "64",
							rx: "156",
							ry: "76",
							strokeDasharray: "4 6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "344",
							cy: "64",
							rx: "236",
							ry: "118",
							strokeDasharray: "2 5"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: "rgba(255,235,165,0.26)",
					strokeWidth: "0.8",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("polyline", {
						points: "28,36 74,24 114,52 162,26",
						fill: "none"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("polyline", {
						points: "222,148 268,132 308,154 358,138",
						fill: "none"
					})]
				}),
				[
					[
						28,
						36,
						1.8
					],
					[
						74,
						24,
						1.5
					],
					[
						114,
						52,
						2
					],
					[
						162,
						26,
						1.6
					],
					[
						208,
						22,
						1.8
					],
					[
						262,
						42,
						1.3
					],
					[
						222,
						148,
						1.7
					],
					[
						268,
						132,
						2
					],
					[
						308,
						154,
						1.5
					],
					[
						358,
						138,
						1.9
					],
					[
						382,
						34,
						1.6
					],
					[
						88,
						156,
						1.4
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "#FFFFFF",
					opacity: "0.9"
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(86, 48)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "0",
							cy: "0",
							rx: "34",
							ry: "8.5",
							transform: "rotate(-18)",
							fill: "none",
							stroke: "#64DFDF",
							strokeWidth: "4.2",
							opacity: "0.7"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "17",
							fill: "#5390D9",
							stroke: "#0B1130",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M-15 -4 Q0 -1 15 -6",
							stroke: "#80FFDB",
							strokeWidth: "3.2",
							fill: "none",
							opacity: "0.55"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M-14 6 Q0 9 14 4",
							stroke: "#B583FF",
							strokeWidth: "2.6",
							fill: "none",
							opacity: "0.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M-32 10 A34 8.5 -18 0 0 32 -10",
							fill: "none",
							stroke: "#9BF6EE",
							strokeWidth: "2.2",
							opacity: "0.88"
						})
					]
				}),
				[
					{
						x: 56,
						y: 126,
						r: 17,
						col: "#5E6899"
					},
					{
						x: 132,
						y: 86,
						r: 18,
						col: "#6974A8"
					},
					{
						x: 204,
						y: 122,
						r: 16,
						col: "#5A6494"
					},
					{
						x: 274,
						y: 84,
						r: 15,
						col: "#7480B5"
					}
				].map((m, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: m.x,
						cy: m.y,
						r: m.r,
						fill: m.col,
						stroke: "#111633",
						strokeWidth: "1.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: m.x - 4,
						cy: m.y - 4,
						r: m.r * .45,
						fill: "#8FA0D9",
						opacity: "0.45"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: m.x + 5,
						cy: m.y + 4,
						r: 3.5,
						fill: "#363E69"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: m.x - 6,
						cy: m.y + 5,
						r: "2.2",
						fill: "#363E69"
					})
				] }, i)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(342, 62)",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "28",
							fill: "#64DFDF",
							opacity: "0.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-32",
							y: "-3",
							width: "64",
							height: "6",
							rx: "2",
							fill: "#9BF6EE",
							stroke: "#0B1130",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "-29",
							y: "-9",
							width: "12",
							height: "18",
							rx: "1.5",
							fill: "#4361EE",
							stroke: "#0B1130",
							strokeWidth: "1.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "17",
							y: "-9",
							width: "12",
							height: "18",
							rx: "1.5",
							fill: "#4361EE",
							stroke: "#0B1130",
							strokeWidth: "1.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "15",
							fill: "#CBD5F5",
							stroke: "#0B1130",
							strokeWidth: "1.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "-1",
							r: "9",
							fill: "#64DFDF",
							stroke: "#0B1130",
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "-3",
							cy: "-4",
							r: "3",
							fill: "#FFFFFF",
							opacity: "0.7"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(CompassRose, {
					x: 46,
					y: 146,
					color: "#9BF6EE",
					stroke: "#070A21"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(MapBorderFrame, { color: "#80FFDB" })
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "0",
				y: "0",
				width: "400",
				height: "180",
				fill: `url(#atlasVignette-${worldId})`,
				pointerEvents: "none"
			})
		]
	});
}
/**
* Rich scenic full-bleed SVG backdrop for worlds 7–10 (ocean, factory, crystal, space)
* whose painted horizon images are not on disk, ensuring zero broken <img> tags.
*/
function TitleBackdropFallback({ theme }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 1280 720",
		preserveAspectRatio: "xMidYMid slice",
		className: "w-full h-full",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "bgOcean",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#083B5E"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "48%",
							stopColor: "#137C94"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#052638"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "bgFactory",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#2B1612"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "56%",
							stopColor: "#944B24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#2E1B14"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "bgCrystal",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#180930"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#4F2185"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#1A0B33"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "bgSpace",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#06081A"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#1A225C"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#0C1030"
						})
					]
				})
			] }),
			theme === "ocean" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					width: "1280",
					height: "720",
					fill: "url(#bgOcean)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "180,0 380,0 160,720 -20,720",
					fill: "rgba(180,250,255,0.09)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "560,0 790,0 600,720 350,720",
					fill: "rgba(180,250,255,0.07)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "940,0 1120,0 1050,720 820,720",
					fill: "rgba(180,250,255,0.08)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 470 Q240 380 490 480 Q780 390 1040 470 Q1170 420 1280 460 L1280 720 L0 720 Z",
					fill: "#0B5063"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 560 Q320 490 660 570 Q980 490 1280 550 L1280 720 L0 720 Z",
					fill: "#073442"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M120 640 Q90 540 60 500 M120 640 Q130 520 140 485 M120 640 Q160 550 190 515",
					stroke: "#FF758F",
					strokeWidth: "22",
					strokeLinecap: "round",
					fill: "none",
					opacity: "0.45"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M1110 650 Q1070 540 1040 500 M1110 650 Q1125 510 1135 470 M1110 650 Q1165 550 1200 515",
					stroke: "#FFB703",
					strokeWidth: "20",
					strokeLinecap: "round",
					fill: "none",
					opacity: "0.4"
				}),
				[
					[
						210,
						220,
						12
					],
					[
						250,
						150,
						7
					],
					[
						880,
						180,
						11
					],
					[
						930,
						120,
						6
					],
					[
						620,
						280,
						9
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "rgba(255,255,255,0.18)",
					stroke: "rgba(255,255,255,0.38)",
					strokeWidth: "2"
				}, i))
			] }),
			theme === "factory" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					width: "1280",
					height: "720",
					fill: "url(#bgFactory)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: "none",
					stroke: "#E09F3E",
					strokeWidth: "22",
					strokeDasharray: "34 18",
					opacity: "0.24",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "240",
						cy: "360",
						r: "140"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "1060",
						cy: "310",
						r: "165"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "80",
					y: "210",
					width: "90",
					height: "360",
					fill: "#21120E",
					opacity: "0.7"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "1080",
					y: "160",
					width: "110",
					height: "410",
					fill: "#1F100C",
					opacity: "0.72"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "125",
					cy: "145",
					r: "56",
					fill: "rgba(255,230,190,0.12)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "1135",
					cy: "105",
					r: "64",
					fill: "rgba(255,230,190,0.1)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 500 L220 430 L480 510 L760 410 L1020 490 L1280 420 L1280 720 L0 720 Z",
					fill: "#3B231B"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 580 Q320 530 680 595 Q1000 530 1280 575 L1280 720 L0 720 Z",
					fill: "#241510"
				})
			] }),
			theme === "crystal" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					width: "1280",
					height: "720",
					fill: "url(#bgCrystal)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "80,720 170,220 260,720",
					fill: "#9D4EDD",
					opacity: "0.45"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "170,220 260,720 205,720",
					fill: "#F3C4FB",
					opacity: "0.28"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "940,720 1050,150 1160,720",
					fill: "#7B2CBF",
					opacity: "0.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "1050,150 1160,720 1095,720",
					fill: "#E0AAFF",
					opacity: "0.32"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "480,720 570,340 660,720",
					fill: "#5A189A",
					opacity: "0.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 540 Q320 460 660 550 Q980 460 1280 530 L1280 720 L0 720 Z",
					fill: "#251042"
				}),
				[
					[
						320,
						180,
						6
					],
					[
						460,
						110,
						4
					],
					[
						790,
						160,
						6
					],
					[
						880,
						260,
						4.5
					],
					[
						1160,
						140,
						5
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "#FFF0FF",
					opacity: "0.72"
				}, i))
			] }),
			theme === "space" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					width: "1280",
					height: "720",
					fill: "url(#bgSpace)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "420",
					cy: "300",
					rx: "440",
					ry: "160",
					transform: "rotate(-14 420 300)",
					fill: "#7B2CBF",
					opacity: "0.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "900",
					cy: "380",
					rx: "380",
					ry: "150",
					transform: "rotate(16 900 380)",
					fill: "#2EC4B6",
					opacity: "0.16"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "1040",
					cy: "210",
					rx: "180",
					ry: "44",
					transform: "rotate(-16 1040 210)",
					fill: "none",
					stroke: "#64DFDF",
					strokeWidth: "14",
					opacity: "0.45"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "1040",
					cy: "210",
					r: "86",
					fill: "#5390D9",
					opacity: "0.7"
				}),
				[
					[
						90,
						90,
						3
					],
					[
						220,
						190,
						2.5
					],
					[
						380,
						110,
						3.2
					],
					[
						540,
						210,
						2
					],
					[
						680,
						95,
						3
					],
					[
						830,
						170,
						2.4
					],
					[
						1180,
						140,
						2.8
					],
					[
						160,
						370,
						2.2
					]
				].map(([cx, cy, r], i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx,
					cy,
					r,
					fill: "#FFFFFF",
					opacity: "0.82"
				}, i)),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 530 Q300 440 620 535 Q960 440 1280 515 L1280 720 L0 720 Z",
					fill: "#1C224F"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M0 600 Q340 540 720 610 Q1040 540 1280 595 L1280 720 L0 720 Z",
					fill: "#111536"
				})
			] })
		]
	});
}
// src/game/rules.ts
function rectsOverlap(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function isSolidTile(tile) {
	return tile === "ground" || tile === "dirt" || tile === "brick" || tile === "crackedBrick" || tile === "crate" || tile === "citrusBlock" || tile === "usedBlock" || tile === "pow" || tile === "stone" || tile === "sand" || tile === "castle";
}
function isOneWayTile(tile) {
	return tile === "platform";
}
function calculateScoreGain(basePoints, combo) {
	return Math.round(basePoints * Math.max(1, Math.min(8, Math.floor(combo))));
}
function canSwimInLava(player) {
	return player.activePower === "lava";
}
function canShootPineapples(player) {
	return player.activePower === "pineapple";
}
function hasJumpBoost(player) {
	return player.activePower === "jump";
}
function applyCitrusPower(player, citrus) {
	const def = CITRUS_DEFS[citrus];
	if (citrus === "shield") {
		player.shieldActive = true;
		if (!player.activePower) {
			player.activePower = "shield";
			player.powerTimer = def.duration;
			player.powerMaxDuration = def.duration;
		}
		return;
	}
	player.activePower = citrus;
	player.powerTimer = def.duration;
	player.powerMaxDuration = def.duration;
}
function stepLavaVelocity(vx, vy, inputX, inputY, dt) {
	const targetVx = inputX * 265;
	const targetVy = inputY < 0 ? -371 : inputY > 0 ? 265 : 26;
	const blend = 1 - Math.exp(-LAVA_DRAG * Math.max(0, dt));
	const nextVx = vx + (targetVx - vx) * blend;
	const nextVy = vy + (targetVy - vy) * blend + 105 * dt * (inputY < 0 ? .15 : .45);
	return {
		vx: Math.max(-304.75, Math.min(304.75, nextVx)),
		vy: Math.max(-424, Math.min(251.75, nextVy))
	};
}
function applyDamageToPlayer(player, amount, isCoop) {
	if (player.invulnTimer > 0 || player.bubble || !player.alive) return {
		damaged: false,
		shieldBroken: false,
		bubbled: false,
		defeated: false
	};
	if (player.shieldActive) {
		player.shieldActive = false;
		if (player.activePower === "shield") {
			player.activePower = null;
			player.powerTimer = 0;
			player.powerMaxDuration = 0;
		}
		player.invulnTimer = 1.2;
		return {
			damaged: false,
			shieldBroken: true,
			bubbled: false,
			defeated: false
		};
	}
	player.hp = Math.max(0, player.hp - Math.max(1, Math.round(amount)));
	player.invulnTimer = 1.45;
	if (player.hp <= 0) {
		if (isCoop) {
			player.bubble = true;
			player.alive = true;
			return {
				damaged: true,
				shieldBroken: false,
				bubbled: true,
				defeated: false
			};
		}
		player.alive = false;
		return {
			damaged: true,
			shieldBroken: false,
			bubbled: false,
			defeated: true
		};
	}
	return {
		damaged: true,
		shieldBroken: false,
		bubbled: false,
		defeated: false
	};
}
function checkAllPlayersDown(players) {
	if (players.length === 0) return true;
	return players.every((p) => !p.alive || p.bubble);
}
function calculateProgressPct(maxReachedX, startX, goalX) {
	const span = Math.max(1, goalX - startX);
	return Math.max(0, Math.min(100, Math.round((maxReachedX - startX) / span * 100)));
}
function clampDt(rawDt) {
	if (!Number.isFinite(rawDt) || rawDt < 0) return 0;
	return Math.min(.05, rawDt);
}
function clampLevelIndex(rawIndex, totalLevels) {
	if (totalLevels <= 0) return 0;
	if (!Number.isFinite(rawIndex)) return 0;
	return Math.max(0, Math.min(totalLevels - 1, Math.floor(rawIndex)));
}
function isStompHit(playerBottom, playerVy, enemyTop, enemyHeight, dt) {
	if (playerVy <= 40) return false;
	const maxPenetration = Math.max(28, enemyHeight * .48, playerVy * Math.max(0, dt) + 12);
	return playerBottom - enemyTop <= maxPenetration;
}
function getSkinUnlockedByLevel(levelIndex) {
	const match = SKIN_LIST.find((s) => s.unlockLevelIndex === levelIndex);
	return match ? match.id : null;
}
function unlockSkinForLevel(currentUnlocked, levelIndex) {
	const ensured = currentUnlocked.includes("scarf") ? [...currentUnlocked] : ["scarf", ...currentUnlocked];
	const reward = getSkinUnlockedByLevel(levelIndex);
	if (!reward || ensured.includes(reward)) return {
		unlockedSkins: ensured,
		newlyUnlocked: null
	};
	return {
		unlockedSkins: [...ensured, reward],
		newlyUnlocked: reward
	};
}
function isLevelUnlocked(levelIndex, highestUnlocked) {
	return levelIndex >= 0 && levelIndex <= highestUnlocked;
}
function advanceLevelUnlock(highestUnlocked, beatenLevelIndex, totalLevels) {
	if (totalLevels <= 0) return 0;
	return Math.max(0, Math.min(totalLevels - 1, Math.max(highestUnlocked, beatenLevelIndex + 1)));
}
function rollBrickHatDrop(rngValue, chance = BRICK_HAT_DROP_CHANCE) {
	if (!Number.isFinite(rngValue)) return false;
	return rngValue >= 0 && rngValue < chance;
}
function pickRandomFunnyHat(rngValue) {
	return FUNNY_HAT_LIST[Math.floor((Number.isFinite(rngValue) ? Math.max(0, Math.min(.999999, rngValue)) : 0) * FUNNY_HAT_LIST.length)]?.id ?? "party";
}
function equipFunnyHat(player, hatId) {
	player.hatId = hatId;
	player.hatLevelsLeft = 3;
}
function advanceHatAfterVictory(player) {
	if (!player.hatId) {
		player.hatLevelsLeft = 0;
		return { expired: false };
	}
	const nextLeft = Math.max(0, player.hatLevelsLeft - 1);
	player.hatLevelsLeft = nextLeft;
	if (nextLeft === 0) {
		player.hatId = null;
		return { expired: true };
	}
	return { expired: false };
}
function isUnlockAllCode(raw) {
	if (typeof raw !== "string") return false;
	return raw.trim().toLowerCase() === CHEAT_CODE_UNLOCK_ALL;
}
function computeCoopCameraTarget(players, viewW, viewH, worldW, worldH) {
	const active = players.filter((p) => p.alive && !p.bubble);
	const list = active.length > 0 ? active : players;
	let sumX = 0;
	let sumY = 0;
	let minX = 1e400;
	let maxX = -1e400;
	for (let i = 0; i < list.length; i++) {
		const p = list[i];
		const cx = p.x + p.w * .5;
		const cy = p.y + p.h * .5;
		sumX += cx;
		sumY += cy;
		if (cx < minX) minX = cx;
		if (cx > maxX) maxX = cx;
	}
	const avgX = sumX / Math.max(1, list.length);
	const avgY = sumY / Math.max(1, list.length);
	const maxCamX = Math.max(0, worldW - viewW);
	const minCamY = Math.min(0, worldH - viewH);
	const maxCamY = Math.max(0, worldH - viewH);
	const leadBias = list.length > 1 && maxX - minX > viewW * .45 ? .5 : .42;
	return {
		targetX: Math.max(0, Math.min(maxCamX, avgX - viewW * leadBias)),
		targetY: worldH <= viewH ? minCamY : Math.max(0, Math.min(maxCamY, avgY - viewH * .56))
	};
}
function clampCoopPlayerToViewport(player, camX, viewW, worldW, margin = 14) {
	if (!player.alive || player.bubble) return false;
	const minX = Math.max(0, camX + margin);
	const maxX = Math.min(worldW - player.w, camX + viewW - player.w - margin);
	if (minX > maxX) return false;
	if (player.x < minX) {
		player.x = minX;
		if (player.vx < 0) player.vx = 0;
		return true;
	}
	if (player.x > maxX) {
		player.x = maxX;
		if (player.vx > 0) player.vx = 0;
		return true;
	}
	return false;
}
function revivePlayerFromBubble(player, partner) {
	player.x = partner.x;
	player.y = Math.max(0, partner.y - 6);
	player.vx = 0;
	player.vy = -220;
	player.bubble = false;
	player.bubbleTimer = 0;
	player.hp = 2;
	player.invulnTimer = 2;
	player.grounded = false;
	player.coyoteTimer = 0;
	player.jumpBufferTimer = 0;
	player.doubleJumpUsed = false;
	player.lavaStrokeTimer = 0;
	player.carrying = null;
}
// src/components/WorldMap.tsx
var WORLD_MAP_BY_ID = {
	1: "/src/assets/images/map_meadow_1798243573738.jpg",
	2: "/src/assets/images/map_desert_1798243574191.jpg",
	3: "/src/assets/images/map_volcano_1798243574913.jpg",
	4: "/src/assets/images/map_sky_1798243576110.jpg",
	5: "/src/assets/images/map_night_1798243577269.jpg",
	6: "/src/assets/images/map_ice_1798243577001.jpg"
};
var WORLD_CHART_BY_ID = {
	1: "/src/assets/images/chart_meadow_1798275915818.jpg",
	2: "/src/assets/images/chart_desert_1798275915104.jpg",
	3: "/src/assets/images/chart_volcano_1798275915132.jpg",
	6: "/src/assets/images/chart_ice_1798275915056.jpg",
	7: "/src/assets/images/chart_ocean_1798275918128.jpg"
};
var WORLD_BASE_THEME = {
	1: "meadow",
	2: "desert",
	3: "volcano",
	4: "sky",
	5: "night",
	6: "ice",
	7: "ocean",
	8: "factory",
	9: "crystal",
	10: "space"
};
var WORLD_MAP_PALETTES = {
	meadow: {
		skyTop: "#56B4E9",
		skyBottom: "#D6F5C9",
		landA: "#7BD35E",
		landB: "#4E9E3C",
		landC: "#2F6F28",
		pathUnlocked: "#FFF9D6",
		pathLocked: "rgba(255,255,255,0.42)",
		accent: "#7BD35E",
		label: "Łąka"
	},
	forest: {
		skyTop: "#4DA17C",
		skyBottom: "#BCE8CB",
		landA: "#44B970",
		landB: "#206F3D",
		landC: "#154727",
		pathUnlocked: "#FEF08A",
		pathLocked: "rgba(255,255,255,0.42)",
		accent: "#44B970",
		label: "Las"
	},
	desert: {
		skyTop: "#F7C14A",
		skyBottom: "#FFF1C4",
		landA: "#EDC27D",
		landB: "#C78A40",
		landC: "#8C5821",
		pathUnlocked: "#FFF9DB",
		pathLocked: "rgba(255,255,255,0.42)",
		accent: "#F7C14A",
		label: "Pustynia"
	},
	volcano: {
		skyTop: "#5C2224",
		skyBottom: "#C94B24",
		landA: "#4F3436",
		landB: "#2B1B1D",
		landC: "#FF7B29",
		pathUnlocked: "#FFE08A",
		pathLocked: "rgba(255,255,255,0.34)",
		accent: "#FF6B35",
		label: "Wulkan"
	},
	sky: {
		skyTop: "#4E9FF5",
		skyBottom: "#E0F2FF",
		landA: "#FFFFFF",
		landB: "#C7E2FF",
		landC: "#89BEEB",
		pathUnlocked: "#FFF3B0",
		pathLocked: "rgba(255,255,255,0.52)",
		accent: "#62B6FF",
		label: "Chmury"
	},
	fortress: {
		skyTop: "#4A344D",
		skyBottom: "#936B8E",
		landA: "#6D5D66",
		landB: "#463842",
		landC: "#2D2229",
		pathUnlocked: "#FFE082",
		pathLocked: "rgba(255,255,255,0.35)",
		accent: "#C684B5",
		label: "Twierdza"
	},
	night: {
		skyTop: "#11183B",
		skyBottom: "#2F3D78",
		landA: "#2B3563",
		landB: "#1B2242",
		landC: "#11162E",
		pathUnlocked: "#FFE899",
		pathLocked: "rgba(255,255,255,0.32)",
		accent: "#7892FF",
		label: "Noc"
	},
	ice: {
		skyTop: "#2E6CB8",
		skyBottom: "#D6F3FF",
		landA: "#EBF8FF",
		landB: "#90CAF9",
		landC: "#4D9AD6",
		pathUnlocked: "#FFF3B0",
		pathLocked: "rgba(255,255,255,0.48)",
		accent: "#66E0FF",
		label: "Lodowiec"
	},
	ocean: {
		skyTop: "#06334F",
		skyBottom: "#1AA6BA",
		landA: "#136D82",
		landB: "#0B4659",
		landC: "#FF758F",
		pathUnlocked: "#C6F8FF",
		pathLocked: "rgba(255,255,255,0.32)",
		accent: "#2EC4B6",
		label: "Głębia"
	},
	factory: {
		skyTop: "#331D1A",
		skyBottom: "#99542C",
		landA: "#5E4134",
		landB: "#38251E",
		landC: "#E09F3E",
		pathUnlocked: "#FFE18A",
		pathLocked: "rgba(255,255,255,0.32)",
		accent: "#E09F3E",
		label: "Fabryka"
	},
	crystal: {
		skyTop: "#1B0C33",
		skyBottom: "#5B2A94",
		landA: "#3D1D66",
		landB: "#220F3D",
		landC: "#E0AAFF",
		pathUnlocked: "#F6D6FF",
		pathLocked: "rgba(255,255,255,0.34)",
		accent: "#C77DFF",
		label: "Kryształy"
	},
	space: {
		skyTop: "#07091C",
		skyBottom: "#1C225E",
		landA: "#2D3466",
		landB: "#181C40",
		landC: "#64DFDF",
		pathUnlocked: "#9BF6EE",
		pathLocked: "rgba(255,255,255,0.32)",
		accent: "#64DFDF",
		label: "Kosmos"
	}
};
var DEFAULT_NODE_POS = [
	{
		x: 96,
		y: 124
	},
	{
		x: 158,
		y: 86
	},
	{
		x: 214,
		y: 118
	},
	{
		x: 274,
		y: 82
	},
	{
		x: 332,
		y: 54
	}
];
var WORLD_NODE_POS = {
	1: [
		{
			x: 112,
			y: 128
		},
		{
			x: 162,
			y: 112
		},
		{
			x: 210,
			y: 92
		},
		{
			x: 266,
			y: 80
		},
		{
			x: 294,
			y: 46
		}
	],
	2: [
		{
			x: 100,
			y: 128
		},
		{
			x: 154,
			y: 118
		},
		{
			x: 196,
			y: 90
		},
		{
			x: 268,
			y: 88
		},
		{
			x: 328,
			y: 46
		}
	],
	3: [
		{
			x: 104,
			y: 120
		},
		{
			x: 162,
			y: 126
		},
		{
			x: 222,
			y: 98
		},
		{
			x: 280,
			y: 92
		},
		{
			x: 326,
			y: 50
		}
	],
	6: [
		{
			x: 104,
			y: 114
		},
		{
			x: 162,
			y: 96
		},
		{
			x: 212,
			y: 104
		},
		{
			x: 280,
			y: 78
		},
		{
			x: 344,
			y: 46
		}
	],
	7: [
		{
			x: 108,
			y: 132
		},
		{
			x: 166,
			y: 128
		},
		{
			x: 234,
			y: 120
		},
		{
			x: 280,
			y: 96
		},
		{
			x: 326,
			y: 52
		}
	],
	4: [
		{
			x: 64,
			y: 124
		},
		{
			x: 132,
			y: 84
		},
		{
			x: 204,
			y: 122
		},
		{
			x: 274,
			y: 84
		},
		{
			x: 342,
			y: 58
		}
	],
	5: [
		{
			x: 68,
			y: 122
		},
		{
			x: 124,
			y: 80
		},
		{
			x: 198,
			y: 118
		},
		{
			x: 268,
			y: 80
		},
		{
			x: 344,
			y: 54
		}
	],
	8: [
		{
			x: 64,
			y: 116
		},
		{
			x: 132,
			y: 78
		},
		{
			x: 184,
			y: 104
		},
		{
			x: 272,
			y: 80
		},
		{
			x: 342,
			y: 58
		}
	],
	9: [
		{
			x: 68,
			y: 122
		},
		{
			x: 132,
			y: 88
		},
		{
			x: 204,
			y: 120
		},
		{
			x: 274,
			y: 86
		},
		{
			x: 342,
			y: 56
		}
	],
	10: [
		{
			x: 62,
			y: 126
		},
		{
			x: 132,
			y: 86
		},
		{
			x: 204,
			y: 122
		},
		{
			x: 274,
			y: 84
		},
		{
			x: 342,
			y: 62
		}
	]
};
function WorldMap({ lang, levelIndex, highestUnlocked, onSelectLevel }) {
	const [failedSrcs, setFailedSrcs] = import_react.useState({});
	const t = UI_TEXT[lang];
	const safeIdx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
	const currentWorldIdx = Math.floor(safeIdx / 5);
	const currentWorld = WORLDS[currentWorldIdx] ?? WORLDS[0];
	const currentWorldName = getWorldName(currentWorld.id, currentWorld.name, lang);
	const currentLevel = LEVELS[safeIdx];
	const currentLevelName = getLevelName(currentLevel.name, lang);
	const baseTheme = WORLD_BASE_THEME[currentWorld.id] ?? currentLevel.theme;
	const palette = WORLD_MAP_PALETTES[baseTheme];
	const chartSrc = WORLD_CHART_BY_ID[currentWorld.id];
	const showChart = Boolean(chartSrc && !failedSrcs[chartSrc]);
	const nodePositions = WORLD_NODE_POS[currentWorld.id] ?? DEFAULT_NODE_POS;
	const maxUnlockedWorldIdx = Math.floor(Math.max(0, Math.min(LEVELS.length - 1, highestUnlocked)) / 5);
	const canGoPrevWorld = currentWorldIdx > 0;
	const canGoNextWorld = currentWorldIdx < maxUnlockedWorldIdx;
	const hasNextLockedWorld = currentWorldIdx < WORLDS.length - 1 && !canGoNextWorld;
	const bossDef = currentLevel.hasBoss ? BOSS_DEFS[currentLevel.bossId ?? "vampire"] : null;
	const goWorld = (dir) => {
		const nextWorldIdx = currentWorldIdx + dir;
		if (nextWorldIdx < 0 || nextWorldIdx > maxUnlockedWorldIdx) return;
		const targetWorld = WORLDS[nextWorldIdx];
		const frontierInWorld = Math.min(targetWorld.startIndex + 4, highestUnlocked);
		onSelectLevel(Math.max(targetWorld.startIndex, frontierInWorld));
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "w-full flex flex-col gap-2 [@media(max-height:520px)]:gap-1.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center justify-between gap-2 px-1",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => goWorld(-1),
					disabled: !canGoPrevWorld,
					"aria-label": t.worldMap.prevWorld,
					className: "shrink-0 w-9 h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7 rounded-full bg-[#1F1510]/72 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_4px_12px_rgba(0,0,0,0.42)] flex items-center justify-center text-[#FFF8E1] cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-colors",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, {
						size: 19,
						strokeWidth: 2.8
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 min-w-0 flex flex-col items-center leading-tight",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-display text-base sm:text-lg [@media(max-height:520px)]:text-sm font-bold text-[#FFFDF5] drop-shadow-[0_2px_4px_rgba(12,8,4,0.88)] truncate max-w-full",
						children: t.worldMap.worldTitle(currentWorld.id, currentWorldName)
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-bold text-[#FFE899] drop-shadow-[0_2px_4px_rgba(12,8,4,0.88)] tabular-nums",
						children: t.worldMap.levelsProgress(highestUnlocked + 1, LEVELS.length)
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => goWorld(1),
					disabled: !canGoNextWorld,
					"aria-label": hasNextLockedWorld ? t.worldMap.nextWorldLocked : t.worldMap.nextWorld,
					title: hasNextLockedWorld ? t.worldMap.nextWorldLockedHint : t.worldMap.nextWorld,
					className: "shrink-0 w-9 h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7 rounded-full bg-[#1F1510]/72 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_4px_12px_rgba(0,0,0,0.42)] flex items-center justify-center text-[#FFF8E1] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors",
					children: hasNextLockedWorld ? /* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
						size: 14,
						strokeWidth: 2.6
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, {
						size: 19,
						strokeWidth: 2.8
					})
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative w-full h-[182px] sm:h-[214px] md:h-[268px] [@media(max-height:520px)]:h-[168px] rounded-[24px] overflow-hidden select-none",
			style: { boxShadow: "0 18px 40px rgba(10, 6, 4, 0.58), inset 0 1px 0 rgba(255,248,220,0.38)" },
			children: [
				showChart && chartSrc ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: chartSrc,
					alt: t.worldMap.mapAlt(currentWorldName),
					referrerPolicy: "no-referrer",
					onError: () => setFailedSrcs((prev) => ({
						...prev,
						[chartSrc]: true
					})),
					className: "absolute inset-0 w-full h-full object-cover",
					draggable: false
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(CartographicAtlasSvg, {
					worldId: currentWorld.id,
					theme: baseTheme
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 via-black/28 to-transparent"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("svg", {
					viewBox: "0 0 400 180",
					preserveAspectRatio: "none",
					className: "pointer-events-none absolute inset-0 w-full h-full",
					"aria-hidden": "true",
					children: nodePositions.slice(0, 4).map((from, i) => {
						const to = nodePositions[i + 1];
						const unlockedSeg = isLevelUnlocked(currentWorld.startIndex + i + 1, highestUnlocked);
						const midX = (from.x + to.x) / 2;
						const midY = (from.y + to.y) / 2 + (i % 2 === 0 ? -12 : 14);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`,
							fill: "none",
							stroke: "rgba(44,26,18,0.58)",
							strokeWidth: unlockedSeg ? 8.5 : 5.5,
							strokeDasharray: unlockedSeg ? "7 8" : "4 9",
							strokeLinecap: "round"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`,
							fill: "none",
							stroke: unlockedSeg ? palette.pathUnlocked : palette.pathLocked,
							strokeWidth: unlockedSeg ? 4.8 : 2.8,
							strokeDasharray: unlockedSeg ? "7 8" : "4 9",
							strokeLinecap: "round"
						})] }, i);
					})
				}),
				nodePositions.map((pos, stageIdx) => {
					const targetIdx = currentWorld.startIndex + stageIdx;
					const stageLevel = LEVELS[targetIdx];
					const unlocked = isLevelUnlocked(targetIdx, highestUnlocked);
					const completed = targetIdx < highestUnlocked;
					const isFrontier = targetIdx === highestUnlocked;
					const isSelected = targetIdx === safeIdx;
					const isBoss = stageLevel?.hasBoss ?? stageIdx === 4;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						disabled: !unlocked,
						onClick: () => unlocked && onSelectLevel(targetIdx),
						"aria-label": unlocked ? t.worldMap.levelAria(stageLevel.code, getLevelName(stageLevel.name, lang)) : t.worldMap.levelLockedAria(stageLevel.code),
						"aria-pressed": isSelected,
						className: `absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] flex flex-col items-center justify-center transition-transform ${isBoss ? "w-12 h-12 sm:w-13 sm:h-13 [@media(max-height:520px)]:w-10 [@media(max-height:520px)]:h-10" : "w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9"} ${!unlocked ? "bg-[#1B1210]/70 border-white/45 text-white/75 cursor-not-allowed scale-90 shadow-[0_3px_10px_rgba(0,0,0,0.45)]" : isSelected ? "border-[#2C1A12] text-[#2C1A12] scale-115 z-10 cursor-pointer shadow-[0_0_0_4px_#FFD84D,0_5px_14px_rgba(0,0,0,0.5)]" : completed ? "border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_4px_10px_rgba(0,0,0,0.45)]" : isFrontier ? "border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_0_0_3px_rgba(255,216,77,0.9),0_4px_12px_rgba(0,0,0,0.48)]" : "border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_4px_10px_rgba(0,0,0,0.45)]"}`,
						style: {
							left: `${pos.x / 400 * 100}%`,
							top: `${pos.y / 180 * 100}%`,
							backgroundColor: !unlocked ? void 0 : completed ? "#6FE38B" : isBoss ? "#FF7B54" : "#FFE066"
						},
						children: [
							!unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
								size: 14,
								strokeWidth: 2.6
							}) : isBoss ? /* @__PURE__ */ import_jsx_runtime.jsx(Skull, {
								size: 17,
								strokeWidth: 2.5
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-display text-sm sm:text-base [@media(max-height:520px)]:text-xs font-bold leading-none tabular-nums",
								children: stageIdx + 1
							}),
							completed && unlocked && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#FFD84D] border-2 border-[#2C1A12] flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, {
									size: 9,
									strokeWidth: 3.5
								})
							}),
							isFrontier && !completed && unlocked && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#F48C25] border-2 border-[#2C1A12] flex items-center justify-center text-[#FFFDF5]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Star, {
									size: 10,
									fill: "#FFFDF5",
									strokeWidth: 2
								})
							})
						]
					}, targetIdx);
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pointer-events-none absolute inset-x-0 bottom-0 px-3.5 pb-2.5 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0 flex items-center gap-2 text-[#FFFDF5]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-display text-xs sm:text-sm font-bold text-[#FFD84D] tabular-nums shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]",
							children: currentLevel.code
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-display text-xs sm:text-sm font-bold truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]",
							children: currentLevelName
						})]
					}), bossDef ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "shrink-0 inline-flex items-center gap-1 font-display text-[11px] font-bold text-[#FFD84D] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Skull, {
							size: 12,
							strokeWidth: 2.5
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: getBossName(currentLevel.bossId ?? "vampire", bossDef.name, lang) })]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "shrink-0 text-[11px] font-bold text-[#FFF8E1]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]",
						children: THEME_LABELS[lang][baseTheme]
					})]
				})
			]
		})]
	});
}
// src/components/TitleScreen.tsx
var PEDESTAL_THEME = {
	meadow: {
		accent: "#7BD35E",
		accentDark: "#2F6F28",
		glow: "rgba(123, 211, 94, 0.56)",
		vignette: "rgba(18, 42, 16, 0.46)"
	},
	forest: {
		accent: "#44B970",
		accentDark: "#1C5732",
		glow: "rgba(68, 185, 112, 0.56)",
		vignette: "rgba(10, 36, 20, 0.5)"
	},
	desert: {
		accent: "#F7C14A",
		accentDark: "#9A6010",
		glow: "rgba(247, 193, 74, 0.6)",
		vignette: "rgba(54, 28, 6, 0.48)"
	},
	volcano: {
		accent: "#FF6B35",
		accentDark: "#872208",
		glow: "rgba(255, 107, 53, 0.62)",
		vignette: "rgba(38, 10, 6, 0.56)"
	},
	sky: {
		accent: "#62B6FF",
		accentDark: "#1F5C9E",
		glow: "rgba(98, 182, 255, 0.58)",
		vignette: "rgba(14, 34, 64, 0.4)"
	},
	fortress: {
		accent: "#C684B5",
		accentDark: "#592B4E",
		glow: "rgba(198, 132, 181, 0.55)",
		vignette: "rgba(28, 12, 26, 0.52)"
	},
	night: {
		accent: "#7892FF",
		accentDark: "#2A3B8F",
		glow: "rgba(120, 146, 255, 0.58)",
		vignette: "rgba(8, 12, 34, 0.56)"
	},
	ice: {
		accent: "#66E0FF",
		accentDark: "#197594",
		glow: "rgba(102, 224, 255, 0.6)",
		vignette: "rgba(8, 28, 48, 0.46)"
	},
	ocean: {
		accent: "#2EC4B6",
		accentDark: "#0D5E5C",
		glow: "rgba(46, 196, 182, 0.6)",
		vignette: "rgba(4, 28, 38, 0.48)"
	},
	factory: {
		accent: "#E09F3E",
		accentDark: "#7A470E",
		glow: "rgba(224, 159, 62, 0.58)",
		vignette: "rgba(36, 18, 8, 0.54)"
	},
	crystal: {
		accent: "#C77DFF",
		accentDark: "#5C1F8C",
		glow: "rgba(199, 125, 255, 0.62)",
		vignette: "rgba(20, 6, 38, 0.56)"
	},
	space: {
		accent: "#64DFDF",
		accentDark: "#185A75",
		glow: "rgba(100, 223, 223, 0.6)",
		vignette: "rgba(6, 8, 28, 0.54)"
	}
};
function TitleScreen({ lang, onLanguageChange, mode, skinP1, skinP2, unlockedSkins, levelIndex, highestUnlocked, bestScore, onModeChange, onSkinChange, onLevelChange, onOpenHighScores, onStart, btTransport, btStatus, btRole, btPeerName, btErrorCode, btPairedDevices, btShowDevicePicker, onBtHost, onBtToggleJoin, onBtRefreshDevices, onBtOpenSettings, onBtConnectDevice, onBtConnectWebBt, onBtDisconnect }) {
	const t = UI_TEXT[lang];
	const initialSkinIdx = Math.max(0, SKIN_LIST.findIndex((s) => s.id === skinP1));
	const initialSkinP2Idx = Math.max(0, SKIN_LIST.findIndex((s) => s.id === skinP2));
	const [previewIdx, setPreviewIdx] = import_react.useState(initialSkinIdx);
	const [previewIdxP2, setPreviewIdxP2] = import_react.useState(initialSkinP2Idx);
	const [failedBackdrops, setFailedBackdrops] = import_react.useState({});
	import_react.useEffect(() => {
		const idx = SKIN_LIST.findIndex((s) => s.id === skinP1);
		if (idx >= 0 && SKIN_LIST[previewIdx]?.id !== skinP1) {
			if (unlockedSkins.includes(SKIN_LIST[previewIdx]?.id ?? "scarf")) setPreviewIdx(idx);
		}
	}, [
		skinP1,
		unlockedSkins,
		previewIdx
	]);
	import_react.useEffect(() => {
		const idx = SKIN_LIST.findIndex((s) => s.id === skinP2);
		if (idx >= 0 && SKIN_LIST[previewIdxP2]?.id !== skinP2) {
			if (unlockedSkins.includes(SKIN_LIST[previewIdxP2]?.id ?? "scarf")) setPreviewIdxP2(idx);
		}
	}, [
		skinP2,
		unlockedSkins,
		previewIdxP2
	]);
	const safeLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
	const currentWorld = WORLDS[Math.floor(safeLevelIdx / 5)] ?? WORLDS[0];
	const baseTheme = WORLD_BASE_THEME[currentWorld.id] ?? LEVELS[safeLevelIdx].theme;
	const pedestal = PEDESTAL_THEME[baseTheme];
	const backdropSrc = WORLD_MAP_BY_ID[currentWorld.id];
	const currentSkin = SKIN_LIST[previewIdx] ?? SKIN_LIST[0];
	const isSkinUnlocked = unlockedSkins.includes(currentSkin.id);
	const currentSkinP2 = SKIN_LIST[previewIdxP2] ?? SKIN_LIST[0];
	const isSkinP2Unlocked = unlockedSkins.includes(currentSkinP2.id);
	const stepSkin = (dir) => {
		const nextIdx = (previewIdx + dir + SKIN_LIST.length) % SKIN_LIST.length;
		setPreviewIdx(nextIdx);
		const nextSkin = SKIN_LIST[nextIdx];
		if (unlockedSkins.includes(nextSkin.id)) onSkinChange(1, nextSkin.id);
	};
	const stepP2Skin = (dir) => {
		const nextIdx = (previewIdxP2 + dir + SKIN_LIST.length) % SKIN_LIST.length;
		setPreviewIdxP2(nextIdx);
		const nextSkin = SKIN_LIST[nextIdx];
		if (unlockedSkins.includes(nextSkin.id)) onSkinChange(2, nextSkin.id);
	};
	const isTwoPlayer = mode === "2p";
	const btConnected = btStatus === "connected";
	const canStart = !isTwoPlayer || btConnected && btRole === "host";
	const isGuestWaiting = isTwoPlayer && btConnected && btRole === "guest";
	const renderPedestal = (opts) => {
		const { playerLabel, accentBorder, labelBg, labelText, skin, skinIndex, unlocked, onStep, prevAriaLabel, nextAriaLabel, compact } = opts;
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: `flex flex-col items-center ${compact ? "min-w-0" : ""}`,
			children: [playerLabel && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "mb-0.5 rounded-lg px-2 py-0.5 font-display text-[11px] font-bold leading-none border border-[#2C1A12]/60 shadow-sm",
				style: {
					backgroundColor: labelBg,
					color: labelText
				},
				children: playerLabel
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `flex items-center justify-center ${compact ? "gap-1 sm:gap-1.5" : "gap-2 sm:gap-4"}`,
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onStep(-1),
						"aria-label": prevAriaLabel,
						className: `shrink-0 ${compact ? "w-8 h-8 sm:w-9 sm:h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7" : "w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9"} rounded-full bg-[#1F1510]/74 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center text-[#FFF8E1] cursor-pointer transition-colors active:scale-95`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, {
							size: compact ? 18 : 23,
							strokeWidth: 2.8
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative flex flex-col items-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								"aria-hidden": "true",
								className: `absolute ${compact ? "bottom-7 [@media(max-height:520px)]:bottom-6 w-28 h-8 sm:w-32 sm:h-10 [@media(max-height:520px)]:w-24 [@media(max-height:520px)]:h-7" : "bottom-7 [@media(max-height:520px)]:bottom-5 w-44 h-12 sm:w-52 sm:h-14 [@media(max-height:520px)]:w-36 [@media(max-height:520px)]:h-9"} rounded-full`,
								style: {
									background: `radial-gradient(ellipse at 50% 42%, #FFFDF5 0%, ${pedestal.accent} 48%, ${pedestal.accentDark} 88%, transparent 100%)`,
									boxShadow: `0 0 ${compact ? "24px" : "38px"} ${pedestal.glow}, 0 8px 18px rgba(0,0,0,0.42)`,
									border: `2px solid ${accentBorder}`
								}
							}),
							!unlocked && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "absolute -top-1 right-0 z-10 flex items-center gap-0.5 rounded-xl bg-[#1F1510]/88 border border-[#FFD84D]/75 px-1.5 py-0.5 text-[9px] font-display font-bold text-[#FFD84D] shadow-md",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
									size: 9,
									strokeWidth: 2.6
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: skin.unlockLabel })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: `relative z-[2] ${compact ? "-mb-2.5 [@media(max-height:520px)]:scale-[0.82] [@media(max-height:520px)]:-my-4" : "-mb-3 [@media(max-height:520px)]:scale-[0.84] [@media(max-height:520px)]:-my-3"} drop-shadow-[0_10px_14px_rgba(0,0,0,0.42)]`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(CapybaraFullPreview, {
									skin: skin.id,
									width: compact ? 116 : 176,
									height: compact ? 94 : 132,
									scale: compact ? 1.48 : 2,
									locked: !unlocked
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative z-[3] flex flex-col items-center mb-1 [@media(max-height:520px)]:mb-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: `rounded-xl bg-[#1F1510]/86 border ${compact ? "px-2.5 py-0.5" : "px-3.5 py-0.5"} shadow-[0_4px_12px_rgba(0,0,0,0.45)] flex items-center gap-1`,
									style: { borderColor: accentBorder },
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `font-display ${compact ? "text-xs sm:text-sm [@media(max-height:520px)]:text-[11px]" : "text-sm sm:text-base [@media(max-height:520px)]:text-xs"} font-bold text-[#FFFDF5] whitespace-nowrap`,
										children: getSkinName(skin.id, skin.name, lang)
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-[10px] font-bold text-[#FFD84D] tabular-nums",
										children: [
											skinIndex + 1,
											"/",
											SKIN_LIST.length
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `mt-1 font-display ${compact ? "text-[10px] max-w-[140px]" : "text-[11px] sm:text-xs max-w-[230px]"} font-bold text-[#FFF8E1] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] text-center leading-tight`,
									children: unlocked ? getSkinPerk(skin.id, skin.perkLabel, lang) : t.title.unlockLevel(skin.unlockLabel)
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onStep(1),
						"aria-label": nextAriaLabel,
						className: `shrink-0 ${compact ? "w-8 h-8 sm:w-9 sm:h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7" : "w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9"} rounded-full bg-[#1F1510]/74 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center text-[#FFF8E1] cursor-pointer transition-colors active:scale-95`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, {
							size: compact ? 18 : 23,
							strokeWidth: 2.8
						})
					})
				]
			})]
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed inset-0 z-10 flex flex-col justify-between overflow-hidden",
		style: {
			paddingTop: "max(12px, env(safe-area-inset-top))",
			paddingLeft: "max(14px, env(safe-area-inset-left))",
			paddingRight: "max(14px, env(safe-area-inset-right))",
			paddingBottom: "max(12px, env(safe-area-inset-bottom))"
		},
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#18120E]",
				"aria-hidden": "true",
				children: [
					backdropSrc && !failedBackdrops[backdropSrc] ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: backdropSrc,
						alt: "",
						referrerPolicy: "no-referrer",
						onError: () => setFailedBackdrops((prev) => ({
							...prev,
							[backdropSrc]: true
						})),
						className: "w-full h-full object-cover scale-[1.03] opacity-90 transition-opacity duration-500",
						draggable: false
					}, backdropSrc) : /* @__PURE__ */ import_jsx_runtime.jsx(TitleBackdropFallback, { theme: baseTheme }),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute inset-0",
						style: { background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0.08) 0%, ${pedestal.vignette} 72%, rgba(10,6,4,0.72) 100%)` }
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute inset-x-0 bottom-0 h-44",
						style: { background: "linear-gradient(to top, rgba(12, 8, 5, 0.68) 0%, transparent 100%)" }
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2 w-full max-w-[1280px] mx-auto",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onOpenHighScores,
							"aria-label": t.title.bestAria,
							className: "rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/90 border border-[#FFD84D]/55 px-3 sm:px-3.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-sm font-bold text-[#FFE885] shadow-[0_4px_14px_rgba(0,0,0,0.42)] cursor-pointer flex items-center gap-1.5 transition-transform active:scale-95",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Trophy, {
									size: 17,
									strokeWidth: 2.5,
									className: "text-[#FFD84D]"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "hidden sm:inline",
									children: t.title.best
								}),
								bestScore > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "rounded-lg bg-[#FFD84D] text-[#2C1A12] px-1.5 py-0.5 text-[11px] leading-none font-bold tabular-nums",
									children: bestScore
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(LanguageToggle, {
							lang,
							onChange: onLanguageChange,
							variant: "floating"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(PWAInstallButton, { lang })
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 p-1 rounded-2xl bg-[#1F1510]/78 border border-[#FFF3C4]/35 shadow-[0_4px_14px_rgba(0,0,0,0.38)]",
						role: "group",
						"aria-label": t.title.gameMode,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onModeChange("1p"),
							"aria-pressed": mode === "1p",
							className: `flex items-center gap-1 px-2.5 sm:px-3 py-1.5 [@media(max-height:520px)]:py-1 rounded-xl font-display text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${mode === "1p" ? "bg-[#80ED99] text-[#1A2E20]" : "text-[#FBF3D5]/85 hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(User, {
								size: 14,
								strokeWidth: 2.6
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.playerTag(1) })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onModeChange("2p"),
							"aria-pressed": mode === "2p",
							className: `flex items-center gap-1 px-2.5 sm:px-3 py-1.5 [@media(max-height:520px)]:py-1 rounded-xl font-display text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${mode === "2p" ? "bg-[#FF856E] text-[#2C1A12]" : "text-[#FBF3D5]/85 hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Users, {
								size: 14,
								strokeWidth: 2.6
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.playerTag(2) })]
						})]
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex-1 min-h-0 flex flex-col md:flex-row [@media(max-height:520px)]:flex-row items-center justify-center md:justify-between [@media(max-height:520px)]:justify-between gap-2 sm:gap-4 md:gap-8 [@media(max-height:520px)]:gap-5 w-full max-w-[1160px] mx-auto px-1 sm:px-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col items-center justify-center gap-1 md:gap-2 [@media(max-height:520px)]:gap-0.5 md:flex-1 [@media(max-height:520px)]:flex-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: isTwoPlayer ? "w-[195px] sm:w-[245px] md:w-[300px] [@media(max-height:520px)]:w-[160px]" : "w-[225px] sm:w-[290px] md:w-[375px] [@media(max-height:520px)]:w-[198px]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(TitleEmblem, {})
					}), isTwoPlayer ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-center gap-2 sm:gap-4 md:gap-5 [@media(max-height:520px)]:gap-2 mt-1 [@media(max-height:520px)]:mt-0",
						children: [renderPedestal({
							playerLabel: t.playerTag(1),
							accentBorder: "rgba(128, 237, 153, 0.8)",
							labelBg: "#80ED99",
							labelText: "#1A2E20",
							skin: currentSkin,
							skinIndex: previewIdx,
							unlocked: isSkinUnlocked,
							onStep: stepSkin,
							prevAriaLabel: t.title.prevSkinP1,
							nextAriaLabel: t.title.nextSkinP1,
							compact: true
						}), renderPedestal({
							playerLabel: t.playerTag(2),
							accentBorder: "rgba(255, 133, 110, 0.85)",
							labelBg: "#FF856E",
							labelText: "#2C1A12",
							skin: currentSkinP2,
							skinIndex: previewIdxP2,
							unlocked: isSkinP2Unlocked,
							onStep: stepP2Skin,
							prevAriaLabel: t.title.prevSkinP2,
							nextAriaLabel: t.title.nextSkinP2,
							compact: true
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-1 [@media(max-height:520px)]:mt-0",
						children: renderPedestal({
							accentBorder: "rgba(255, 243, 196, 0.5)",
							labelBg: "#80ED99",
							labelText: "#1A2E20",
							skin: currentSkin,
							skinIndex: previewIdx,
							unlocked: isSkinUnlocked,
							onStep: stepSkin,
							prevAriaLabel: t.title.prevSkin,
							nextAriaLabel: t.title.nextSkin,
							compact: false
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: `w-full max-w-[490px] md:max-w-[540px] [@media(max-height:520px)]:max-w-[410px] flex flex-col items-center ${isTwoPlayer ? "gap-2 md:gap-2.5 [@media(max-height:520px)]:gap-1" : "gap-3 md:gap-4 [@media(max-height:520px)]:gap-2"} md:flex-1`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: isTwoPlayer ? "w-full max-w-[420px] [@media(max-height:520px)]:max-w-[275px]" : "w-full",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(WorldMap, {
								lang,
								levelIndex: safeLevelIdx,
								highestUnlocked: isGuestWaiting ? safeLevelIdx : highestUnlocked,
								onSelectLevel: isGuestWaiting ? () => {} : onLevelChange
							})
						}),
						isTwoPlayer && /* @__PURE__ */ import_jsx_runtime.jsx(BluetoothLobbyPanel, {
							lang,
							transport: btTransport,
							status: btStatus,
							role: btRole,
							peerName: btPeerName,
							errorCode: btErrorCode,
							pairedDevices: btPairedDevices,
							showDevicePicker: btShowDevicePicker,
							onHost: onBtHost,
							onToggleJoin: onBtToggleJoin,
							onRefreshDevices: onBtRefreshDevices,
							onOpenSettings: onBtOpenSettings,
							onConnectDevice: onBtConnectDevice,
							onConnectWebBt: onBtConnectWebBt,
							onDisconnect: onBtDisconnect
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							"data-start": "true",
							disabled: !canStart,
							onClick: onStart,
							className: `w-full max-w-[300px] [@media(max-height:520px)]:max-w-[240px] rounded-2xl ${isTwoPlayer ? "py-2.5 sm:py-3 [@media(max-height:520px)]:py-1.5" : "py-3 sm:py-3.5 [@media(max-height:520px)]:py-2"} px-5 font-display ${canStart ? "btn-play-android text-2xl [@media(max-height:520px)]:text-lg text-[#2C1A12] cursor-pointer" : "bg-[#3B3028]/90 border-2 border-[#FFF3C4]/25 text-[#E6DEC8]/85 text-sm [@media(max-height:520px)]:text-xs cursor-not-allowed"} font-bold flex items-center justify-center gap-2 tracking-wide`,
							style: canStart ? { boxShadow: "0 10px 26px rgba(242, 123, 29, 0.45), 0 5px 0 #2C1A12, inset 0 3px 0 rgba(255,255,255,0.65)" } : void 0,
							children: [canStart && /* @__PURE__ */ import_jsx_runtime.jsx(Play, {
								size: 22,
								fill: "#2C1A12",
								strokeWidth: 2.5
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: canStart ? t.title.play : isGuestWaiting ? t.bt.guestWaitStart : t.bt.connectToPlay })]
						})
					]
				})]
			})
		]
	});
}
var BT_SERVICE_UUID = "7c1e9b20-4f3a-4d1c-9e6b-2a5f8c3d1e42";
var BT_TX_CHAR_UUID = "7c1e9b21-4f3a-4d1c-9e6b-2a5f8c3d1e42";
var BT_RX_CHAR_UUID = "7c1e9b22-4f3a-4d1c-9e6b-2a5f8c3d1e42";
var BT_MAX_LINE_BYTES = 65536;
function sanitizeBtInput(raw) {
	const obj = raw && typeof raw === "object" ? raw : {};
	const rawMx = Number(obj.mx);
	const rawMy = Number(obj.my);
	const rawSeq = Number(obj.seq);
	return {
		mx: Number.isFinite(rawMx) ? rawMx > .2 ? 1 : rawMx < -.2 ? -1 : 0 : 0,
		my: Number.isFinite(rawMy) ? rawMy > .2 ? 1 : rawMy < -.2 ? -1 : 0 : 0,
		jh: Boolean(obj.jh),
		jp: Boolean(obj.jp),
		ap: Boolean(obj.ap),
		seq: Number.isFinite(rawSeq) && rawSeq >= 0 ? Math.floor(rawSeq) : 0
	};
}
function encodeBtPacket(packet) {
	return JSON.stringify(packet) + "\n";
}
function decodeBtPacket(rawLine) {
	if (typeof rawLine !== "string") return null;
	const trimmed = rawLine.trim();
	if (!trimmed || trimmed.length > 65536) return null;
	let parsed;
	try {
		parsed = JSON.parse(trimmed);
	} catch {
		return null;
	}
	if (!parsed || typeof parsed !== "object") return null;
	const obj = parsed;
	switch (obj.t) {
		case "lobby":
			if (typeof obj.levelIndex !== "number" || typeof obj.skinP1 !== "string" || typeof obj.skinP2 !== "string") return null;
			return {
				t: "lobby",
				levelIndex: Math.max(0, Math.floor(obj.levelIndex)),
				skinP1: obj.skinP1,
				skinP2: obj.skinP2,
				hostUnlocked: typeof obj.hostUnlocked === "number" ? Math.max(0, Math.floor(obj.hostUnlocked)) : void 0
			};
		case "skin":
			if (obj.playerId !== 1 && obj.playerId !== 2 || typeof obj.skin !== "string") return null;
			return {
				t: "skin",
				playerId: obj.playerId,
				skin: obj.skin
			};
		case "start":
			if (typeof obj.levelIndex !== "number" || typeof obj.skinP1 !== "string" || typeof obj.skinP2 !== "string") return null;
			return {
				t: "start",
				levelIndex: Math.max(0, Math.floor(obj.levelIndex)),
				skinP1: obj.skinP1,
				skinP2: obj.skinP2
			};
		case "input": return {
			t: "input",
			i: sanitizeBtInput(obj.i)
		};
		case "state": {
			const s = obj.s;
			if (!s || typeof s !== "object") return null;
			const snap = s;
			if (snap.v !== 1 || !Array.isArray(snap.p) || !Array.isArray(snap.e) || typeof snap.li !== "number" || typeof snap.ph !== "string") return null;
			return {
				t: "state",
				s: snap
			};
		}
		case "pause": return {
			t: "pause",
			paused: Boolean(obj.paused)
		};
		case "restart": return { t: "restart" };
		case "next":
			if (typeof obj.levelIndex !== "number") return null;
			return {
				t: "next",
				levelIndex: Math.max(0, Math.floor(obj.levelIndex))
			};
		case "title": return { t: "title" };
		case "bye": return { t: "bye" };
		default: return null;
	}
}
function createLineBuffer(onLine, maxBytes = BT_MAX_LINE_BYTES) {
	let buffer = "";
	return {
		push(chunk) {
			if (!chunk) return;
			buffer += chunk;
			let idx = buffer.indexOf("\n");
			while (idx !== -1) {
				const line = buffer.slice(0, idx);
				buffer = buffer.slice(idx + 1);
				if (line.length > 0 && line.length <= maxBytes) onLine(line);
				idx = buffer.indexOf("\n");
			}
			if (buffer.length > maxBytes) buffer = "";
		},
		reset() {
			buffer = "";
		}
	};
}
var NativeBt = registerPlugin("CapibaraBluetooth");
function isNativeBluetoothAvailable() {
	try {
		return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android" && Capacitor.isPluginAvailable("CapibaraBluetooth");
	} catch {
		return false;
	}
}
function isWebBluetoothSupported() {
	if (typeof navigator === "undefined") return false;
	return typeof navigator.bluetooth?.requestDevice === "function";
}
function getBtTransportKind() {
	if (isNativeBluetoothAvailable()) return "native";
	if (isWebBluetoothSupported()) return "web-client";
	return "unsupported";
}
var BluetoothMultiplayerService = class {
	constructor(callbacks) {
		this.role = null;
		this.status = "idle";
		this.peerName = "";
		this.nativeListeners = [];
		this.nativeReady = false;
		this.nativeListenersPromise = null;
		this.lineBuffer = createLineBuffer((line) => {
			const packet = decodeBtPacket(line);
			if (packet) this.callbacks.onPacket(packet);
		});
		this.webDevice = null;
		this.webTxChar = null;
		this.webEncoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
		this.webDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder() : null;
		this.sendingQueue = Promise.resolve();
		this.webStateInFlight = false;
		this.pendingNativeState = 0;
		this.callbacks = callbacks;
	}
	getTransport() {
		return getBtTransportKind();
	}
	getStatus() {
		return this.status;
	}
	getRole() {
		return this.role;
	}
	setStatus(status, role, peerName, error) {
		this.status = status;
		this.role = role;
		this.peerName = peerName;
		this.callbacks.onStatus(status, role, peerName, error);
	}
	async ensureNativeListeners() {
		if (this.nativeReady || !isNativeBluetoothAvailable()) return;
		if (this.nativeListenersPromise) return this.nativeListenersPromise;
		this.nativeListenersPromise = (async () => {
			const added = [];
			try {
				added.push(await NativeBt.addListener("connected", (info) => {
					this.lineBuffer.reset();
					this.setStatus("connected", info.role, info.name || info.address || "Bluetooth");
				}));
				added.push(await NativeBt.addListener("disconnected", (info) => {
					this.lineBuffer.reset();
					this.setStatus("idle", null, "");
					this.callbacks.onDisconnect(info?.reason);
				}));
				added.push(await NativeBt.addListener("message", (info) => {
					if (info?.data) this.lineBuffer.push(info.data);
				}));
				added.push(await NativeBt.addListener("error", (info) => {
					this.setStatus("error", null, "", info?.message || "Bluetooth error");
				}));
				this.nativeListeners.push(...added);
				this.nativeReady = true;
			} catch (err) {
				for (const h of added) try {
					await h.remove();
				} catch {}
				this.nativeReady = false;
				throw err;
			} finally {
				this.nativeListenersPromise = null;
			}
		})();
		return this.nativeListenersPromise;
	}
	async checkNativeAvailability() {
		if (!isNativeBluetoothAvailable()) return {
			supported: false,
			enabled: false,
			permissionGranted: false
		};
		try {
			await this.ensureNativeListeners();
			return await NativeBt.isAvailable();
		} catch {
			return {
				supported: false,
				enabled: false,
				permissionGranted: false
			};
		}
	}
	async requestPermissions() {
		if (!isNativeBluetoothAvailable()) return false;
		try {
			const res = await NativeBt.requestBluetoothPermissions();
			return Boolean(res.granted);
		} catch {
			return false;
		}
	}
	async openSettings() {
		if (!isNativeBluetoothAvailable()) return;
		try {
			await NativeBt.openBluetoothSettings();
		} catch {}
	}
	async getPairedDevices() {
		if (!isNativeBluetoothAvailable()) return [];
		try {
			await this.ensureNativeListeners();
			const res = await NativeBt.getPairedDevices();
			return Array.isArray(res.devices) ? res.devices : [];
		} catch {
			return [];
		}
	}
	async startHost() {
		if (!isNativeBluetoothAvailable()) {
			this.setStatus("error", null, "", "host_requires_android");
			return false;
		}
		try {
			await this.ensureNativeListeners();
			if (!(await NativeBt.requestBluetoothPermissions()).granted) {
				this.setStatus("error", null, "", "permission_denied");
				return false;
			}
			const avail = await NativeBt.isAvailable();
			if (!avail.supported) {
				this.setStatus("error", null, "", "bt_unsupported");
				return false;
			}
			if (!avail.enabled) {
				this.setStatus("error", null, "", "bt_disabled");
				return false;
			}
			this.lineBuffer.reset();
			if (!(await NativeBt.startHost())?.started) {
				if (this.status !== "error") this.setStatus("error", null, "", "host_failed");
				return false;
			}
			if (this.status !== "connected") this.setStatus("hosting", "host", "");
			return true;
		} catch (err) {
			const msg = err instanceof Error ? err.message : "host_failed";
			this.setStatus("error", null, "", msg);
			return false;
		}
	}
	async connectNative(device) {
		if (!isNativeBluetoothAvailable()) {
			this.setStatus("error", null, "", "host_requires_android");
			return false;
		}
		try {
			await this.ensureNativeListeners();
			if (!(await NativeBt.requestBluetoothPermissions()).granted) {
				this.setStatus("error", null, "", "permission_denied");
				return false;
			}
			if (!(await NativeBt.isAvailable()).enabled) {
				this.setStatus("error", null, "", "bt_disabled");
				return false;
			}
			this.lineBuffer.reset();
			this.setStatus("connecting", "guest", device.name || device.address);
			const res = await NativeBt.connect({ address: device.address });
			if (res.connected) {
				if (this.status !== "connected") this.setStatus("connected", "guest", res.name || device.name || device.address);
				return true;
			}
			this.setStatus("error", null, "", "connect_failed");
			return false;
		} catch (err) {
			const msg = err instanceof Error ? err.message : "connect_failed";
			this.setStatus("error", null, "", msg);
			return false;
		}
	}
	async connectWebBluetooth() {
		const bt = navigator.bluetooth;
		if (!bt) {
			this.setStatus("error", null, "", "bt_unsupported");
			return false;
		}
		try {
			this.setStatus("connecting", "guest", "");
			const device = await bt.requestDevice({
				filters: [{ services: [BT_SERVICE_UUID] }],
				optionalServices: [BT_SERVICE_UUID]
			});
			if (!device.gatt) {
				this.setStatus("error", null, "", "connect_failed");
				return false;
			}
			device.addEventListener("gattserverdisconnected", () => {
				this.webDevice = null;
				this.webTxChar = null;
				this.lineBuffer.reset();
				this.setStatus("idle", null, "");
				this.callbacks.onDisconnect("gatt_disconnected");
			});
			const service = await (await device.gatt.connect()).getPrimaryService(BT_SERVICE_UUID);
			const txChar = await service.getCharacteristic(BT_TX_CHAR_UUID);
			const rxChar = await service.getCharacteristic(BT_RX_CHAR_UUID);
			await rxChar.startNotifications();
			rxChar.addEventListener("characteristicvaluechanged", () => {
				const val = rxChar.value;
				if (!val || !this.webDecoder) return;
				const text = this.webDecoder.decode(val, { stream: true });
				this.lineBuffer.push(text);
			});
			this.webDevice = device;
			this.webTxChar = txChar;
			this.lineBuffer.reset();
			this.setStatus("connected", "guest", device.name || "Bluetooth");
			return true;
		} catch (err) {
			if ((err instanceof Error ? err.name : "") === "NotFoundError") {
				this.setStatus("idle", null, "");
				return false;
			}
			const msg = err instanceof Error ? err.message : "connect_failed";
			this.setStatus("error", null, "", msg);
			return false;
		}
	}
	send(packet) {
		if (this.status !== "connected") return;
		const isState = packet.t === "state";
		if (isNativeBluetoothAvailable()) {
			if (isState && this.pendingNativeState >= 2) return;
			if (isState) this.pendingNativeState += 1;
			const encoded = encodeBtPacket(packet);
			NativeBt.send({ data: encoded }).catch(() => {}).finally(() => {
				if (isState && this.pendingNativeState > 0) this.pendingNativeState -= 1;
			});
			return;
		}
		if (this.webTxChar && this.webEncoder) {
			if (isState && this.webStateInFlight) return;
			if (isState) this.webStateInFlight = true;
			const encoded = encodeBtPacket(packet);
			const bytes = this.webEncoder.encode(encoded);
			const chunkSize = 180;
			this.sendingQueue = this.sendingQueue.then(async () => {
				if (!this.webTxChar) return;
				for (let offset = 0; offset < bytes.length; offset += chunkSize) {
					const slice = bytes.slice(offset, offset + chunkSize);
					if (this.webTxChar.writeValueWithoutResponse) await this.webTxChar.writeValueWithoutResponse(slice);
					else await this.webTxChar.writeValue(slice);
				}
			}).catch(() => {}).finally(() => {
				if (isState) this.webStateInFlight = false;
			});
		}
	}
	async disconnect(notifyPeer = true) {
		if (notifyPeer && this.status === "connected") try {
			this.send({ t: "bye" });
		} catch {}
		this.lineBuffer.reset();
		if (isNativeBluetoothAvailable()) try {
			await NativeBt.disconnect();
		} catch {}
		if (this.webDevice?.gatt?.connected) try {
			this.webDevice.gatt.disconnect();
		} catch {}
		this.webDevice = null;
		this.webTxChar = null;
		this.setStatus("idle", null, "");
	}
	async destroy() {
		if (this.nativeListenersPromise) try {
			await this.nativeListenersPromise;
		} catch {}
		await this.disconnect(false);
		for (const h of this.nativeListeners) try {
			await h.remove();
		} catch {}
		this.nativeListeners = [];
		this.nativeReady = false;
	}
};
// src/game/audio.ts
function midiToHz(midi) {
	return 440 * Math.pow(2, (midi - 69) / 12);
}
var THEME_TRACKS = {
	meadow: {
		stepMs: 165,
		leadType: "triangle",
		arpType: "sine",
		bassType: "triangle",
		leadVol: .048,
		arpVol: .022,
		bassVol: .046,
		drumVol: .042,
		melody: [
			72,
			0,
			76,
			79,
			81,
			0,
			79,
			76,
			74,
			0,
			77,
			79,
			76,
			0,
			72,
			0,
			72,
			74,
			76,
			79,
			84,
			0,
			81,
			79,
			77,
			76,
			74,
			72,
			74,
			0,
			71,
			0
		],
		arp: [
			60,
			64,
			67,
			64,
			65,
			69,
			72,
			69,
			62,
			65,
			69,
			65,
			60,
			64,
			67,
			64,
			60,
			64,
			67,
			64,
			69,
			72,
			76,
			72,
			65,
			69,
			72,
			69,
			67,
			71,
			74,
			71
		],
		bass: [
			48,
			0,
			48,
			0,
			53,
			0,
			53,
			0,
			50,
			0,
			50,
			0,
			48,
			0,
			55,
			0,
			48,
			0,
			52,
			0,
			57,
			0,
			57,
			0,
			53,
			0,
			50,
			0,
			55,
			0,
			55,
			0
		],
		drums: [
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			3,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0,
			1,
			1,
			3,
			0,
			2,
			0,
			3,
			2
		]
	},
	forest: {
		stepMs: 185,
		leadType: "sine",
		arpType: "triangle",
		bassType: "sine",
		leadVol: .056,
		arpVol: .021,
		bassVol: .05,
		drumVol: .028,
		melody: [
			74,
			0,
			77,
			79,
			81,
			0,
			79,
			77,
			76,
			0,
			72,
			74,
			77,
			0,
			0,
			0,
			81,
			0,
			84,
			81,
			79,
			0,
			77,
			76,
			74,
			76,
			77,
			74,
			72,
			0,
			69,
			0
		],
		arp: [
			62,
			65,
			69,
			65,
			62,
			67,
			70,
			67,
			60,
			64,
			67,
			64,
			62,
			65,
			69,
			65,
			65,
			69,
			72,
			69,
			60,
			64,
			67,
			64,
			62,
			65,
			69,
			65,
			57,
			60,
			64,
			60
		],
		bass: [
			50,
			0,
			0,
			50,
			46,
			0,
			0,
			46,
			48,
			0,
			0,
			48,
			50,
			0,
			53,
			0,
			53,
			0,
			0,
			53,
			48,
			0,
			0,
			48,
			50,
			0,
			46,
			0,
			45,
			0,
			52,
			0
		],
		drums: [
			1,
			0,
			3,
			0,
			0,
			3,
			0,
			0,
			1,
			0,
			3,
			0,
			0,
			3,
			3,
			0,
			1,
			0,
			3,
			0,
			0,
			3,
			0,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0
		]
	},
	desert: {
		stepMs: 170,
		leadType: "square",
		arpType: "triangle",
		bassType: "sawtooth",
		leadVol: .024,
		arpVol: .024,
		bassVol: .02,
		drumVol: .044,
		melody: [
			74,
			0,
			75,
			78,
			79,
			0,
			78,
			75,
			74,
			75,
			74,
			70,
			69,
			0,
			0,
			0,
			74,
			0,
			78,
			79,
			81,
			0,
			79,
			78,
			75,
			74,
			75,
			78,
			74,
			0,
			69,
			0
		],
		arp: [
			62,
			66,
			69,
			66,
			63,
			67,
			70,
			67,
			62,
			66,
			69,
			66,
			57,
			62,
			66,
			62,
			62,
			66,
			69,
			66,
			67,
			70,
			74,
			70,
			63,
			67,
			70,
			67,
			62,
			66,
			69,
			66
		],
		bass: [
			38,
			0,
			38,
			45,
			39,
			0,
			39,
			0,
			38,
			0,
			45,
			0,
			33,
			0,
			38,
			0,
			38,
			0,
			38,
			45,
			43,
			0,
			43,
			0,
			39,
			0,
			43,
			0,
			38,
			0,
			45,
			0
		],
		drums: [
			1,
			0,
			2,
			1,
			0,
			2,
			3,
			2,
			1,
			0,
			2,
			0,
			1,
			3,
			2,
			0,
			1,
			0,
			2,
			1,
			0,
			2,
			3,
			2,
			1,
			2,
			3,
			1,
			2,
			0,
			3,
			2
		]
	},
	volcano: {
		stepMs: 145,
		leadType: "square",
		arpType: "sawtooth",
		bassType: "sawtooth",
		leadVol: .025,
		arpVol: .014,
		bassVol: .026,
		drumVol: .052,
		melody: [
			76,
			76,
			0,
			79,
			80,
			0,
			79,
			76,
			74,
			0,
			72,
			74,
			76,
			0,
			0,
			71,
			76,
			0,
			81,
			80,
			79,
			0,
			76,
			74,
			72,
			74,
			76,
			71,
			69,
			71,
			72,
			0
		],
		arp: [
			64,
			67,
			71,
			64,
			60,
			64,
			67,
			60,
			62,
			65,
			69,
			62,
			59,
			63,
			66,
			59,
			64,
			67,
			71,
			64,
			65,
			69,
			72,
			65,
			60,
			64,
			67,
			60,
			59,
			62,
			66,
			63
		],
		bass: [
			40,
			40,
			40,
			0,
			48,
			48,
			0,
			48,
			43,
			43,
			0,
			43,
			47,
			0,
			47,
			45,
			40,
			40,
			40,
			0,
			41,
			41,
			0,
			41,
			48,
			0,
			45,
			0,
			47,
			47,
			47,
			0
		],
		drums: [
			1,
			3,
			2,
			3,
			1,
			1,
			2,
			3,
			1,
			3,
			2,
			3,
			1,
			3,
			2,
			2,
			1,
			3,
			2,
			3,
			1,
			1,
			2,
			3,
			1,
			2,
			1,
			3,
			2,
			2,
			1,
			2
		]
	},
	sky: {
		stepMs: 160,
		leadType: "sine",
		arpType: "triangle",
		bassType: "sine",
		leadVol: .056,
		arpVol: .024,
		bassVol: .044,
		drumVol: .024,
		melody: [
			79,
			0,
			83,
			86,
			88,
			0,
			86,
			83,
			81,
			0,
			84,
			81,
			79,
			0,
			74,
			0,
			83,
			0,
			86,
			91,
			88,
			0,
			86,
			84,
			83,
			81,
			79,
			78,
			79,
			0,
			0,
			0
		],
		arp: [
			67,
			71,
			74,
			79,
			64,
			67,
			71,
			76,
			69,
			72,
			76,
			72,
			67,
			71,
			74,
			71,
			67,
			71,
			74,
			79,
			60,
			64,
			67,
			72,
			69,
			72,
			74,
			78,
			67,
			71,
			74,
			79
		],
		bass: [
			55,
			0,
			0,
			55,
			52,
			0,
			0,
			52,
			57,
			0,
			0,
			54,
			55,
			0,
			50,
			0,
			55,
			0,
			0,
			55,
			48,
			0,
			0,
			48,
			50,
			0,
			54,
			0,
			55,
			0,
			0,
			0
		],
		drums: [
			1,
			0,
			3,
			0,
			3,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			3,
			0,
			3,
			0,
			1,
			0,
			3,
			3,
			2,
			0,
			3,
			0
		]
	},
	fortress: {
		stepMs: 158,
		leadType: "sawtooth",
		arpType: "square",
		bassType: "triangle",
		leadVol: .022,
		arpVol: .013,
		bassVol: .052,
		drumVol: .048,
		melody: [
			72,
			0,
			75,
			79,
			80,
			0,
			79,
			75,
			74,
			0,
			77,
			74,
			71,
			0,
			67,
			0,
			72,
			75,
			79,
			84,
			83,
			0,
			79,
			75,
			74,
			75,
			74,
			72,
			71,
			0,
			72,
			0
		],
		arp: [
			60,
			63,
			67,
			63,
			56,
			60,
			63,
			60,
			58,
			62,
			65,
			62,
			55,
			59,
			62,
			59,
			60,
			63,
			67,
			63,
			60,
			63,
			67,
			63,
			56,
			60,
			63,
			60,
			55,
			59,
			62,
			59
		],
		bass: [
			48,
			0,
			48,
			0,
			44,
			0,
			44,
			0,
			46,
			0,
			46,
			0,
			43,
			0,
			43,
			47,
			48,
			0,
			48,
			0,
			41,
			0,
			41,
			0,
			44,
			0,
			41,
			0,
			43,
			0,
			43,
			0
		],
		drums: [
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			1,
			1,
			0,
			3,
			0,
			2,
			0,
			2,
			3,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			1,
			1,
			1,
			2,
			0,
			2,
			3,
			2,
			0
		]
	},
	night: {
		stepMs: 198,
		leadType: "triangle",
		arpType: "sine",
		bassType: "sine",
		leadVol: .044,
		arpVol: .02,
		bassVol: .042,
		drumVol: .022,
		melody: [
			69,
			0,
			72,
			76,
			77,
			0,
			76,
			72,
			74,
			0,
			71,
			69,
			68,
			0,
			0,
			0,
			76,
			0,
			79,
			77,
			76,
			0,
			72,
			71,
			69,
			71,
			72,
			68,
			69,
			0,
			0,
			0
		],
		arp: [
			57,
			60,
			64,
			69,
			53,
			57,
			60,
			65,
			50,
			53,
			57,
			62,
			52,
			56,
			59,
			64,
			57,
			60,
			64,
			69,
			53,
			57,
			60,
			65,
			50,
			53,
			57,
			60,
			52,
			56,
			59,
			64
		],
		bass: [
			45,
			0,
			0,
			45,
			41,
			0,
			0,
			41,
			50,
			0,
			0,
			50,
			40,
			0,
			44,
			0,
			45,
			0,
			0,
			45,
			41,
			0,
			0,
			41,
			45,
			0,
			40,
			0,
			45,
			0,
			0,
			0
		],
		drums: [
			1,
			0,
			0,
			3,
			0,
			0,
			3,
			0,
			1,
			0,
			0,
			3,
			2,
			0,
			3,
			0,
			1,
			0,
			0,
			3,
			0,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0
		]
	},
	ice: {
		stepMs: 175,
		leadType: "sine",
		arpType: "triangle",
		bassType: "triangle",
		leadVol: .052,
		arpVol: .022,
		bassVol: .04,
		drumVol: .024,
		melody: [
			77,
			0,
			81,
			84,
			88,
			0,
			84,
			81,
			83,
			0,
			79,
			81,
			84,
			0,
			0,
			0,
			89,
			0,
			88,
			84,
			81,
			0,
			79,
			77,
			79,
			81,
			84,
			81,
			77,
			0,
			72,
			0
		],
		arp: [
			65,
			69,
			72,
			77,
			65,
			69,
			72,
			77,
			67,
			71,
			74,
			79,
			64,
			67,
			72,
			76,
			65,
			69,
			72,
			77,
			62,
			65,
			69,
			74,
			67,
			71,
			74,
			79,
			65,
			69,
			72,
			76
		],
		bass: [
			53,
			0,
			0,
			53,
			53,
			0,
			48,
			0,
			55,
			0,
			0,
			55,
			48,
			0,
			52,
			0,
			53,
			0,
			0,
			53,
			50,
			0,
			0,
			50,
			55,
			0,
			52,
			0,
			53,
			0,
			48,
			0
		],
		drums: [
			1,
			0,
			3,
			3,
			0,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			3,
			1,
			0,
			3,
			3,
			0,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			3,
			0,
			0
		]
	},
	ocean: {
		stepMs: 192,
		leadType: "sine",
		arpType: "sine",
		bassType: "triangle",
		leadVol: .056,
		arpVol: .024,
		bassVol: .048,
		drumVol: .026,
		melody: [
			67,
			0,
			71,
			74,
			79,
			0,
			76,
			74,
			71,
			0,
			74,
			72,
			69,
			0,
			0,
			0,
			74,
			0,
			76,
			79,
			81,
			0,
			79,
			76,
			74,
			72,
			71,
			69,
			67,
			0,
			71,
			0
		],
		arp: [
			55,
			59,
			62,
			67,
			55,
			60,
			64,
			67,
			52,
			55,
			59,
			64,
			57,
			60,
			64,
			69,
			55,
			59,
			62,
			67,
			60,
			64,
			67,
			72,
			57,
			60,
			64,
			69,
			50,
			55,
			59,
			62
		],
		bass: [
			43,
			0,
			0,
			43,
			48,
			0,
			0,
			48,
			40,
			0,
			0,
			40,
			45,
			0,
			50,
			0,
			43,
			0,
			0,
			43,
			48,
			0,
			45,
			0,
			50,
			0,
			45,
			0,
			43,
			0,
			38,
			0
		],
		drums: [
			1,
			0,
			0,
			3,
			0,
			1,
			3,
			0,
			1,
			0,
			0,
			3,
			2,
			0,
			0,
			3,
			1,
			0,
			0,
			3,
			0,
			1,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			0,
			3,
			0
		]
	},
	factory: {
		stepMs: 145,
		leadType: "sawtooth",
		arpType: "square",
		bassType: "sawtooth",
		leadVol: .022,
		arpVol: .015,
		bassVol: .028,
		drumVol: .05,
		melody: [
			64,
			64,
			71,
			64,
			72,
			0,
			71,
			67,
			64,
			64,
			69,
			67,
			66,
			0,
			63,
			0,
			64,
			71,
			76,
			75,
			76,
			0,
			71,
			67,
			69,
			67,
			66,
			64,
			63,
			66,
			64,
			0
		],
		arp: [
			52,
			55,
			59,
			64,
			52,
			55,
			59,
			64,
			48,
			52,
			55,
			60,
			47,
			51,
			54,
			59,
			52,
			55,
			59,
			64,
			55,
			59,
			62,
			67,
			45,
			48,
			52,
			57,
			47,
			51,
			54,
			59
		],
		bass: [
			40,
			0,
			40,
			43,
			40,
			0,
			47,
			0,
			36,
			0,
			36,
			40,
			35,
			0,
			42,
			0,
			40,
			0,
			40,
			47,
			43,
			0,
			43,
			0,
			33,
			0,
			40,
			0,
			35,
			39,
			40,
			0
		],
		drums: [
			1,
			3,
			2,
			3,
			1,
			3,
			2,
			3,
			1,
			3,
			2,
			3,
			1,
			1,
			2,
			3,
			1,
			3,
			2,
			3,
			1,
			3,
			2,
			3,
			1,
			2,
			1,
			3,
			2,
			2,
			1,
			3
		]
	},
	crystal: {
		stepMs: 162,
		leadType: "triangle",
		arpType: "sine",
		bassType: "sine",
		leadVol: .05,
		arpVol: .025,
		bassVol: .044,
		drumVol: .025,
		melody: [
			73,
			0,
			76,
			80,
			85,
			0,
			83,
			80,
			78,
			0,
			76,
			73,
			75,
			0,
			0,
			0,
			80,
			0,
			83,
			85,
			88,
			0,
			85,
			80,
			78,
			80,
			83,
			78,
			76,
			0,
			73,
			0
		],
		arp: [
			61,
			64,
			68,
			73,
			56,
			61,
			64,
			68,
			54,
			57,
			61,
			66,
			56,
			60,
			63,
			68,
			61,
			64,
			68,
			73,
			59,
			63,
			66,
			71,
			57,
			61,
			64,
			69,
			56,
			60,
			63,
			68
		],
		bass: [
			49,
			0,
			0,
			49,
			44,
			0,
			0,
			44,
			42,
			0,
			0,
			42,
			44,
			0,
			48,
			0,
			49,
			0,
			0,
			49,
			47,
			0,
			0,
			47,
			45,
			0,
			42,
			0,
			44,
			0,
			49,
			0
		],
		drums: [
			1,
			0,
			3,
			0,
			3,
			0,
			2,
			3,
			1,
			0,
			3,
			0,
			0,
			3,
			2,
			0,
			1,
			0,
			3,
			0,
			3,
			0,
			2,
			3,
			1,
			3,
			0,
			3,
			2,
			0,
			3,
			3
		]
	},
	space: {
		stepMs: 140,
		leadType: "square",
		arpType: "triangle",
		bassType: "sawtooth",
		leadVol: .025,
		arpVol: .022,
		bassVol: .026,
		drumVol: .044,
		melody: [
			78,
			0,
			81,
			85,
			86,
			0,
			85,
			81,
			76,
			0,
			80,
			83,
			81,
			0,
			0,
			0,
			81,
			85,
			88,
			90,
			88,
			0,
			85,
			81,
			83,
			81,
			80,
			76,
			78,
			0,
			73,
			0
		],
		arp: [
			54,
			57,
			61,
			66,
			54,
			57,
			61,
			66,
			52,
			56,
			59,
			64,
			57,
			61,
			64,
			69,
			57,
			61,
			64,
			69,
			50,
			54,
			57,
			62,
			52,
			56,
			59,
			64,
			54,
			57,
			61,
			66
		],
		bass: [
			42,
			42,
			0,
			42,
			45,
			0,
			42,
			0,
			40,
			40,
			0,
			40,
			45,
			0,
			49,
			0,
			45,
			45,
			0,
			45,
			38,
			0,
			42,
			0,
			40,
			40,
			44,
			0,
			42,
			0,
			37,
			0
		],
		drums: [
			1,
			0,
			3,
			1,
			2,
			0,
			3,
			0,
			1,
			0,
			3,
			0,
			2,
			1,
			3,
			3,
			1,
			0,
			3,
			1,
			2,
			0,
			3,
			0,
			1,
			1,
			2,
			0,
			2,
			3,
			2,
			3
		]
	}
};
var SoundEngine = class {
	constructor() {
		this.ctx = null;
		this.masterGain = null;
		this.noiseBuffer = null;
		this.muted = false;
		this.musicEnabled = true;
		this.musicTimer = null;
		this.currentTheme = "meadow";
		this.nextNoteTime = 0;
		this.stepIndex = 0;
		this.visibilityBound = false;
	}
	unlock() {
		if (typeof window === "undefined") return;
		if (!this.ctx) {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return;
			this.ctx = new AudioCtx();
			this.masterGain = this.ctx.createGain();
			this.masterGain.gain.value = this.muted ? 0 : .9;
			this.masterGain.connect(this.ctx.destination);
			this.noiseBuffer = this.createNoiseBuffer(this.ctx);
		}
		if (!this.visibilityBound) {
			this.visibilityBound = true;
			document.addEventListener("visibilitychange", () => {
				if (!this.ctx) return;
				if (document.hidden) this.ctx.suspend().catch(() => {});
				else if (!this.muted) this.ctx.resume().catch(() => {});
			});
		}
		if (this.ctx.state === "suspended" && !document.hidden) this.ctx.resume().catch(() => {});
	}
	createNoiseBuffer(ctx) {
		const length = Math.floor(ctx.sampleRate * .25);
		const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
		return buffer;
	}
	isMuted() {
		return this.muted;
	}
	isMusicEnabled() {
		return this.musicEnabled;
	}
	setMuted(muted) {
		this.muted = muted;
		if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(muted ? 0 : .9, this.ctx.currentTime, .015);
		if (muted) this.stopMusic();
	}
	toggleMute() {
		this.setMuted(!this.muted);
		return this.muted;
	}
	toggleMusic() {
		this.musicEnabled = !this.musicEnabled;
		if (!this.musicEnabled) this.stopMusic();
		return this.musicEnabled;
	}
	startMusic(theme = "meadow") {
		this.currentTheme = theme;
		if (this.muted || !this.musicEnabled) return;
		this.stopMusic();
		if (!this.ctx) return;
		this.stepIndex = 0;
		this.nextNoteTime = this.ctx.currentTime + .04;
		const scheduleAheadSec = .14;
		this.musicTimer = window.setInterval(() => {
			if (this.muted || !this.musicEnabled || !this.ctx || this.ctx.state !== "running") return;
			const track = THEME_TRACKS[this.currentTheme] ?? THEME_TRACKS.meadow;
			const stepSec = track.stepMs / 1e3;
			if (this.nextNoteTime < this.ctx.currentTime - .15) this.nextNoteTime = this.ctx.currentTime + .02;
			while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadSec) {
				this.scheduleStep(track, this.stepIndex, this.nextNoteTime, stepSec);
				this.nextNoteTime += stepSec;
				this.stepIndex = (this.stepIndex + 1) % 32;
			}
		}, 35);
	}
	scheduleStep(track, step, time, stepSec) {
		const leadMidi = track.melody[step];
		if (leadMidi > 0) this.scheduleTone(midiToHz(leadMidi), track.leadType, time, stepSec * .88, track.leadVol, .992);
		const arpMidi = track.arp[step];
		if (arpMidi > 0) this.scheduleTone(midiToHz(arpMidi), track.arpType, time, stepSec * .65, track.arpVol);
		const bassMidi = track.bass[step];
		if (bassMidi > 0) this.scheduleTone(midiToHz(bassMidi), track.bassType, time, stepSec * 1.15, track.bassVol);
		const drum = track.drums[step];
		if (drum === 1) this.scheduleKick(time, track.drumVol);
		else if (drum === 2) this.scheduleSnare(time, track.drumVol * .72);
		else if (drum === 3) this.scheduleHat(time, track.drumVol * .42);
	}
	stopMusic() {
		if (this.musicTimer !== null) {
			window.clearInterval(this.musicTimer);
			this.musicTimer = null;
		}
	}
	pitchJitter(base, pct = .08) {
		return base * (1 + (Math.random() * 2 - 1) * pct);
	}
	scheduleTone(freq, type, startTime, duration, volume, slideEndRatio) {
		if (!this.ctx || !this.masterGain) return;
		const osc = this.ctx.createOscillator();
		const gain = this.ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(Math.max(40, freq), startTime);
		if (slideEndRatio && slideEndRatio > 0) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * slideEndRatio), startTime + duration);
		gain.gain.setValueAtTime(1e-4, startTime);
		gain.gain.linearRampToValueAtTime(volume, startTime + .01);
		gain.gain.exponentialRampToValueAtTime(1e-4, startTime + duration);
		osc.connect(gain);
		gain.connect(this.masterGain);
		osc.onended = () => {
			osc.disconnect();
			gain.disconnect();
		};
		osc.start(startTime);
		osc.stop(startTime + duration + .02);
	}
	scheduleKick(startTime, volume) {
		if (!this.ctx || !this.masterGain) return;
		const osc = this.ctx.createOscillator();
		const gain = this.ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(145, startTime);
		osc.frequency.exponentialRampToValueAtTime(42, startTime + .09);
		gain.gain.setValueAtTime(volume, startTime);
		gain.gain.exponentialRampToValueAtTime(1e-4, startTime + .11);
		osc.connect(gain);
		gain.connect(this.masterGain);
		osc.onended = () => {
			osc.disconnect();
			gain.disconnect();
		};
		osc.start(startTime);
		osc.stop(startTime + .12);
	}
	scheduleSnare(startTime, volume) {
		if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
		const src = this.ctx.createBufferSource();
		src.buffer = this.noiseBuffer;
		const filter = this.ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(1900, startTime);
		filter.Q.value = 1.2;
		const gain = this.ctx.createGain();
		gain.gain.setValueAtTime(volume, startTime);
		gain.gain.exponentialRampToValueAtTime(1e-4, startTime + .09);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(this.masterGain);
		src.onended = () => {
			src.disconnect();
			filter.disconnect();
			gain.disconnect();
		};
		src.start(startTime);
		src.stop(startTime + .1);
	}
	scheduleHat(startTime, volume) {
		if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
		const src = this.ctx.createBufferSource();
		src.buffer = this.noiseBuffer;
		const filter = this.ctx.createBiquadFilter();
		filter.type = "highpass";
		filter.frequency.setValueAtTime(6200, startTime);
		const gain = this.ctx.createGain();
		gain.gain.setValueAtTime(volume, startTime);
		gain.gain.exponentialRampToValueAtTime(1e-4, startTime + .045);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(this.masterGain);
		src.onended = () => {
			src.disconnect();
			filter.disconnect();
			gain.disconnect();
		};
		src.start(startTime);
		src.stop(startTime + .05);
	}
	playTone(freq, type, duration, volume, slideEndRatio, delaySec = 0) {
		if (this.muted || !this.ctx || this.ctx.state !== "running") return;
		this.scheduleTone(freq, type, this.ctx.currentTime + delaySec, duration, volume, slideEndRatio);
	}
	playJump(isDouble = false) {
		const base = isDouble ? 420 : 280;
		this.playTone(this.pitchJitter(base), "triangle", .14, .09, 1.9);
	}
	playPluck() {
		this.playTone(this.pitchJitter(240), "sine", .11, .11, 2.5);
	}
	playThrow() {
		this.playTone(this.pitchJitter(340), "triangle", .12, .08, .6);
	}
	playPineapple() {
		this.playTone(this.pitchJitter(520), "square", .09, .045, .45);
		this.playTone(this.pitchJitter(320), "triangle", .12, .07, 1.5);
	}
	playCoin() {
		this.playTone(987.77, "sine", .08, .075);
		this.playTone(1318.51, "sine", .16, .07, void 0, .055);
	}
	playPowerUp() {
		[
			523.25,
			659.25,
			783.99,
			1046.5
		].forEach((n, i) => {
			this.playTone(n, "triangle", .14, .085, void 0, i * .055);
		});
	}
	playStomp() {
		this.playTone(this.pitchJitter(190), "triangle", .13, .12, .4);
	}
	playBossHit() {
		this.playTone(165, "square", .12, .08, .48);
		this.playTone(290, "sawtooth", .14, .06, .55, .04);
	}
	playKo() {
		this.playTone(this.pitchJitter(300), "square", .1, .06, .35);
		this.playTone(540, "triangle", .14, .075, 1.4, .045);
	}
	playHurt() {
		this.playTone(300, "sawtooth", .22, .075, .42);
	}
	playShieldBreak() {
		this.playTone(620, "triangle", .18, .09, .3);
	}
	playSplash() {
		this.playTone(this.pitchJitter(210), "sine", .14, .07, 1.65);
	}
	playPow() {
		this.playTone(150, "sawtooth", .32, .12, .25);
	}
	playRevive() {
		this.playTone(440, "sine", .1, .08);
		this.playTone(659.25, "sine", .12, .08, void 0, .06);
		this.playTone(880, "sine", .2, .09, void 0, .12);
	}
	playVictory() {
		const notes = [
			523.25,
			659.25,
			783.99,
			1046.5,
			783.99,
			1046.5
		];
		const times = [
			0,
			.09,
			.18,
			.28,
			.42,
			.52
		];
		notes.forEach((n, i) => {
			this.playTone(n, "triangle", .24, .1, void 0, times[i]);
		});
	}
	playDefeat() {
		[
			392,
			349.23,
			329.63,
			261.63
		].forEach((n, i) => {
			this.playTone(n, "triangle", .24, .085, void 0, i * .15);
		});
	}
};
var sound = new SoundEngine();
// src/game/engine.ts
var PARTICLE_POOL_SIZE = 180;
var TEXT_POOL_SIZE = 32;
function cloneTiles(level) {
	return {
		...level,
		tiles: level.tiles.map((row) => row.slice())
	};
}
var GameEngine = class {
	constructor(canvas, onHudUpdate) {
		this.rafId = null;
		this.lastTimestamp = 0;
		this.hudEmitAccum = 0;
		this.worldTime = 0;
		this.phase = "title";
		this.mode = "1p";
		this.levelIndex = 0;
		this.skinP1 = "scarf";
		this.skinP2 = "dj";
		this.unlockedSkins = [...STARTER_SKINS];
		this.newlyUnlockedSkin = null;
		this.highestUnlocked = 0;
		this.cheatMode = false;
		this.savedHats = {};
		this.modalOpen = false;
		this.physicsAccum = 0;
		this.bestScore = 0;
		this.level = cloneTiles(LEVELS[0]);
		this.players = [];
		this.enemies = [];
		this.tufts = [];
		this.pickups = [];
		this.projectiles = [];
		this.platforms = [];
		this.rewards = /* @__PURE__ */ new Map();
		this.particles = [];
		this.particleCursor = 0;
		this.floatingTexts = [];
		this.textCursor = 0;
		this.nextId = 1;
		this.elapsed = 0;
		this.damageTaken = 0;
		this.maxReachedX = 0;
		this.hitstopTimer = 0;
		this.trauma = 0;
		this.camX = 0;
		this.camY = 0;
		this.viewW = 1280;
		this.viewH = 720;
		this.toastText = "";
		this.toastTimer = 0;
		this.lastHudSig = "";
		this.lang = loadLanguage();
		this.keysHeld = /* @__PURE__ */ new Set();
		this.keysJustPressed = /* @__PURE__ */ new Set();
		this.virtualHeld = /* @__PURE__ */ new Set();
		this.virtualJustPressed = /* @__PURE__ */ new Set();
		this.resizeObserver = null;
		this.btRole = null;
		this.btSend = null;
		this.btStateAccum = 0;
		this.btInputAccum = 0;
		this.btInputSeq = 0;
		this.btLatchedJump = false;
		this.btLatchedAction = false;
		this.btLastInputSig = "";
		this.remoteP2Input = {
			mx: 0,
			my: 0,
			jh: false,
			jp: false,
			ap: false,
			seq: 0
		};
		this.tileChanges = /* @__PURE__ */ new Map();
		this.btPrevToast = "";
		this.btSnapTick = 0;
		this.btTileVer = 0;
		this.btSentTileVer = -1;
		this.btLastTuftCount = -1;
		this.btLastRewardCount = -1;
		this.btHudAccum = 0;
		this.handleResize = () => {
			const parent = this.canvas.parentElement;
			const width = parent ? parent.clientWidth : window.innerWidth;
			const height = parent ? parent.clientHeight : window.innerHeight;
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			this.viewW = Math.max(320, width);
			this.viewH = Math.max(320, height);
			this.canvas.width = Math.round(this.viewW * dpr);
			this.canvas.height = Math.round(this.viewH * dpr);
			this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			if (this.level && this.players.length > 0 && this.phase !== "title") this.render();
		};
		this.clearInputs = () => {
			this.keysHeld.clear();
			this.keysJustPressed.clear();
			this.virtualHeld.clear();
			this.virtualJustPressed.clear();
		};
		this.onVisibilityChange = () => {
			if (document.hidden) this.clearInputs();
		};
		this.onKeyDown = (e) => {
			const target = e.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
			const code = e.code;
			if (this.modalOpen) return;
			if ([
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Space"
			].includes(code) || this.phase === "playing" && (code === "Enter" || code === "Slash")) e.preventDefault();
			if (!e.repeat) this.keysJustPressed.add(code);
			this.keysHeld.add(code);
			if (e.repeat) return;
			if (code === "KeyM") {
				this.toggleMute();
				return;
			}
			if (this.phase === "title") {
				if (code === "Enter" || code === "Space") this.startGame();
				return;
			}
			if (code === "Escape" || code === "KeyP") {
				if (this.phase === "playing") this.setPaused(true);
				else if (this.phase === "paused") this.setPaused(false);
				return;
			}
			if (code === "KeyR" && (this.phase === "playing" || this.phase === "paused")) this.restartLevel();
		};
		this.onKeyUp = (e) => {
			this.keysHeld.delete(e.code);
		};
		this.canvas = canvas;
		const ctx = canvas.getContext("2d", { alpha: false });
		if (!ctx) throw new Error("Could not acquire 2D canvas context");
		this.ctx = ctx;
		this.onHudUpdate = onHudUpdate;
		for (let i = 0; i < PARTICLE_POOL_SIZE; i++) this.particles.push({
			active: false,
			x: 0,
			y: 0,
			vx: 0,
			vy: 0,
			size: 4,
			color: "#fff",
			alpha: 1,
			life: 0,
			maxLife: 1,
			gravity: 0,
			shape: "circle"
		});
		for (let i = 0; i < TEXT_POOL_SIZE; i++) this.floatingTexts.push({
			active: false,
			x: 0,
			y: 0,
			vy: -40,
			text: "",
			color: "#fff",
			life: 0,
			maxLife: 1
		});
		try {
			const savedBest = window.localStorage.getItem(STORAGE_BEST_KEY);
			if (savedBest) this.bestScore = Number(savedBest) || 0;
			const savedUnlock = window.localStorage.getItem(STORAGE_UNLOCK_KEY);
			if (savedUnlock !== null) {
				const parsed = Number(savedUnlock);
				if (Number.isFinite(parsed)) this.highestUnlocked = clampLevelIndex(parsed, LEVELS.length);
			}
			const savedSkins = window.localStorage.getItem(STORAGE_UNLOCKED_SKINS_KEY);
			if (savedSkins) {
				const parsed = JSON.parse(savedSkins);
				if (Array.isArray(parsed)) {
					const valid = parsed.filter((id) => typeof id === "string" && Object.hasOwn(SKINS, id));
					this.unlockedSkins = Array.from(/* @__PURE__ */ new Set([...STARTER_SKINS, ...valid]));
				}
			}
			if (window.localStorage.getItem("super_capibara_cheat_v1") === "1") {
				this.cheatMode = true;
				this.highestUnlocked = LEVELS.length - 1;
				this.unlockedSkins = SKIN_LIST.map((s) => s.id);
			}
			const savedHatsRaw = window.localStorage.getItem(STORAGE_HAT_KEY);
			if (savedHatsRaw) {
				const parsed = JSON.parse(savedHatsRaw);
				if (parsed && typeof parsed === "object") for (const key of ["1", "2"]) {
					const entry = parsed[key];
					if (entry && typeof entry.hatId === "string" && Object.hasOwn(FUNNY_HATS, entry.hatId) && typeof entry.hatLevelsLeft === "number" && entry.hatLevelsLeft > 0) this.savedHats[Number(key)] = {
						hatId: entry.hatId,
						hatLevelsLeft: Math.min(3, Math.floor(entry.hatLevelsLeft))
					};
				}
			}
		} catch {}
		this.loadLevel(0, "title");
		this.bindEvents();
		this.handleResize();
	}
	bindEvents() {
		window.addEventListener("keydown", this.onKeyDown, { passive: false });
		window.addEventListener("keyup", this.onKeyUp);
		window.addEventListener("blur", this.clearInputs);
		document.addEventListener("visibilitychange", this.onVisibilityChange);
		if (typeof ResizeObserver !== "undefined") {
			this.resizeObserver = new ResizeObserver(() => this.handleResize());
			this.resizeObserver.observe(this.canvas.parentElement || this.canvas);
		} else window.addEventListener("resize", this.handleResize);
	}
	destroy() {
		if (this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
		sound.stopMusic();
		window.removeEventListener("keydown", this.onKeyDown);
		window.removeEventListener("keyup", this.onKeyUp);
		window.removeEventListener("blur", this.clearInputs);
		document.removeEventListener("visibilitychange", this.onVisibilityChange);
		if (this.resizeObserver) this.resizeObserver.disconnect();
		else window.removeEventListener("resize", this.handleResize);
	}
	startLoop() {
		if (this.rafId !== null) return;
		this.lastTimestamp = performance.now();
		const FIXED_DT = 1 / 60;
		const tick = (now) => {
			const rawDt = (now - this.lastTimestamp) / 1e3;
			this.lastTimestamp = now;
			if (!document.hidden) {
				const dt = clampDt(rawDt);
				if (this.phase === "playing" || this.phase === "victory" || this.phase === "defeat") {
					this.physicsAccum = Math.min(FIXED_DT * 3, this.physicsAccum + dt);
					while (this.physicsAccum >= FIXED_DT) {
						this.update(FIXED_DT);
						this.keysJustPressed.clear();
						this.virtualJustPressed.clear();
						this.physicsAccum -= FIXED_DT;
					}
					this.render();
				}
			}
			this.rafId = requestAnimationFrame(tick);
		};
		this.rafId = requestAnimationFrame(tick);
	}
	setVirtualInput(action, pressed) {
		if (pressed) {
			const wasHeld = this.virtualHeld.has(action);
			this.virtualHeld.add(action);
			if (!wasHeld && (action === "jump" || action === "action")) this.virtualJustPressed.add(action);
			sound.unlock();
		} else this.virtualHeld.delete(action);
	}
	setModalOpen(open) {
		this.modalOpen = open;
		if (open) this.clearInputs();
	}
	setMode(mode) {
		this.mode = mode;
		if (this.phase === "title") this.loadLevel(this.levelIndex, "title");
		else this.emitHud();
	}
	setSkin(playerId, skin) {
		if (!this.unlockedSkins.includes(skin)) return;
		if (playerId === 1) this.skinP1 = skin;
		else this.skinP2 = skin;
		for (const p of this.players) if (p.id === playerId) p.skin = skin;
		if (this.btRole && this.btSend) this.btSend({
			t: "skin",
			playerId,
			skin
		});
		this.emitHud();
	}
	selectLevel(index, bypassLock = false) {
		const clamped = clampLevelIndex(index, LEVELS.length);
		if (!bypassLock && !isLevelUnlocked(clamped, this.highestUnlocked)) return;
		this.levelIndex = clamped;
		this.loadLevel(clamped, this.phase === "title" ? "title" : "playing");
		if (this.btRole === "host" && this.phase === "title") this.sendBtLobbyState();
	}
	startGame(levelIdx, bypassLock = false) {
		sound.unlock();
		if (this.btRole === "guest") return;
		const clamped = clampLevelIndex(levelIdx !== void 0 ? levelIdx : this.levelIndex, LEVELS.length);
		this.levelIndex = bypassLock ? clamped : Math.min(clamped, this.highestUnlocked);
		this.clearInputs();
		this.loadLevel(this.levelIndex, "playing");
		sound.startMusic(this.level.theme);
		this.canvas.focus?.();
		if (this.btRole === "host" && this.btSend) {
			this.btSend({
				t: "start",
				levelIndex: this.levelIndex,
				skinP1: this.skinP1,
				skinP2: this.skinP2
			});
			this.emitBtState();
		}
	}
	restartLevel() {
		sound.unlock();
		if (this.btRole === "guest") return;
		this.clearInputs();
		this.loadLevel(this.levelIndex, "playing");
		sound.startMusic(this.level.theme);
		if (this.btRole === "host" && this.btSend) {
			this.btSend({ t: "restart" });
			this.emitBtState();
		}
	}
	nextLevel() {
		if (this.btRole === "guest") return;
		const next = (this.levelIndex + 1) % LEVELS.length;
		this.startGame(next);
	}
	goToTitle() {
		sound.stopMusic();
		this.clearInputs();
		if (this.btRole === "host" && this.btSend) this.btSend({ t: "title" });
		this.loadLevel(this.levelIndex, "title");
	}
	setPaused(paused) {
		if (this.btRole === "guest") return;
		if (paused && this.phase === "playing") {
			this.phase = "paused";
			this.clearInputs();
			sound.stopMusic();
			this.syncBodyState();
			this.render();
			this.emitHud();
			if (this.btRole === "host" && this.btSend) this.btSend({
				t: "pause",
				paused: true
			});
		} else if (!paused && this.phase === "paused") {
			this.phase = "playing";
			this.clearInputs();
			sound.startMusic(this.level.theme);
			this.syncBodyState();
			this.emitHud();
			if (this.btRole === "host" && this.btSend) this.btSend({
				t: "pause",
				paused: false
			});
		}
	}
	setBluetoothSession(role, sendFn) {
		this.btRole = role;
		this.btSend = sendFn;
		this.btStateAccum = 0;
		this.btInputAccum = 0;
		this.btLatchedJump = false;
		this.btLatchedAction = false;
		this.btLastInputSig = "";
		this.remoteP2Input = {
			mx: 0,
			my: 0,
			jh: false,
			jp: false,
			ap: false,
			seq: 0
		};
		if (role) {
			this.mode = "2p";
			if (this.phase === "title") this.loadLevel(this.levelIndex, "title");
			if (role === "host") this.sendBtLobbyState();
			else sendFn?.({
				t: "skin",
				playerId: 2,
				skin: this.skinP2
			});
		}
	}
	getBluetoothRole() {
		return this.btRole;
	}
	sendBtLobbyState() {
		if (this.btRole !== "host" || !this.btSend) return;
		this.btSend({
			t: "lobby",
			levelIndex: this.levelIndex,
			skinP1: this.skinP1,
			skinP2: this.skinP2,
			hostUnlocked: this.highestUnlocked
		});
	}
	handleBluetoothPacket(pkt) {
		if (pkt.t === "input" && this.btRole === "host") {
			const incoming = pkt.i;
			this.remoteP2Input = {
				mx: incoming.mx,
				my: incoming.my,
				jh: incoming.jh,
				jp: this.remoteP2Input.jp || incoming.jp,
				ap: this.remoteP2Input.ap || incoming.ap,
				seq: incoming.seq
			};
			return;
		}
		if (pkt.t === "skin") {
			if (Object.hasOwn(SKINS, pkt.skin)) {
				if (pkt.playerId === 1) this.skinP1 = pkt.skin;
				else this.skinP2 = pkt.skin;
				for (const p of this.players) if (p.id === pkt.playerId) p.skin = pkt.skin;
				this.emitHud();
				return { skin: {
					playerId: pkt.playerId,
					skin: pkt.skin
				} };
			}
			return;
		}
		if (this.btRole !== "guest") return;
		if (pkt.t === "lobby") {
			const safeIdx = clampLevelIndex(pkt.levelIndex, LEVELS.length);
			this.levelIndex = safeIdx;
			if (Object.hasOwn(SKINS, pkt.skinP1)) this.skinP1 = pkt.skinP1;
			if (Object.hasOwn(SKINS, pkt.skinP2)) this.skinP2 = pkt.skinP2;
			if (this.phase === "title") {
				this.loadLevel(safeIdx, "title");
				this.btSend?.({
					t: "skin",
					playerId: 2,
					skin: this.skinP2
				});
			}
			return { lobby: {
				levelIndex: safeIdx,
				skinP1: this.skinP1,
				skinP2: this.skinP2,
				hostUnlocked: pkt.hostUnlocked
			} };
		}
		if (pkt.t === "start") {
			sound.unlock();
			this.mode = "2p";
			if (Object.hasOwn(SKINS, pkt.skinP1)) this.skinP1 = pkt.skinP1;
			if (Object.hasOwn(SKINS, pkt.skinP2)) this.skinP2 = pkt.skinP2;
			this.clearInputs();
			this.loadLevel(pkt.levelIndex, "playing");
			sound.startMusic(this.level.theme);
			this.canvas.focus?.();
			return;
		}
		if (pkt.t === "restart") {
			sound.unlock();
			this.clearInputs();
			this.loadLevel(this.levelIndex, "playing");
			sound.startMusic(this.level.theme);
			return;
		}
		if (pkt.t === "pause") {
			if (pkt.paused && this.phase === "playing") {
				this.phase = "paused";
				sound.stopMusic();
				this.syncBodyState();
				this.render();
				this.emitHud();
			} else if (!pkt.paused && this.phase === "paused") {
				this.phase = "playing";
				sound.startMusic(this.level.theme);
				this.syncBodyState();
				this.emitHud();
			}
			return;
		}
		if (pkt.t === "title") {
			sound.stopMusic();
			this.clearInputs();
			this.loadLevel(this.levelIndex, "title");
			return;
		}
		if (pkt.t === "state") this.applyBtSnapshot(pkt.s);
	}
	toggleMute() {
		sound.unlock();
		if (!sound.toggleMute() && this.phase === "playing") sound.startMusic(this.level.theme);
		this.emitHud();
	}
	toggleMusic() {
		sound.unlock();
		if (sound.toggleMusic() && this.phase === "playing") sound.startMusic(this.level.theme);
		this.emitHud();
	}
	syncBodyState() {
		const stateAttr = this.phase === "victory" || this.phase === "defeat" ? "gameover" : this.phase;
		document.body.dataset.state = stateAttr;
		if (this.phase === "victory" || this.phase === "defeat") document.body.dataset.outcome = this.phase;
		else delete document.body.dataset.outcome;
	}
	loadLevel(index, phase) {
		const safeIndex = clampLevelIndex(index, LEVELS.length);
		this.levelIndex = safeIndex;
		this.level = cloneTiles(LEVELS[safeIndex]);
		this.phase = phase;
		this.elapsed = 0;
		this.damageTaken = 0;
		this.hitstopTimer = 0;
		this.trauma = 0;
		this.toastText = "";
		this.toastTimer = 0;
		this.newlyUnlockedSkin = null;
		this.pickups = [];
		this.projectiles = [];
		this.enemies = [];
		this.tufts = [];
		this.platforms = [];
		this.rewards.clear();
		this.tileChanges.clear();
		this.btStateAccum = 0;
		this.btPrevToast = "";
		this.btSnapTick = 0;
		this.btTileVer = 0;
		this.btSentTileVer = -1;
		this.btLastTuftCount = -1;
		this.btLastRewardCount = -1;
		this.btHudAccum = 0;
		for (const p of this.particles) p.active = false;
		for (const t of this.floatingTexts) t.active = false;
		this.players = [this.makePlayer(1, this.skinP1, this.level.spawnP1)];
		if (this.mode === "2p") this.players.push(this.makePlayer(2, this.skinP2, this.level.spawnP2));
		this.maxReachedX = this.players[0].x;
		this.level.tufts.forEach((t, idx) => {
			const runDrift = phase === "playing" ? (Math.random() - .5) * 22 : 0;
			this.tufts.push({
				id: `tuft-${idx}`,
				x: (t.col + .5) * 48 + runDrift,
				y: (t.row + 1) * 48,
				content: t.content,
				plucked: false,
				swayPhase: idx * .9
			});
		});
		for (const r of this.level.rewards) this.rewards.set(`${r.col},${r.row}`, {
			col: r.col,
			row: r.row,
			content: r.content,
			used: false,
			bumpOffset: 0
		});
		for (const c of this.level.coins) {
			const runDrift = phase === "playing" ? (Math.random() - .5) * 28 : 0;
			this.pickups.push({
				id: this.nextId++,
				kind: c.kind || "coin",
				x: c.col * 48 + 10 + runDrift,
				y: c.row * 48 + 10,
				vx: 0,
				vy: 0,
				w: 28,
				h: 28,
				bobPhase: c.col * .5,
				grounded: true,
				ttl: 9999
			});
		}
		for (const pk of this.level.pickups) this.pickups.push({
			id: this.nextId++,
			kind: pk.kind,
			x: pk.col * 48 + 8,
			y: pk.row * 48 + 4,
			vx: 0,
			vy: 0,
			w: 32,
			h: 32,
			bobPhase: pk.col * .7,
			grounded: true,
			ttl: 9999
		});
		for (const e of this.level.enemies) {
			const isBoss = e.kind === "boss";
			const isFlyingEnemy = e.kind === "swooper" || e.kind === "ghost" || e.kind === "crow" || e.kind === "facelessShadow" || e.kind === "snowOwl" || e.kind === "jellyfish" || e.kind === "gearDrone" || e.kind === "sporeBat" || e.kind === "prismWisp" || e.kind === "ufo";
			const w = isBoss ? 68 : 36;
			const h = isBoss ? 76 : 36;
			const runDrift = phase === "playing" && isFlyingEnemy && !isBoss ? (Math.random() - .5) * 28 : 0;
			const x = e.col * 48 + (48 - w) / 2 + runDrift;
			const facing = phase === "playing" && !isBoss && Math.random() < .5 ? 1 : -1;
			const y = (e.row + 1) * 48 - h + (isFlyingEnemy ? 96 : 0);
			this.enemies.push({
				id: this.nextId++,
				kind: e.kind,
				bossId: e.bossId ?? (isBoss ? this.level.bossId ?? "vampire" : void 0),
				x,
				y,
				w,
				h,
				vx: isBoss ? -55 : facing * 62,
				vy: 0,
				hp: isBoss ? 6 : 1,
				maxHp: isBoss ? 6 : 1,
				facing,
				grounded: false,
				homeX: x,
				homeY: y,
				patrolRange: (e.patrolRange ?? 3) * 48,
				state: "patrol",
				timer: 0,
				hitFlash: 0,
				walkDist: 0,
				carriedBy: null
			});
		}
		this.level.movingPlatforms.forEach((mp, idx) => {
			this.platforms.push({
				id: `mp-${idx}`,
				x: mp.col * 48,
				y: mp.row * 48,
				w: mp.widthTiles * 48,
				h: 18,
				startX: mp.col * 48,
				startY: mp.row * 48,
				endX: mp.endCol * 48,
				endY: mp.endRow * 48,
				speed: mp.speed,
				phase: idx * 1.1 + (phase === "playing" ? Math.random() * Math.PI * 2 : 0),
				vx: 0,
				vy: 0
			});
		});
		this.camX = 0;
		this.camY = Math.min(0, this.level.rows * 48 - this.viewH);
		this.syncBodyState();
		this.emitHud();
	}
	makePlayer(id, skin, spawn) {
		return {
			id,
			skin,
			x: spawn.col * 48,
			y: (spawn.row + 2) * 48 - 38,
			w: 40,
			h: 38,
			vx: 0,
			vy: 0,
			facing: 1,
			hp: 3,
			maxHp: 3,
			grounded: false,
			inLava: false,
			inWater: false,
			coyoteTimer: 0,
			jumpBufferTimer: 0,
			lavaStrokeTimer: 0,
			actionBufferTimer: 0,
			doubleJumpUsed: false,
			invulnTimer: 0,
			hitFlash: 0,
			walkDist: 0,
			scaleX: 1,
			scaleY: 1,
			idleTimer: 0,
			activePower: null,
			powerTimer: 0,
			powerMaxDuration: 0,
			powerFlashTimer: 0,
			powerFlashColor: null,
			shieldActive: false,
			shootCooldown: 0,
			pluckTimer: 0,
			carrying: null,
			bubble: false,
			bubbleTimer: 0,
			coins: 0,
			cherries: 0,
			score: 0,
			combo: 0,
			comboTimer: 0,
			reachedGoal: false,
			alive: true,
			hatId: this.savedHats[id]?.hatId ?? null,
			hatLevelsLeft: this.savedHats[id]?.hatLevelsLeft ?? 0
		};
	}
	persistHats() {
		const next = {};
		for (const p of this.players) if (p.hatId && p.hatLevelsLeft > 0) {
			this.savedHats[p.id] = {
				hatId: p.hatId,
				hatLevelsLeft: p.hatLevelsLeft
			};
			next[String(p.id)] = {
				hatId: p.hatId,
				hatLevelsLeft: p.hatLevelsLeft
			};
		} else this.savedHats[p.id] = null;
		try {
			window.localStorage.setItem(STORAGE_HAT_KEY, JSON.stringify(next));
		} catch {}
	}
	setLanguage(lang) {
		if (this.lang === lang) return;
		this.lang = lang;
		this.emitHud(true);
		if (this.phase === "paused") this.render();
	}
	showToast(text, duration = 2.4) {
		this.toastText = text;
		this.toastTimer = duration;
		this.emitHud();
	}
	spawnParticles(x, y, count, color, shape = "circle", speed = 140, gravity = 360, size = 5) {
		for (let i = 0; i < count; i++) {
			const p = this.particles[this.particleCursor];
			this.particleCursor = (this.particleCursor + 1) % PARTICLE_POOL_SIZE;
			const angle = Math.random() * Math.PI * 2;
			const mag = (.35 + Math.random() * .75) * speed;
			p.active = true;
			p.x = x;
			p.y = y;
			p.vx = Math.cos(angle) * mag;
			p.vy = Math.sin(angle) * mag - speed * .25;
			p.size = size * (.7 + Math.random() * .6);
			p.color = color;
			p.alpha = 1;
			p.maxLife = .35 + Math.random() * .35;
			p.life = p.maxLife;
			p.gravity = gravity;
			p.shape = shape;
		}
	}
	spawnFloatingText(x, y, text, color = "#FFF5C2") {
		const ft = this.floatingTexts[this.textCursor];
		this.textCursor = (this.textCursor + 1) % TEXT_POOL_SIZE;
		ft.active = true;
		ft.x = x;
		ft.y = y;
		ft.vy = -52;
		ft.text = text;
		ft.color = color;
		ft.maxLife = .9;
		ft.life = .9;
	}
	readPlayerInput(playerId) {
		if (this.mode === "1p") {
			const left = this.keysHeld.has("KeyA") || this.keysHeld.has("ArrowLeft") || this.virtualHeld.has("left");
			const right = this.keysHeld.has("KeyD") || this.keysHeld.has("ArrowRight") || this.virtualHeld.has("right");
			const up = this.keysHeld.has("KeyW") || this.keysHeld.has("ArrowUp");
			const down = this.keysHeld.has("KeyS") || this.keysHeld.has("ArrowDown") || this.virtualHeld.has("down");
			const jumpHeld = this.keysHeld.has("Space") || this.keysHeld.has("KeyW") || this.keysHeld.has("ArrowUp") || this.virtualHeld.has("jump");
			const jumpPressed = this.keysJustPressed.has("Space") || this.keysJustPressed.has("KeyW") || this.keysJustPressed.has("ArrowUp") || this.virtualJustPressed.has("jump");
			const actionPressed = this.keysJustPressed.has("KeyE") || this.keysJustPressed.has("KeyF") || this.keysJustPressed.has("ShiftLeft") || this.keysJustPressed.has("ShiftRight") || this.keysJustPressed.has("Enter") || this.keysJustPressed.has("Slash") || this.keysJustPressed.has("KeyX") || this.virtualJustPressed.has("action");
			return {
				moveX: (right ? 1 : 0) - (left ? 1 : 0),
				moveY: (down ? 1 : 0) - (up ? 1 : 0),
				jumpHeld,
				jumpPressed,
				actionPressed
			};
		}
		if (playerId === 1) {
			const left = this.keysHeld.has("KeyA") || this.virtualHeld.has("left");
			const right = this.keysHeld.has("KeyD") || this.virtualHeld.has("right");
			const up = this.keysHeld.has("KeyW");
			const down = this.keysHeld.has("KeyS") || this.virtualHeld.has("down");
			const jumpHeld = this.keysHeld.has("Space") || this.keysHeld.has("KeyW") || this.virtualHeld.has("jump");
			const jumpPressed = this.keysJustPressed.has("Space") || this.keysJustPressed.has("KeyW") || this.virtualJustPressed.has("jump");
			const actionPressed = this.keysJustPressed.has("KeyE") || this.keysJustPressed.has("KeyF") || this.keysJustPressed.has("KeyX") || this.keysJustPressed.has("ShiftLeft") || this.virtualJustPressed.has("action");
			return {
				moveX: (right ? 1 : 0) - (left ? 1 : 0),
				moveY: (down ? 1 : 0) - (up ? 1 : 0),
				jumpHeld,
				jumpPressed,
				actionPressed
			};
		}
		if (playerId === 2 && this.btRole === "host") {
			const remote = this.remoteP2Input;
			const out = {
				moveX: remote.mx,
				moveY: remote.my,
				jumpHeld: remote.jh,
				jumpPressed: remote.jp,
				actionPressed: remote.ap
			};
			remote.jp = false;
			remote.ap = false;
			return out;
		}
		const left = this.keysHeld.has("ArrowLeft");
		const right = this.keysHeld.has("ArrowRight");
		const up = this.keysHeld.has("ArrowUp");
		const down = this.keysHeld.has("ArrowDown");
		const jumpHeld = this.keysHeld.has("ArrowUp");
		const jumpPressed = this.keysJustPressed.has("ArrowUp");
		const actionPressed = this.keysJustPressed.has("Enter") || this.keysJustPressed.has("Slash") || this.keysJustPressed.has("ShiftRight");
		return {
			moveX: (right ? 1 : 0) - (left ? 1 : 0),
			moveY: (down ? 1 : 0) - (up ? 1 : 0),
			jumpHeld,
			jumpPressed,
			actionPressed
		};
	}
	readLocalGuestInput() {
		const left = this.keysHeld.has("KeyA") || this.keysHeld.has("ArrowLeft") || this.virtualHeld.has("left");
		const right = this.keysHeld.has("KeyD") || this.keysHeld.has("ArrowRight") || this.virtualHeld.has("right");
		const up = this.keysHeld.has("KeyW") || this.keysHeld.has("ArrowUp");
		const down = this.keysHeld.has("KeyS") || this.keysHeld.has("ArrowDown") || this.virtualHeld.has("down");
		const jh = this.keysHeld.has("Space") || this.keysHeld.has("KeyW") || this.keysHeld.has("ArrowUp") || this.virtualHeld.has("jump");
		const jp = this.keysJustPressed.has("Space") || this.keysJustPressed.has("KeyW") || this.keysJustPressed.has("ArrowUp") || this.virtualJustPressed.has("jump");
		const ap = this.keysJustPressed.has("KeyE") || this.keysJustPressed.has("KeyF") || this.keysJustPressed.has("KeyX") || this.keysJustPressed.has("ShiftLeft") || this.keysJustPressed.has("ShiftRight") || this.keysJustPressed.has("Enter") || this.keysJustPressed.has("Slash") || this.virtualJustPressed.has("action");
		return {
			mx: (right ? 1 : 0) - (left ? 1 : 0),
			my: (down ? 1 : 0) - (up ? 1 : 0),
			jh,
			jp,
			ap
		};
	}
	setTile(col, row, tile) {
		if (!this.level.tiles[row]) return;
		this.level.tiles[row][col] = tile;
		if (this.btRole === "host") {
			this.tileChanges.set(`${col},${row}`, {
				c: col,
				r: row,
				t: tile
			});
			this.btTileVer += 1;
		}
	}
	buildBtSnapshot() {
		const p = this.players.map((pl) => ({
			id: pl.id,
			skin: pl.skin,
			x: Math.round(pl.x * 10) / 10,
			y: Math.round(pl.y * 10) / 10,
			vx: Math.round(pl.vx),
			vy: Math.round(pl.vy),
			f: pl.facing,
			hp: pl.hp,
			mhp: pl.maxHp,
			g: pl.grounded,
			il: pl.inLava,
			iw: pl.inWater,
			it: Math.round(pl.invulnTimer * 100) / 100,
			hf: Math.round(pl.hitFlash * 100) / 100,
			wd: Math.round(pl.walkDist),
			sx: Math.round(pl.scaleX * 100) / 100,
			sy: Math.round(pl.scaleY * 100) / 100,
			idT: Math.round(pl.idleTimer * 10) / 10,
			ap: pl.activePower,
			pt: Math.round(pl.powerTimer * 10) / 10,
			pm: pl.powerMaxDuration,
			pft: Math.round(pl.powerFlashTimer * 100) / 100,
			pfc: pl.powerFlashColor,
			sa: pl.shieldActive,
			ck: pl.carrying ? pl.carrying.kind : null,
			b: pl.bubble,
			bt: Math.round(pl.bubbleTimer * 10) / 10,
			c: pl.coins,
			ch: pl.cherries,
			sc: pl.score,
			co: pl.combo,
			ct: Math.round(pl.comboTimer * 10) / 10,
			al: pl.alive,
			h: pl.hatId,
			hl: pl.hatLevelsLeft
		}));
		const e = this.enemies.map((en) => ({
			id: en.id,
			k: en.kind,
			bi: en.bossId,
			x: Math.round(en.x),
			y: Math.round(en.y),
			w: en.w,
			h: en.h,
			vx: Math.round(en.vx),
			vy: Math.round(en.vy),
			hp: en.hp,
			mhp: en.maxHp,
			f: en.facing,
			st: en.state,
			tm: Math.round(en.timer * 100) / 100,
			hf: Math.round(en.hitFlash * 100) / 100,
			wd: Math.round(en.walkDist)
		}));
		const pk = this.pickups.map((item) => ({
			id: item.id,
			k: item.kind,
			hi: item.hatId,
			x: Math.round(item.x),
			y: Math.round(item.y),
			w: item.w,
			h: item.h,
			bp: Math.round(item.bobPhase * 100) / 100,
			g: item.grounded
		}));
		const pr = this.projectiles.map((proj) => ({
			id: proj.id,
			k: proj.kind,
			oi: proj.ownerId,
			x: Math.round(proj.x),
			y: Math.round(proj.y),
			vx: Math.round(proj.vx),
			vy: Math.round(proj.vy),
			r: proj.radius,
			sp: Math.round(proj.spin * 100) / 100
		}));
		const pl = this.platforms.map((plat) => ({
			id: plat.id,
			x: Math.round(plat.x),
			y: Math.round(plat.y),
			w: plat.w,
			h: plat.h,
			vx: Math.round(plat.vx),
			vy: Math.round(plat.vy)
		}));
		this.btSnapTick += 1;
		const sendFullSync = this.btSnapTick % 40 === 1;
		let tp = [];
		let currentTuftCount = 0;
		for (let i = 0; i < this.tufts.length; i++) if (this.tufts[i].plucked) currentTuftCount += 1;
		if (sendFullSync || currentTuftCount !== this.btLastTuftCount) {
			this.btLastTuftCount = currentTuftCount;
			for (let i = 0; i < this.tufts.length; i++) if (this.tufts[i].plucked) tp.push(i);
		}
		let ru = [];
		let currentRewardCount = 0;
		for (const v of this.rewards.values()) if (v.used) currentRewardCount += 1;
		if (sendFullSync || currentRewardCount !== this.btLastRewardCount) {
			this.btLastRewardCount = currentRewardCount;
			for (const [k, v] of this.rewards.entries()) if (v.used) ru.push(k);
		}
		let tc = [];
		if (sendFullSync || this.btTileVer !== this.btSentTileVer) {
			this.btSentTileVer = this.btTileVer;
			tc = Array.from(this.tileChanges.values());
		}
		return {
			v: 1,
			li: this.levelIndex,
			ph: this.phase,
			el: Math.round(this.elapsed * 100) / 100,
			wt: Math.round(this.worldTime * 100) / 100,
			dtk: this.damageTaken,
			mrx: Math.round(this.maxReachedX),
			tr: Math.round(this.trauma * 100) / 100,
			tt: this.toastText,
			ns: this.newlyUnlockedSkin,
			bs: this.bestScore,
			p,
			e,
			pk,
			pr,
			pl,
			tp,
			ru,
			tc
		};
	}
	emitBtState() {
		if (this.btRole !== "host" || !this.btSend) return;
		this.btSend({
			t: "state",
			s: this.buildBtSnapshot()
		});
	}
	applyBtSnapshot(snap) {
		if (snap.li !== this.levelIndex) this.loadLevel(snap.li, snap.ph);
		const prevPhase = this.phase;
		this.phase = snap.ph;
		if (prevPhase !== snap.ph) {
			if (snap.ph === "playing") sound.startMusic(this.level.theme);
			else if (snap.ph === "victory") {
				sound.stopMusic();
				sound.playVictory();
			} else if (snap.ph === "defeat") {
				sound.stopMusic();
				sound.playDefeat();
			} else if (snap.ph === "paused") sound.stopMusic();
			this.syncBodyState();
		}
		this.elapsed = snap.el;
		this.worldTime = snap.wt;
		this.damageTaken = snap.dtk;
		this.maxReachedX = snap.mrx;
		this.trauma = Math.max(this.trauma, snap.tr);
		if (snap.tt !== this.btPrevToast) {
			this.btPrevToast = snap.tt;
			this.toastText = snap.tt;
		}
		this.newlyUnlockedSkin = snap.ns;
		if (snap.bs > this.bestScore) this.bestScore = snap.bs;
		if (Array.isArray(snap.tc) && snap.tc.length > 0) {
			for (const tc of snap.tc) if (this.level.tiles[tc.r] && this.level.tiles[tc.r][tc.c] !== tc.t) this.level.tiles[tc.r][tc.c] = tc.t;
		}
		if (Array.isArray(snap.tp) && snap.tp.length > 0) {
			const pluckedSet = new Set(snap.tp);
			for (let i = 0; i < this.tufts.length; i++) if (pluckedSet.has(i)) this.tufts[i].plucked = true;
		}
		if (Array.isArray(snap.ru) && snap.ru.length > 0) for (const key of snap.ru) {
			const reward = this.rewards.get(key);
			if (reward) reward.used = true;
		}
		for (const sp of snap.p) {
			let existing = this.players.find((pl) => pl.id === sp.id);
			if (!existing) {
				existing = this.makePlayer(sp.id, sp.skin, this.level.spawnP1);
				existing.x = sp.x;
				existing.y = sp.y;
				this.players.push(existing);
			} else {
				const dx = sp.x - existing.x;
				const dy = sp.y - existing.y;
				if (Math.abs(dx) > 72 || Math.abs(dy) > 72) {
					existing.x = sp.x;
					existing.y = sp.y;
				} else {
					existing.x += dx * .65;
					existing.y += dy * .65;
				}
			}
			existing.skin = sp.skin;
			existing.vx = sp.vx;
			existing.vy = sp.vy;
			existing.facing = sp.f;
			existing.hp = sp.hp;
			existing.maxHp = sp.mhp;
			existing.grounded = sp.g;
			existing.inLava = sp.il;
			existing.inWater = sp.iw;
			existing.invulnTimer = sp.it;
			existing.hitFlash = sp.hf;
			existing.walkDist = sp.wd;
			existing.scaleX = sp.sx;
			existing.scaleY = sp.sy;
			existing.idleTimer = sp.idT;
			existing.activePower = sp.ap;
			existing.powerTimer = sp.pt;
			existing.powerMaxDuration = sp.pm;
			existing.powerFlashTimer = sp.pft;
			existing.powerFlashColor = sp.pfc;
			existing.shieldActive = sp.sa;
			existing.carrying = sp.ck ? { kind: sp.ck } : null;
			existing.bubble = sp.b;
			existing.bubbleTimer = sp.bt;
			existing.coins = sp.c;
			existing.cherries = sp.ch;
			existing.score = sp.sc;
			existing.combo = sp.co;
			existing.comboTimer = sp.ct;
			existing.alive = sp.al;
			existing.hatId = sp.h;
			existing.hatLevelsLeft = sp.hl;
		}
		this.enemies = snap.e.map((se) => ({
			id: se.id,
			kind: se.k,
			bossId: se.bi,
			x: se.x,
			y: se.y,
			w: se.w,
			h: se.h,
			vx: se.vx,
			vy: se.vy,
			hp: se.hp,
			maxHp: se.mhp,
			facing: se.f,
			grounded: false,
			homeX: se.x,
			homeY: se.y,
			patrolRange: 0,
			state: se.st,
			timer: se.tm,
			hitFlash: se.hf,
			walkDist: se.wd,
			carriedBy: null
		}));
		if (Array.isArray(snap.pk)) this.pickups = snap.pk.map((item) => ({
			id: item.id,
			kind: item.k,
			hatId: item.hi,
			x: item.x,
			y: item.y,
			vx: 0,
			vy: 0,
			w: item.w,
			h: item.h,
			bobPhase: item.bp,
			grounded: item.g,
			ttl: 9999
		}));
		if (Array.isArray(snap.pr)) this.projectiles = snap.pr.map((proj) => ({
			id: proj.id,
			kind: proj.k,
			ownerId: proj.oi,
			x: proj.x,
			y: proj.y,
			vx: proj.vx,
			vy: proj.vy,
			radius: proj.r,
			spin: proj.sp,
			bounces: 0,
			ttl: 5
		}));
		if (Array.isArray(snap.pl)) for (const sp of snap.pl) {
			const plat = this.platforms.find((pl) => pl.id === sp.id);
			if (plat) {
				plat.x = sp.x;
				plat.y = sp.y;
				plat.vx = sp.vx;
				plat.vy = sp.vy;
			}
		}
		if (prevPhase !== snap.ph) this.emitHud(true);
	}
	update(dt) {
		this.worldTime += dt;
		this.trauma = Math.max(0, this.trauma - dt * 1.9);
		if (this.toastTimer > 0) {
			this.toastTimer -= dt;
			if (this.toastTimer <= 0) {
				this.toastText = "";
				this.emitHud();
			}
		}
		this.updateParticles(dt);
		this.updateFloatingTexts(dt);
		if (this.phase === "title") {
			this.camX = Math.sin(this.worldTime * .22) * 28 + 28;
			this.camY = Math.min(0, this.level.rows * 48 - this.viewH);
			for (const p of this.players) {
				p.idleTimer += dt;
				if (Math.random() < dt * .5 && p.skin === "dj") this.spawnParticles(p.x + p.w / 2, p.y - 6, 1, "#2C1A12", "note", 42, -28, 15);
			}
			return;
		}
		if (this.phase !== "playing") return;
		if (this.btRole === "guest") {
			const inp = this.readLocalGuestInput();
			if (inp.jp) this.btLatchedJump = true;
			if (inp.ap) this.btLatchedAction = true;
			const sig = `${inp.mx}|${inp.my}|${inp.jh ? 1 : 0}|${this.btLatchedJump ? 1 : 0}|${this.btLatchedAction ? 1 : 0}`;
			this.btInputAccum += dt;
			if (sig !== this.btLastInputSig || this.btInputAccum >= .033) {
				this.btInputAccum = 0;
				this.btLastInputSig = sig;
				this.btInputSeq += 1;
				this.btSend?.({
					t: "input",
					i: {
						mx: inp.mx,
						my: inp.my,
						jh: inp.jh,
						jp: this.btLatchedJump,
						ap: this.btLatchedAction,
						seq: this.btInputSeq
					}
				});
				this.btLatchedJump = false;
				this.btLatchedAction = false;
			}
			for (const p of this.players) if (p.alive) {
				p.x += p.vx * dt * .85;
				p.y += p.vy * dt * .85;
				if (Math.abs(p.vx) > 8 && p.grounded) p.walkDist += Math.abs(p.vx) * dt;
			}
			for (const en of this.enemies) if (en.state !== "ko") {
				en.x += en.vx * dt * .85;
				en.y += en.vy * dt * .85;
				en.walkDist += Math.abs(en.vx) * dt;
			}
			for (const pr of this.projectiles) {
				pr.x += pr.vx * dt;
				pr.y += pr.vy * dt;
				pr.spin += dt * 8;
			}
			for (const pl of this.platforms) {
				pl.x += pl.vx * dt;
				pl.y += pl.vy * dt;
			}
			this.updateCamera(dt);
			this.btHudAccum += dt;
			if (this.btHudAccum >= .1) {
				this.btHudAccum = 0;
				this.emitHud();
			}
			return;
		}
		for (const r of this.rewards.values()) if (r.bumpOffset > 0) r.bumpOffset = Math.max(0, r.bumpOffset - dt * 65);
		if (this.hitstopTimer > 0) {
			this.hitstopTimer -= dt;
			return;
		}
		this.elapsed += dt;
		this.updatePlatforms(dt);
		for (const player of this.players) this.updatePlayer(player, dt);
		if (this.mode === "2p") {
			const worldW = this.level.cols * 48;
			for (const p of this.players) {
				if (!p.bubble) {
					clampCoopPlayerToViewport(p, this.camX, this.viewW, worldW, 14);
					continue;
				}
				p.bubbleTimer += dt;
				const partner = this.players.find((o) => o.id !== p.id && o.alive && !o.bubble);
				if (partner) {
					const tx = partner.x;
					const ty = partner.y - 8;
					const blend = 1 - Math.exp(-2.8 * dt);
					p.x += (tx - p.x) * blend;
					p.y += (ty - p.y) * blend;
					if (rectsOverlap(p, partner)) {
						revivePlayerFromBubble(p, partner);
						sound.playRevive();
						this.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 16, "#8AC7E5", "puff", 150, 40, 7);
						this.spawnFloatingText(p.x + p.w / 2, p.y - 10, UI_TEXT[this.lang].engine.saved, "#8AC7E5");
					}
				}
			}
		}
		this.updatePickups(dt);
		this.updateProjectiles(dt);
		this.updateEnemies(dt);
		this.updateCamera(dt);
		this.checkEndConditions();
		if (this.btRole === "host") {
			this.btStateAccum += dt;
			if (this.btStateAccum >= .05) {
				this.btStateAccum = 0;
				this.emitBtState();
			}
		}
		this.hudEmitAccum += dt;
		if (this.hudEmitAccum >= .1) {
			this.hudEmitAccum = 0;
			this.emitHud();
		}
	}
	updatePlatforms(dt) {
		for (const plat of this.platforms) {
			const prevX = plat.x;
			const prevY = plat.y;
			plat.phase += dt * plat.speed;
			const t = (Math.sin(plat.phase) + 1) * .5;
			plat.x = plat.startX + (plat.endX - plat.startX) * t;
			plat.y = plat.startY + (plat.endY - plat.startY) * t;
			plat.vx = dt > 0 ? (plat.x - prevX) / dt : 0;
			plat.vy = dt > 0 ? (plat.y - prevY) / dt : 0;
		}
	}
	updatePlayer(p, dt) {
		if (this.phase !== "playing" || !p.alive || p.bubble) return;
		const input = this.readPlayerInput(p.id);
		const skin = SKINS[p.skin];
		if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
		if (p.hitFlash > 0) p.hitFlash = Math.max(0, p.hitFlash - dt);
		if (p.powerFlashTimer > 0) {
			p.powerFlashTimer = Math.max(0, p.powerFlashTimer - dt);
			if (p.powerFlashTimer <= 0) p.powerFlashColor = null;
		}
		if (p.shootCooldown > 0) p.shootCooldown = Math.max(0, p.shootCooldown - dt);
		if (p.comboTimer > 0) {
			p.comboTimer -= dt;
			if (p.comboTimer <= 0) p.combo = 0;
		}
		if (p.activePower && p.activePower !== "shield") {
			p.powerTimer -= dt;
			if (p.powerTimer <= 0) {
				p.activePower = p.shieldActive ? "shield" : null;
				p.powerTimer = p.shieldActive ? 30 : 0;
			}
		}
		p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 14);
		p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 14);
		if (input.jumpPressed) p.jumpBufferTimer = JUMP_BUFFER_TIME;
		else p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
		if (!input.jumpPressed) p.lavaStrokeTimer = Math.max(0, p.lavaStrokeTimer - dt);
		if (input.actionPressed) p.actionBufferTimer = ACTION_BUFFER_TIME;
		else p.actionBufferTimer = Math.max(0, p.actionBufferTimer - dt);
		if (p.grounded) {
			p.coyoteTimer = COYOTE_TIME;
			p.doubleJumpUsed = false;
		} else p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
		const centerTile = this.getTileAtWorld(p.x + p.w / 2, p.y + p.h * .65);
		const feetTile = this.getTileAtWorld(p.x + p.w / 2, p.y + p.h - 4);
		const wasInLava = p.inLava;
		const wasInWater = p.inWater;
		p.inLava = centerTile === "lava" || feetTile === "lava";
		p.inWater = centerTile === "water" || feetTile === "water";
		if (input.jumpPressed && p.inLava && canSwimInLava(p)) {
			p.lavaStrokeTimer = LAVA_ESCAPE_STROKE_DURATION;
			p.vy = Math.min(p.vy, LAVA_ESCAPE_KICK);
			p.jumpBufferTimer = 0;
		}
		if (p.inLava) {
			if (canSwimInLava(p)) {
				if (!wasInLava) {
					sound.playSplash();
					this.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 10, "#FFBE3B", "circle", 130, 200, 5);
					p.lavaStrokeTimer = Math.max(p.lavaStrokeTimer, .6);
					p.vy = Math.min(p.vy, -245);
				}
				const swimUp = input.jumpHeld || input.moveY < 0 || p.lavaStrokeTimer > 0;
				const next = stepLavaVelocity(p.vx, p.vy, input.moveX, swimUp ? -1 : input.moveY, dt);
				p.vx = next.vx;
				p.vy = next.vy;
				if (p.lavaStrokeTimer > 0) p.vy = Math.min(p.vy, LAVA_ESCAPE_KICK * .72);
				if (input.moveX !== 0) p.facing = input.moveX > 0 ? 1 : -1;
				if (Math.random() < dt * 9) this.spawnParticles(p.x + p.w / 2, p.y + p.h * .6, 1, "#FFD15C", "circle", 60, -80, 3.5);
			} else {
				this.hurtPlayer(p, 1, true);
				if (!p.bubble && p.alive) {
					p.vy = -520;
					p.vx = (p.facing === 1 ? -1 : 1) * 140;
				}
			}
		} else {
			const shieldBoost = p.shieldActive ? 1.12 : 1;
			const maxSpeed = 295 * skin.speedBonus * shieldBoost * (p.inWater ? .78 : 1);
			const accel = p.grounded ? BASE_ACCEL : BASE_AIR_ACCEL;
			if (input.moveX !== 0) {
				p.facing = input.moveX > 0 ? 1 : -1;
				p.vx += input.moveX * accel * dt;
				p.vx = Math.max(-maxSpeed, Math.min(maxSpeed, p.vx));
				p.idleTimer = 0;
			} else {
				p.idleTimer += dt;
				const drop = BASE_FRICTION * dt;
				if (Math.abs(p.vx) <= drop) p.vx = 0;
				else p.vx -= Math.sign(p.vx) * drop;
			}
			if (p.inWater && !wasInWater) {
				sound.playSplash();
				this.spawnParticles(p.x + p.w / 2, p.y + p.h, 8, "#A9E2F7", "circle", 110, 220, 4);
			}
			if (p.jumpBufferTimer > 0) {
				if (p.coyoteTimer > 0 || p.inWater) {
					const boost = hasJumpBoost(p) ? 1.09 : 1;
					p.vy = BASE_JUMP_VY * skin.jumpBonus * boost * (p.inWater ? .76 : 1);
					p.grounded = false;
					p.coyoteTimer = 0;
					p.jumpBufferTimer = 0;
					p.scaleX = .84;
					p.scaleY = 1.19;
					sound.playJump(false);
					if (p.skin === "unicorn") {
						this.spawnParticles(p.x + p.w / 2, p.y + p.h, 4, "#FF70A6", "star", 100, 60, 4.5);
						this.spawnParticles(p.x + p.w / 2, p.y + p.h, 4, "#70E4EF", "star", 100, 60, 4.5);
					} else this.spawnParticles(p.x + p.w / 2, p.y + p.h, 5, "#FFF5D6", "puff", 90, 90, 5);
				} else if (hasJumpBoost(p) && !p.doubleJumpUsed) {
					p.vy = BASE_JUMP_VY * .94;
					p.doubleJumpUsed = true;
					p.jumpBufferTimer = 0;
					p.scaleX = .82;
					p.scaleY = 1.22;
					sound.playJump(true);
					this.spawnParticles(p.x + p.w / 2, p.y + p.h, 9, p.skin === "unicorn" ? "#FF90C2" : "#FFD08A", "circle", 130, 80, 5);
				}
			}
			if (!input.jumpHeld && p.vy < -180 && !p.inWater && p.lavaStrokeTimer <= 0) p.vy *= Math.pow(JUMP_CUT_FACTOR, dt * 10);
			let grav = p.inWater ? GRAVITY * .42 : GRAVITY;
			if (hasJumpBoost(p) && input.jumpHeld && p.vy > 40) grav *= .28;
			p.vy = Math.min(780, p.vy + grav * dt);
		}
		if (p.actionBufferTimer > 0) {
			if (p.carrying) {
				this.throwCarried(p);
				p.actionBufferTimer = 0;
			} else if (this.tryPluckTuft(p)) p.actionBufferTimer = 0;
			else if (canShootPineapples(p) && p.shootCooldown <= 0) {
				this.shootPineapple(p);
				p.actionBufferTimer = 0;
			}
		}
		p.x += p.vx * dt;
		this.resolveCollisionsX(p);
		const wasGrounded = p.grounded;
		p.grounded = false;
		const prevBottom = p.y + p.h;
		p.y += p.vy * dt;
		this.resolveCollisionsY(p, prevBottom, input.moveY > 0, dt);
		if (p.grounded && !wasGrounded) {
			p.scaleX = 1.2;
			p.scaleY = .8;
			this.spawnParticles(p.x + p.w / 2, p.y + p.h, 4, "#EFE0BE", "puff", 70, 40, 4.5);
		}
		if (p.grounded && Math.abs(p.vx) > 25) p.walkDist += Math.abs(p.vx) * dt;
		if (p.skin === "dj" && Math.random() < dt * .6) this.spawnParticles(p.x + p.w / 2, p.y - 6, 1, "#2C1A12", "note", 42, -25, 14);
		if (p.y > this.level.rows * 48 + 80) {
			this.hurtPlayer(p, 1, true);
			if (p.alive && !p.bubble) {
				const partner = this.mode === "2p" ? this.players.find((o) => o.id !== p.id && o.alive && !o.bubble) : void 0;
				if (partner) {
					p.x = partner.x;
					p.y = Math.max(48, partner.y - 24);
					p.vx = 0;
					p.vy = -220;
					p.grounded = false;
					p.doubleJumpUsed = false;
				} else {
					const safeSpot = this.findSafeRespawnPosition(Math.floor(p.x / 48) - 2);
					p.x = safeSpot.x;
					p.y = safeSpot.y;
					p.vx = 0;
					p.vy = -180;
					p.grounded = false;
					p.doubleJumpUsed = false;
				}
			}
		}
		if (p.x > this.maxReachedX) this.maxReachedX = p.x;
		const gx = this.level.goal.col * 48;
		const gy = this.level.goal.row * 48;
		if (rectsOverlap(p, {
			x: gx - 16,
			y: gy - 12,
			w: 68,
			h: 108
		})) {
			if (this.level.hasBoss && this.enemies.some((e) => e.kind === "boss" && e.state !== "ko")) {
				if (this.toastTimer <= 0) {
					const bossId = this.enemies.find((e) => e.kind === "boss" && e.state !== "ko")?.bossId ?? this.level.bossId ?? "vampire";
					const bossName = getBossName(bossId, BOSS_DEFS[bossId].name, this.lang);
					this.showToast(UI_TEXT[this.lang].engine.defeatBossToOpen(bossName));
				}
			} else this.triggerVictory();
		}
	}
	tryPluckTuft(p) {
		for (const tuft of this.tufts) {
			if (tuft.plucked) continue;
			if (Math.hypot(p.x + p.w / 2 - tuft.x, p.y + p.h - tuft.y) < 44) {
				tuft.plucked = true;
				sound.playPluck();
				this.spawnParticles(tuft.x, tuft.y - 12, 8, "#7BC25C", "circle", 130, 260, 4.5);
				p.scaleX = .85;
				p.scaleY = 1.18;
				if (tuft.content === "turnip") {
					p.carrying = { kind: "turnip" };
					this.spawnFloatingText(tuft.x, tuft.y - 36, UI_TEXT[this.lang].engine.turnip, "#FFF5C2");
				} else if (tuft.content === "coin") {
					p.coins += 5;
					p.score += 250;
					sound.playCoin();
					this.spawnParticles(tuft.x, tuft.y - 18, 10, "#F7D560", "circle", 160, 320, 5);
					this.spawnFloatingText(tuft.x, tuft.y - 36, UI_TEXT[this.lang].engine.coins5, "#F7D560");
				} else this.pickups.push({
					id: this.nextId++,
					kind: tuft.content,
					x: tuft.x - 16,
					y: tuft.y - 44,
					vx: (Math.random() - .5) * 80,
					vy: -260,
					w: 32,
					h: 32,
					bobPhase: 0,
					grounded: false,
					ttl: 30
				});
				return true;
			}
		}
		return false;
	}
	throwCarried(p) {
		if (!p.carrying) return;
		sound.playThrow();
		this.projectiles.push({
			id: this.nextId++,
			kind: "turnip",
			ownerId: p.id,
			x: p.x + p.w / 2 + p.facing * 20,
			y: p.y + 12,
			vx: p.facing * 430 + p.vx * .25,
			vy: -220,
			radius: 12,
			spin: 0,
			bounces: 1,
			ttl: 2.2
		});
		p.carrying = null;
		p.scaleX = 1.15;
		p.scaleY = .88;
	}
	shootPineapple(p) {
		p.shootCooldown = .34;
		sound.playPineapple();
		const spawnX = p.x + p.w / 2 + p.facing * 22;
		const spawnY = p.y + p.h * .48;
		this.projectiles.push({
			id: this.nextId++,
			kind: "pineapple",
			ownerId: p.id,
			x: spawnX,
			y: spawnY,
			vx: p.facing * 490 + p.vx * .2,
			vy: -135,
			radius: 13,
			spin: 0,
			bounces: 2,
			ttl: 2.5
		});
		p.scaleX = .88;
		p.scaleY = 1.12;
		this.spawnParticles(spawnX, spawnY, 6, "#F8D947", "circle", 120, 120, 4);
	}
	resolveCollisionsX(p) {
		const startCol = Math.max(0, Math.floor(p.x / 48));
		const endCol = Math.min(this.level.cols - 1, Math.floor((p.x + p.w) / 48));
		const startRow = Math.max(0, Math.floor((p.y + 2) / 48));
		const endRow = Math.min(this.level.rows - 1, Math.floor((p.y + p.h - 2) / 48));
		for (let r = startRow; r <= endRow; r++) for (let c = startCol; c <= endCol; c++) {
			if (!isSolidTile(this.level.tiles[r][c])) continue;
			const tx = c * 48;
			if (rectsOverlap(p, {
				x: tx,
				y: r * 48,
				w: 48,
				h: 48
			})) {
				if (p.vx > 0) {
					p.x = tx - p.w;
					p.vx = 0;
				} else if (p.vx < 0) {
					p.x = tx + 48;
					p.vx = 0;
				}
			}
		}
		p.x = Math.max(0, Math.min(this.level.cols * 48 - p.w, p.x));
	}
	findSafeRespawnPosition(startCol) {
		const minCol = Math.max(1, this.level.spawnP1.col);
		const fromCol = Math.min(this.level.cols - 2, Math.max(minCol, startCol));
		for (let c = fromCol; c >= minCol; c--) for (let r = this.level.rows - 2; r >= 2; r--) {
			const floor = this.level.tiles[r]?.[c];
			const head1 = this.level.tiles[r - 1]?.[c];
			const head2 = this.level.tiles[r - 2]?.[c];
			if ((isSolidTile(floor) || isOneWayTile(floor)) && !isSolidTile(head1) && !isSolidTile(head2)) return {
				x: c * 48 + 4,
				y: (r - 1) * 48 - 4
			};
		}
		return {
			x: this.level.spawnP1.col * 48,
			y: Math.max(48, this.level.spawnP1.row * 48 - 8)
		};
	}
	resolveCollisionsY(p, prevBottom, dropThrough, dt) {
		const startCol = Math.max(0, Math.floor((p.x + 3) / 48));
		const endCol = Math.min(this.level.cols - 1, Math.floor((p.x + p.w - 3) / 48));
		const startRow = Math.max(0, Math.floor(p.y / 48));
		const endRow = Math.min(this.level.rows - 1, Math.floor((p.y + p.h) / 48));
		for (let r = startRow; r <= endRow; r++) for (let c = startCol; c <= endCol; c++) {
			const tile = this.level.tiles[r][c];
			const tx = c * 48;
			const ty = r * 48;
			if (isOneWayTile(tile)) {
				if (!dropThrough && p.vy >= 0 && prevBottom <= ty + 14 && p.y + p.h >= ty) {
					p.y = ty - p.h;
					p.vy = 0;
					p.grounded = true;
				}
				continue;
			}
			if (!isSolidTile(tile)) continue;
			if (rectsOverlap(p, {
				x: tx,
				y: ty,
				w: 48,
				h: 48
			})) {
				if (p.vy >= 0 && prevBottom <= ty + 20) {
					p.y = ty - p.h;
					p.vy = 0;
					p.grounded = true;
				} else if (p.vy < 0) {
					p.y = ty + 48;
					p.vy = 0;
					this.hitBlockFromBelow(p, c, r);
				}
			}
		}
		for (const plat of this.platforms) {
			const carryTolerance = plat.vy > 0 ? Math.max(18, plat.vy * dt + 14) : 16;
			if (p.vy >= 0 && prevBottom <= plat.y + carryTolerance && p.x + p.w > plat.x + 2 && p.x < plat.x + plat.w - 2 && p.y + p.h >= plat.y - (plat.vy > 0 ? plat.vy * dt + 2 : 0)) {
				p.y = plat.y - p.h;
				p.vy = 0;
				p.grounded = true;
				p.x += plat.vx * dt;
			}
		}
	}
	hitBlockFromBelow(p, col, row) {
		const tile = this.level.tiles[row]?.[col];
		if (tile === "brick") {
			this.setTile(col, row, "crackedBrick");
			this.spawnParticles(col * 48 + 24, row * 48 + 24, 5, "#E7A47A", "circle", 90, 160, 3.5);
			return;
		}
		if (tile === "crackedBrick") {
			this.setTile(col, row, "empty");
			sound.playKo();
			this.spawnParticles(col * 48 + 24, row * 48 + 24, 10, "#C98250", "circle", 150, 300, 5);
			const bossAlive = this.level.hasBoss && this.enemies.some((e) => e.kind === "boss" && e.state !== "ko");
			const arenaStart = this.level.bossArenaStartCol;
			const inBossArena = arenaStart !== void 0 && p.x + p.w / 2 >= arenaStart * 48;
			if (bossAlive && inBossArena) {
				this.pickups.push({
					id: this.nextId++,
					kind: "bird",
					x: col * 48 + 4,
					y: (row - 1) * 48 + 2,
					vx: p.facing * 52,
					vy: -225,
					w: 40,
					h: 40,
					bobPhase: Math.random() * Math.PI * 2,
					grounded: false,
					ttl: 9999
				});
				this.spawnParticles(col * 48 + 24, row * 48 + 6, 8, "#72EFE0", "circle", 130, 80, 4.5);
				this.showToast(UI_TEXT[this.lang].engine.zyzioWaiting, 2);
			} else if (rollBrickHatDrop(Math.random())) {
				const hatId = pickRandomFunnyHat(Math.random());
				this.pickups.push({
					id: this.nextId++,
					kind: "hat",
					hatId,
					x: col * 48 + 8,
					y: (row - 1) * 48 + 4,
					vx: p.facing * 72,
					vy: -245,
					w: 32,
					h: 32,
					bobPhase: 0,
					grounded: false,
					ttl: 9999,
					roll: true,
					rollStopY: row * 48
				});
				this.spawnParticles(col * 48 + 24, row * 48 + 12, 10, "#FFE45E", "circle", 130, 110, 4.5);
				this.showToast(UI_TEXT[this.lang].engine.hatDropped(getHatName(hatId, FUNNY_HATS[hatId].name, this.lang)), 2);
			}
		} else if (tile === "citrusBlock") {
			const key = `${col},${row}`;
			const reward = this.rewards.get(key);
			this.setTile(col, row, "usedBlock");
			if (reward) {
				reward.used = true;
				reward.bumpOffset = 14;
			}
			sound.playPowerUp();
			const spawnKind = reward ? reward.content : "pineapple";
			this.pickups.push({
				id: this.nextId++,
				kind: spawnKind,
				x: col * 48 + 8,
				y: (row - 1) * 48 + 4,
				vx: p.facing * 115,
				vy: -265,
				w: 32,
				h: 32,
				bobPhase: 0,
				grounded: false,
				ttl: 30,
				roll: true,
				rollStopY: row * 48
			});
			this.spawnParticles(col * 48 + 24, row * 48, 10, "#FFD15C", "circle", 130, 180, 5);
		} else if (tile === "pow") {
			this.setTile(col, row, "usedBlock");
			sound.playPow();
			this.trauma = Math.min(1, this.trauma + .75);
			this.hitstopTimer = HITSTOP_HEAVY;
			let hitCount = 0;
			for (const e of this.enemies) {
				if (e.state === "ko" || e.kind === "boss") continue;
				if (Math.abs(e.x - col * 48) < 520) {
					this.koEnemy(e, p);
					hitCount++;
				}
			}
			this.spawnFloatingText(col * 48 + 24, row * 48 - 16, hitCount > 0 ? `POW! ×${hitCount}` : "POW!", "#8AC7E5");
		} else if (tile === "crate") {
			this.setTile(col, row, "empty");
			sound.playKo();
			this.spawnParticles(col * 48 + 24, row * 48 + 24, 12, "#E0A96D", "puff", 170, 320, 6);
		}
	}
	updatePickups(dt) {
		for (let i = this.pickups.length - 1; i >= 0; i--) {
			const item = this.pickups[i];
			item.ttl -= dt;
			if (item.ttl <= 0) {
				this.pickups.splice(i, 1);
				continue;
			}
			if (!item.grounded) {
				item.x += item.vx * dt;
				if (item.roll) {
					const probeX = item.vx >= 0 ? item.x + item.w : item.x;
					if (isSolidTile(this.getTileAtWorld(probeX, item.y + item.h * .5)) || item.x < 0 || item.x + item.w > this.level.cols * 48) {
						item.vx = -item.vx;
						item.x = Math.max(0, Math.min(this.level.cols * 48 - item.w, item.x));
					}
				}
				const belowCenter = this.getTileAtWorld(item.x + item.w / 2, item.y + item.h + 1);
				const onSurface = isSolidTile(belowCenter) || isOneWayTile(belowCenter);
				if (item.roll && onSurface && item.vy >= 0) {
					item.y = Math.floor((item.y + item.h + 1) / 48) * 48 - item.h;
					item.vy = 0;
					if (item.rollStopY !== void 0 && item.y + item.h > item.rollStopY + 8) {
						item.vx = 0;
						item.grounded = true;
						item.roll = false;
					}
				} else {
					item.vy += GRAVITY * .75 * dt;
					item.y += item.vy * dt;
					const below = this.getTileAtWorld(item.x + item.w / 2, item.y + item.h);
					if ((isSolidTile(below) || isOneWayTile(below)) && item.vy >= 0) {
						item.y = Math.floor((item.y + item.h) / 48) * 48 - item.h;
						item.vy = 0;
						if (item.roll && item.rollStopY !== void 0 && item.y + item.h <= item.rollStopY + 8) {} else {
							item.vx = 0;
							item.grounded = true;
							item.roll = false;
						}
					}
				}
			}
			for (const p of this.players) {
				if (!p.alive || p.bubble) continue;
				if (rectsOverlap(p, item)) {
					this.collectPickup(p, item);
					this.pickups.splice(i, 1);
					break;
				}
			}
		}
	}
	collectPickup(p, item) {
		const cx = item.x + item.w / 2;
		const cy = item.y + item.h / 2;
		if (item.kind === "coin") {
			p.coins += 1;
			p.score += 50;
			sound.playCoin();
			this.spawnParticles(cx, cy, 5, "#F7D560", "circle", 90, 80, 4);
		} else if (item.kind === "cherry") {
			p.cherries += 1;
			p.score += 150;
			sound.playCoin();
			this.spawnParticles(cx, cy, 7, "#DF4B57", "circle", 110, 110, 4.5);
			this.spawnFloatingText(cx, cy - 12, "+150", "#FFD2D6");
		} else if (item.kind === "heart") {
			p.hp = Math.min(p.maxHp, p.hp + 1);
			p.score += 200;
			sound.playPowerUp();
			this.spawnParticles(cx, cy, 10, "#F06A78", "circle", 120, 60, 5);
			this.spawnFloatingText(cx, cy - 12, UI_TEXT[this.lang].engine.heart1, "#FFB0BA");
		} else if (item.kind === "turnip") {
			p.score += 100;
			sound.playPluck();
		} else if (item.kind === "bird") {
			const boss = this.enemies.find((e) => e.kind === "boss" && e.state !== "ko");
			if (boss) {
				const dx = boss.x + boss.w / 2 - cx;
				const dy = boss.y + boss.h / 2 - cy;
				const dist = Math.hypot(dx, dy) || 1;
				this.projectiles.push({
					id: this.nextId++,
					kind: "bird",
					ownerId: p.id,
					targetId: boss.id,
					x: cx,
					y: cy,
					vx: dx / dist * 220,
					vy: dy / dist * 220,
					radius: 18,
					spin: 0,
					bounces: 0,
					ttl: 8
				});
				p.score += 300;
				sound.playPowerUp();
				this.spawnFloatingText(cx, cy - 16, UI_TEXT[this.lang].engine.zyzioFlies, "#72EFE0");
			}
			this.spawnParticles(cx, cy, 14, "#72EFE0", "circle", 165, 95, 5.5);
		} else if (item.kind === "hat" && item.hatId) {
			equipFunnyHat(p, item.hatId);
			this.persistHats();
			p.score += 250;
			sound.playPowerUp();
			this.spawnParticles(cx, cy, 14, FUNNY_HATS[item.hatId].color, "circle", 155, 80, 5);
			this.spawnFloatingText(cx, cy - 16, UI_TEXT[this.lang].engine.hatPicked(getHatName(item.hatId, FUNNY_HATS[item.hatId].name, this.lang)), "#FFE45E");
		} else {
			const citrus = item.kind;
			const def = CITRUS_DEFS[citrus];
			applyCitrusPower(p, citrus);
			p.score += 300;
			p.powerFlashTimer = POWER_FLASH_DURATION;
			p.powerFlashColor = def.color;
			sound.playPowerUp();
			this.spawnParticles(cx, cy, 16, def.color, "circle", 180, 80, 6);
		}
	}
	updateProjectiles(dt) {
		for (let i = this.projectiles.length - 1; i >= 0; i--) {
			const proj = this.projectiles[i];
			proj.ttl -= dt;
			proj.spin += dt * (proj.vx >= 0 ? 11 : -11);
			if (proj.kind === "bird") {
				const target = this.enemies.find((e) => e.id === proj.targetId && e.kind === "boss" && e.state !== "ko");
				if (!target || proj.ttl <= 0) {
					this.projectiles.splice(i, 1);
					continue;
				}
				const targetX = target.x + target.w / 2;
				const targetY = target.y + target.h / 2;
				const dx = targetX - proj.x;
				const dy = targetY - proj.y;
				const distance = Math.hypot(dx, dy) || 1;
				const speed = 220;
				const travel = Math.min(distance, speed * dt);
				proj.vx = dx / distance * speed;
				proj.vy = dy / distance * speed;
				proj.x += dx / distance * travel;
				proj.y += dy / distance * travel + Math.sin(this.worldTime * 11 + proj.id) * .55;
				if (Math.random() < dt * 16) {
					const trailColor = Math.random() < .5 ? "#72EFE0" : "#FFE45E";
					this.spawnParticles(proj.x - dx / distance * 12, proj.y - dy / distance * 6, 1, trailColor, "circle", 42, 20, 3.8);
				}
				if (distance <= travel + proj.radius + Math.min(target.w, target.h) / 2) {
					const owner = this.players.find((player) => player.id === proj.ownerId) ?? this.players[0];
					if (owner) this.damageEnemy(target, owner, 1);
					this.spawnParticles(targetX, targetY, 18, "#72EFE0", "circle", 190, 100, 5.5);
					this.spawnParticles(targetX, targetY, 10, "#FFE45E", "circle", 150, 75, 4.5);
					this.projectiles.splice(i, 1);
				}
				continue;
			}
			if (proj.kind === "pineapple" || proj.kind === "turnip" || proj.kind === "coconut" || proj.kind === "inkBlob") {
				const gravScale = proj.kind === "inkBlob" ? .44 : .52;
				proj.vy += GRAVITY * gravScale * dt;
			}
			proj.x += proj.vx * dt;
			proj.y += proj.vy * dt;
			const c = Math.floor(proj.x / 48);
			const r = Math.floor(proj.y / 48);
			const tile = this.level.tiles[r]?.[c];
			if (tile && isSolidTile(tile)) {
				if (tile === "crate" && proj.ownerId !== "enemy") {
					this.setTile(c, r, "empty");
					sound.playKo();
					this.spawnParticles(c * 48 + 24, r * 48 + 24, 14, "#E0A96D", "puff", 170, 280, 6);
					this.projectiles.splice(i, 1);
					continue;
				}
				if (proj.bounces > 0 && proj.vy > 0) {
					proj.vy = -270;
					proj.bounces--;
					proj.y = r * 48 - proj.radius;
				} else {
					const hitColor = proj.kind === "pineapple" ? "#F7C93A" : proj.kind === "iceShard" ? "#9EE6FF" : proj.kind === "inkBlob" ? "#3D3E78" : proj.kind === "plasma" ? "#FF9248" : proj.kind === "crystalShard" ? "#D48CFF" : proj.kind === "laser" ? "#64FFDA" : "#FFF5D6";
					this.spawnParticles(proj.x, proj.y, 7, hitColor, "circle", 110, 140, 4);
					this.projectiles.splice(i, 1);
					continue;
				}
			}
			const projRect = {
				x: proj.x - proj.radius,
				y: proj.y - proj.radius,
				w: proj.radius * 2,
				h: proj.radius * 2
			};
			if (proj.ownerId !== "enemy") {
				const owner = this.players.find((pl) => pl.id === proj.ownerId) || this.players[0];
				let hit = false;
				for (const e of this.enemies) {
					if (e.state === "ko") continue;
					if (rectsOverlap(projRect, e)) {
						this.damageEnemy(e, owner, 1);
						this.spawnParticles(proj.x, proj.y, 12, "#F7C93A", "circle", 160, 140, 5);
						hit = true;
						break;
					}
				}
				if (hit) {
					this.projectiles.splice(i, 1);
					continue;
				}
			} else {
				let hitPlayer = false;
				for (const p of this.players) {
					if (!p.alive || p.bubble) continue;
					if (rectsOverlap(projRect, p)) {
						this.hurtPlayer(p, 1, false);
						hitPlayer = true;
						break;
					}
				}
				if (hitPlayer) {
					this.projectiles.splice(i, 1);
					continue;
				}
			}
			if (proj.ttl <= 0) this.projectiles.splice(i, 1);
		}
	}
	isEnemySupportTile(tile, allowLava = false, allowWater = false) {
		return isSolidTile(tile) || isOneWayTile(tile) || allowLava && tile === "lava" || allowWater && tile === "water";
	}
	/**
	* Moves a ground-walking enemy while preventing it from walking off ledges
	* or hovering in mid-air. Returns true if the enemy actually advanced.
	*/
	stepGroundWalker(e, moveVx, dt, allowLava = false, allowWater = false) {
		const prevBottom = e.y + e.h;
		const centerTileBelow = this.getTileAtWorld(e.x + e.w * .5, e.y + e.h + 6);
		const leftFootBelow = this.getTileAtWorld(e.x + 4, e.y + e.h + 6);
		const rightFootBelow = this.getTileAtWorld(e.x + e.w - 4, e.y + e.h + 6);
		if (!(this.isEnemySupportTile(centerTileBelow, allowLava, allowWater) || this.isEnemySupportTile(leftFootBelow, allowLava, allowWater) || this.isEnemySupportTile(rightFootBelow, allowLava, allowWater))) {
			e.vy = Math.min(540, e.vy + GRAVITY * dt);
			e.y += e.vy * dt;
			const landTile = this.getTileAtWorld(e.x + e.w * .5, e.y + e.h);
			const tileTop = Math.floor((e.y + e.h) / 48) * 48;
			const landedOneWay = e.vy >= 0 && isOneWayTile(landTile) && prevBottom <= tileTop + 18;
			if (this.isEnemySupportTile(landTile, allowLava, allowWater) && (isSolidTile(landTile) || landedOneWay || allowLava || allowWater)) {
				e.y = tileTop - e.h;
				e.homeY = e.y;
				e.vy = 0;
				e.grounded = true;
			} else e.grounded = false;
			return false;
		}
		e.vy = 0;
		e.grounded = true;
		const nextX = e.x + moveVx * dt;
		const probeX = moveVx >= 0 ? nextX + e.w + 2 : nextX - 2;
		const hitsWall = isSolidTile(this.getTileAtWorld(probeX, e.y + e.h * .35)) || isSolidTile(this.getTileAtWorld(probeX, e.y + e.h * .78));
		const floorAhead = this.getTileAtWorld(probeX, e.y + e.h + 8);
		const hasFloorAhead = this.isEnemySupportTile(floorAhead, allowLava, allowWater);
		let moved = false;
		if (hitsWall || !hasFloorAhead) {
			e.vx = -e.vx;
			e.facing = e.vx >= 0 ? 1 : -1;
		} else {
			e.x = nextX;
			moved = true;
		}
		if (e.x < e.homeX - e.patrolRange) {
			e.x = e.homeX - e.patrolRange;
			e.vx = Math.abs(e.vx);
			e.facing = 1;
			moved = false;
		} else if (e.x > e.homeX + e.patrolRange) {
			e.x = e.homeX + e.patrolRange;
			e.vx = -Math.abs(e.vx);
			e.facing = -1;
			moved = false;
		}
		return moved;
	}
	updateEnemies(dt) {
		for (let i = this.enemies.length - 1; i >= 0; i--) {
			const e = this.enemies[i];
			if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
			if (e.state === "ko") {
				e.timer += dt;
				e.x += e.vx * dt;
				e.vy += GRAVITY * dt;
				e.y += e.vy * dt;
				if (e.timer > .75) this.enemies.splice(i, 1);
				continue;
			}
			e.timer += dt;
			if (e.kind === "burbaczek") {
				if (this.stepGroundWalker(e, e.vx, dt, false, false)) e.walkDist += Math.abs(e.vx) * dt;
			} else if (e.kind === "hopper" || e.kind === "lavaFrog" || e.kind === "werewolf") {
				const allowLava = e.kind === "lavaFrog";
				const prevBottom = e.y + e.h;
				e.vy += GRAVITY * .85 * dt;
				const moveVx = e.vx * (e.kind === "werewolf" ? .95 : .65);
				const nextX = e.x + moveVx * dt;
				const edgeX = moveVx >= 0 ? nextX + e.w + 2 : nextX - 2;
				const probeFloorY = e.grounded ? e.y + e.h + 8 : Math.max(e.y + e.h + 8, e.homeY + e.h + 8);
				const aheadWalkable = this.isEnemySupportTile(this.getTileAtWorld(edgeX, probeFloorY), allowLava, false);
				if (isSolidTile(this.getTileAtWorld(edgeX, e.y + e.h * .35)) || isSolidTile(this.getTileAtWorld(edgeX, e.y + e.h * .72)) || !aheadWalkable) e.vx = -e.vx;
				else e.x = nextX;
				if (e.x < e.homeX - e.patrolRange) {
					e.x = e.homeX - e.patrolRange;
					e.vx = Math.abs(e.vx);
				} else if (e.x > e.homeX + e.patrolRange) {
					e.x = e.homeX + e.patrolRange;
					e.vx = -Math.abs(e.vx);
				}
				e.facing = e.vx >= 0 ? 1 : -1;
				e.y += e.vy * dt;
				e.grounded = false;
				const floorTile = this.getTileAtWorld(e.x + e.w / 2, e.y + e.h);
				const tileTop = Math.floor((e.y + e.h) / 48) * 48;
				const landedOneWay = e.vy >= 0 && isOneWayTile(floorTile) && prevBottom <= tileTop + 18;
				if (isSolidTile(floorTile) || landedOneWay || allowLava && floorTile === "lava" && e.y + e.h >= e.homeY + e.h) {
					e.y = allowLava && floorTile === "lava" ? e.homeY : tileTop - e.h;
					e.homeY = e.y;
					e.vy = 0;
					e.grounded = true;
					if (e.timer > (e.kind === "werewolf" ? 1.05 : 1.35)) {
						e.vy = e.kind === "lavaFrog" ? -430 : e.kind === "werewolf" ? -410 : -360;
						e.grounded = false;
						e.timer = 0;
					}
				}
			} else if (e.kind === "yeti" || e.kind === "crystalGolem" || e.kind === "alienBlob") {
				const prevBottom = e.y + e.h;
				const speedMult = e.kind === "alienBlob" ? 1.05 : .82;
				const jumpVy = e.kind === "alienBlob" ? -430 : e.kind === "yeti" ? -395 : -350;
				const jumpEvery = e.kind === "alienBlob" ? 1.1 : e.kind === "yeti" ? 1.3 : 1.55;
				e.vy = Math.min(540, e.vy + 1150 * dt);
				const moveVx = e.vx * speedMult;
				const nextX = e.x + moveVx * dt;
				const edgeX = moveVx >= 0 ? nextX + e.w + 2 : nextX - 2;
				const probeFloorY = e.grounded ? e.y + e.h + 8 : Math.max(e.y + e.h + 8, e.homeY + e.h + 8);
				const aheadWalkable = this.isEnemySupportTile(this.getTileAtWorld(edgeX, probeFloorY), false, false);
				if (isSolidTile(this.getTileAtWorld(edgeX, e.y + e.h * .35)) || isSolidTile(this.getTileAtWorld(edgeX, e.y + e.h * .72)) || !aheadWalkable) e.vx = -e.vx;
				else e.x = nextX;
				if (e.x < e.homeX - e.patrolRange) {
					e.x = e.homeX - e.patrolRange;
					e.vx = Math.abs(e.vx);
				} else if (e.x > e.homeX + e.patrolRange) {
					e.x = e.homeX + e.patrolRange;
					e.vx = -Math.abs(e.vx);
				}
				e.facing = e.vx >= 0 ? 1 : -1;
				e.y += e.vy * dt;
				e.grounded = false;
				const floorTile = this.getTileAtWorld(e.x + e.w / 2, e.y + e.h);
				const tileTop = Math.floor((e.y + e.h) / 48) * 48;
				const landedOneWay = e.vy >= 0 && isOneWayTile(floorTile) && prevBottom <= tileTop + 18;
				if (isSolidTile(floorTile) || landedOneWay) {
					e.y = tileTop - e.h;
					e.homeY = e.y;
					e.vy = 0;
					e.grounded = true;
					if (e.timer > jumpEvery) {
						e.vy = jumpVy;
						e.grounded = false;
						e.timer = 0;
					}
				}
			} else if (e.kind === "iceSlime" || e.kind === "crab") {
				const mult = e.kind === "iceSlime" ? 1.25 : 1.05;
				this.stepGroundWalker(e, e.vx * mult, dt, false, e.kind === "crab");
			} else if (e.kind === "robot") {
				if (e.state === "patrol") {
					this.stepGroundWalker(e, e.vx * .72, dt, false, false);
					if (e.timer > 1.9) {
						e.state = "windup";
						e.timer = 0;
					}
				} else if (e.state === "windup" && e.timer > .45) {
					e.state = "attack";
					e.timer = 0;
					e.vx = e.facing * 240;
				} else if (e.state === "attack") {
					if (!this.stepGroundWalker(e, e.vx, dt, false, false) || e.timer > .4) {
						e.x = Math.max(e.homeX - e.patrolRange, Math.min(e.homeX + e.patrolRange, e.x));
						e.vx = e.facing * 62;
						e.state = "patrol";
						e.timer = 0;
					}
				}
			} else if (e.kind === "pufferfish" || e.kind === "steamTurret" || e.kind === "astroSlime") {
				const nearest = this.findNearestPlayer(e.x, e.y);
				if (nearest) e.facing = nearest.x >= e.x ? 1 : -1;
				const period = e.kind === "steamTurret" ? 2 : e.kind === "astroSlime" ? 2.1 : 2.35;
				if (e.state === "patrol" && e.timer > period) {
					e.state = "windup";
					e.timer = 0;
				} else if (e.state === "windup" && e.timer > .5) {
					e.state = "patrol";
					e.timer = 0;
					if (nearest && Math.abs(nearest.x - e.x) < 580) {
						const projKind = e.kind === "pufferfish" ? "inkBlob" : e.kind === "steamTurret" ? "plasma" : "laser";
						const speed = e.kind === "astroSlime" ? 320 : 255;
						this.projectiles.push({
							id: this.nextId++,
							kind: projKind,
							ownerId: "enemy",
							x: e.x + e.w / 2 + e.facing * 20,
							y: e.y + 18,
							vx: e.facing * speed,
							vy: e.kind === "pufferfish" ? -45 : 0,
							radius: e.kind === "astroSlime" ? 7 : 8,
							spin: 0,
							bounces: 0,
							ttl: 2.6
						});
					}
				}
			} else if (e.kind === "swooper" || e.kind === "snowOwl" || e.kind === "jellyfish" || e.kind === "gearDrone" || e.kind === "sporeBat" || e.kind === "prismWisp" || e.kind === "ufo") {
				const speedMult = e.kind === "ufo" ? 1.42 : e.kind === "gearDrone" ? 1.32 : e.kind === "snowOwl" ? 1.25 : e.kind === "jellyfish" ? .65 : e.kind === "prismWisp" ? .9 : 1.15;
				const bobAmp = e.kind === "jellyfish" ? 42 : e.kind === "snowOwl" ? 44 : e.kind === "ufo" ? 24 : 30;
				const bobFreq = e.kind === "ufo" ? 4.2 : e.kind === "jellyfish" ? 1.8 : e.kind === "gearDrone" ? 3.8 : 3;
				e.x += e.vx * speedMult * dt;
				e.y = e.homeY + Math.sin(this.worldTime * bobFreq + e.id) * bobAmp;
				if (e.x < e.homeX - e.patrolRange) e.vx = Math.abs(e.vx);
				if (e.x > e.homeX + e.patrolRange) e.vx = -Math.abs(e.vx);
				e.facing = e.vx >= 0 ? 1 : -1;
				if (e.kind === "prismWisp" && e.timer > 2.6) {
					e.timer = 0;
					const nearest = this.findNearestPlayer(e.x, e.y);
					if (nearest && Math.hypot(nearest.x - e.x, nearest.y - e.y) < 480) {
						const dx = nearest.x - e.x;
						const dy = nearest.y - e.y;
						const len = Math.hypot(dx, dy) || 1;
						this.launchBossProjectile("crystalShard", e.x + e.w / 2, e.y + e.h / 2, dx / len * 240, dy / len * 240, 8, 2.2);
					}
				}
			} else if (e.kind === "ghost") {
				const nearest = this.findNearestPlayer(e.x, e.y);
				if (nearest && Math.hypot(nearest.x - e.x, nearest.y - e.y) < 340) {
					const dirX = nearest.x > e.x ? 1 : -1;
					e.facing = dirX;
					e.x += dirX * 52 * dt;
					const targetY = Math.max(e.homeY - 48, Math.min(e.homeY + 58, nearest.y - 4));
					e.y += (targetY - e.y) * Math.min(1, dt * 1.4) + Math.sin(this.worldTime * 3 + e.id) * 18 * dt;
					e.x = Math.max(e.homeX - e.patrolRange * 1.25, Math.min(e.homeX + e.patrolRange * 1.25, e.x));
				} else {
					e.x += e.vx * .72 * dt;
					e.y = e.homeY + Math.sin(this.worldTime * 2.2 + e.id) * 26;
					if (e.x < e.homeX - e.patrolRange) e.vx = Math.abs(e.vx);
					if (e.x > e.homeX + e.patrolRange) e.vx = -Math.abs(e.vx);
					e.facing = e.vx >= 0 ? 1 : -1;
				}
			} else if (e.kind === "crow") {
				e.x += e.vx * 1.55 * dt;
				const swoop = Math.sin(this.worldTime * 2.7 + e.id * 1.3);
				e.y = e.homeY + (swoop > 0 ? swoop * 58 : swoop * 16);
				if (e.x < e.homeX - e.patrolRange) e.vx = Math.abs(e.vx);
				if (e.x > e.homeX + e.patrolRange) e.vx = -Math.abs(e.vx);
				e.facing = e.vx >= 0 ? 1 : -1;
			} else if (e.kind === "facelessShadow") {
				const nearest = this.findNearestPlayer(e.x, e.y);
				if (nearest && Math.hypot(nearest.x - e.x, nearest.y - e.y) < 420) {
					e.facing = nearest.x >= e.x ? 1 : -1;
					e.x += e.facing * 38 * dt;
					const targetY = Math.max(e.homeY - 38, Math.min(e.homeY + 110, nearest.y - 28));
					e.y += (targetY - e.y) * Math.min(1, dt * 1.1);
				} else {
					e.x += e.vx * .6 * dt;
					e.y = e.homeY + Math.sin(this.worldTime * 2.1 + e.id) * 20;
					if (e.x < e.homeX - e.patrolRange) e.vx = Math.abs(e.vx);
					if (e.x > e.homeX + e.patrolRange) e.vx = -Math.abs(e.vx);
					e.facing = e.vx >= 0 ? 1 : -1;
				}
			} else if (e.kind === "hauntedDoll") {
				if (e.state === "patrol") {
					this.stepGroundWalker(e, e.vx * .55, dt, false, false);
					if (e.timer > 1.8) {
						e.state = "windup";
						e.timer = 0;
					}
				} else if (e.state === "windup" && e.timer > .48) {
					e.state = "attack";
					e.timer = 0;
					e.vx = e.facing * 230;
				} else if (e.state === "attack") {
					if (!this.stepGroundWalker(e, e.vx, dt, false, false) || e.timer > .38) {
						e.x = Math.max(e.homeX - e.patrolRange, Math.min(e.homeX + e.patrolRange, e.x));
						e.vx = e.facing * 62;
						e.state = "patrol";
						e.timer = 0;
					}
				}
			} else if (e.kind === "spitter") {
				const nearest = this.findNearestPlayer(e.x, e.y);
				if (nearest) e.facing = nearest.x >= e.x ? 1 : -1;
				if (e.state === "patrol" && e.timer > 2.2) {
					e.state = "windup";
					e.timer = 0;
				} else if (e.state === "windup" && e.timer > .55) {
					e.state = "patrol";
					e.timer = 0;
					if (nearest && Math.abs(nearest.x - e.x) < 560) this.projectiles.push({
						id: this.nextId++,
						kind: "seed",
						ownerId: "enemy",
						x: e.x + e.w / 2 + e.facing * 20,
						y: e.y + 18,
						vx: e.facing * 255,
						vy: -30,
						radius: 7,
						spin: 0,
						bounces: 0,
						ttl: 2.5
					});
				}
			} else if (e.kind === "boss") {
				const nearest = this.findNearestPlayer(e.x, e.y);
				if (nearest) e.facing = nearest.x >= e.x ? 1 : -1;
				const bossId = e.bossId ?? this.level.bossId ?? "vampire";
				const arenaLeft = (this.level.bossArenaStartCol ?? 60) * 48;
				const arenaRight = Math.max(arenaLeft + 44, (this.level.cols - 4) * 48 - e.w);
				if (e.state === "patrol") {
					e.x += Math.sin(this.worldTime * (bossId === "pumpkin" ? 1.8 : 1.4)) * 58 * dt;
					e.x = Math.max(arenaLeft + 44, Math.min(arenaRight, e.x));
					if (e.timer > (bossId === "gargoyle" ? 1.75 : 2.1)) {
						e.state = "windup";
						e.timer = 0;
					}
				} else if (e.state === "windup" && e.timer > .65) {
					if (bossId === "patchwork") {
						e.state = "attack";
						e.timer = 0;
						e.vx = e.facing * 430;
					} else if (bossId === "pharaoh") {
						const x = e.x + e.w / 2 + e.facing * 30;
						for (const vy of [
							-125,
							0,
							125
						]) this.launchBossProjectile("bandage", x, e.y + 38, e.facing * 280, vy, 10, 2.2);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "pumpkin" && nearest) {
						const sx = e.x + e.w / 2 + e.facing * 24;
						const sy = e.y + 35;
						const dx = nearest.x + nearest.w / 2 - sx;
						const dy = nearest.y + nearest.h / 2 - sy;
						const angle = Math.atan2(dy, dx);
						for (const spread of [
							-.38,
							0,
							.38
						]) this.launchBossProjectile("fireball", sx, sy, Math.cos(angle + spread) * 335, Math.sin(angle + spread) * 335, 11, 2.2);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "gargoyle" && nearest) {
						const targetX = nearest.x + nearest.w / 2;
						for (const offset of [
							-88,
							0,
							88
						]) this.launchBossProjectile("lightning", targetX + offset, nearest.y - 210, 0, 540, 9, 1.6);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "frostKing" && nearest) {
						const sx = e.x + e.w / 2 + e.facing * 26;
						const sy = e.y + 36;
						for (const vy of [
							-140,
							0,
							140
						]) this.launchBossProjectile("iceShard", sx, sy, e.facing * 315, vy, 9, 2.3);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "kraken" && nearest) {
						const sx = e.x + e.w / 2 + e.facing * 28;
						const sy = e.y + 32;
						for (const vxOff of [
							-100,
							0,
							100
						]) this.launchBossProjectile("inkBlob", sx, sy, e.facing * 220 + vxOff * .4, -220, 11, 2.6);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "megaBot" && nearest) {
						const sx = e.x + e.w / 2 + e.facing * 28;
						const sy = e.y + 38;
						const dx = nearest.x + nearest.w / 2 - sx;
						const dy = nearest.y + nearest.h / 2 - sy;
						const len = Math.hypot(dx, dy) || 1;
						this.launchBossProjectile("plasma", sx, sy, dx / len * 340, dy / len * 340, 12, 2.8);
						this.launchBossProjectile("plasma", sx, sy - 14, e.facing * 270, -140, 9, 2.5);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "crystalQueen" && nearest) {
						const sx = e.x + e.w / 2;
						const sy = e.y + 34;
						const baseAngle = Math.atan2(nearest.y - sy, nearest.x - sx);
						for (const spread of [
							-.48,
							-.24,
							0,
							.24,
							.48
						]) this.launchBossProjectile("crystalShard", sx, sy, Math.cos(baseAngle + spread) * 305, Math.sin(baseAngle + spread) * 305, 9, 2.4);
						e.state = "patrol";
						e.timer = 0;
					} else if (bossId === "starLord" && nearest) {
						const sx = e.x + e.w / 2 + e.facing * 26;
						const sy = e.y + 36;
						const dx = nearest.x + nearest.w / 2 - sx;
						const dy = nearest.y + nearest.h / 2 - sy;
						const angle = Math.atan2(dy, dx);
						for (const spread of [
							-.26,
							0,
							.26
						]) this.launchBossProjectile("laser", sx, sy, Math.cos(angle + spread) * 390, Math.sin(angle + spread) * 390, 9, 2.4);
						e.state = "patrol";
						e.timer = 0;
					} else if (nearest) {
						const sx = e.x + e.w / 2 + e.facing * 28;
						const sy = e.y + 40;
						const dx = nearest.x + nearest.w / 2 - sx;
						const dy = nearest.y + nearest.h / 2 - sy;
						const length = Math.hypot(dx, dy) || 1;
						this.launchBossProjectile("fireball", sx, sy, dx / length * 320, dy / length * 320, 12, 2.8);
						e.state = "patrol";
						e.timer = 0;
					} else {
						e.state = "patrol";
						e.timer = 0;
					}
				} else if (e.state === "attack" && bossId === "patchwork") {
					e.x += e.vx * dt;
					if (e.x < arenaLeft + 36 || e.x > arenaRight || e.timer > .46) {
						e.x = Math.max(arenaLeft + 36, Math.min(arenaRight, e.x));
						e.vx = 0;
						e.state = "patrol";
						e.timer = 0;
					}
				}
			}
			for (const p of this.players) {
				if (!p.alive || p.bubble) continue;
				if (!rectsOverlap(p, e)) continue;
				if (isStompHit(p.y + p.h, p.vy, e.y, e.h, dt)) {
					p.vy = -440;
					p.doubleJumpUsed = false;
					p.scaleX = 1.18;
					p.scaleY = .82;
					sound.playStomp();
					this.damageEnemy(e, p, 1);
					if (e.hp <= 0) break;
				} else this.hurtPlayer(p, 1, false);
			}
		}
	}
	launchBossProjectile(kind, x, y, vx, vy, radius, ttl = 2.4) {
		this.projectiles.push({
			id: this.nextId++,
			kind,
			ownerId: "enemy",
			x,
			y,
			vx,
			vy,
			radius,
			spin: 0,
			bounces: 0,
			ttl
		});
	}
	damageEnemy(e, attacker, dmg) {
		e.hp -= dmg;
		e.hitFlash = .1;
		if (e.hp <= 0) this.koEnemy(e, attacker);
		else {
			this.hitstopTimer = .03;
			this.trauma = Math.min(1, this.trauma + .25);
			if (e.kind === "boss") sound.playBossHit();
			else sound.playStomp();
			this.spawnFloatingText(e.x + e.w / 2, e.y - 10, `HP ${e.hp}`, "#FFD15C");
		}
	}
	koEnemy(e, attacker) {
		e.state = "ko";
		e.timer = 0;
		e.vy = -310;
		e.vx = attacker.facing * 120;
		attacker.combo += 1;
		attacker.comboTimer = 2.6;
		const pts = calculateScoreGain(e.kind === "boss" ? 1200 : 120, attacker.combo);
		attacker.score += pts;
		sound.playKo();
		this.hitstopTimer = HITSTOP_KO;
		this.trauma = Math.min(1, this.trauma + (e.kind === "boss" ? .8 : .32));
		this.spawnParticles(e.x + e.w / 2, e.y + e.h / 2, e.kind === "boss" ? 28 : 14, "#FFE58F", "puff", 180, 180, 6);
		this.spawnFloatingText(e.x + e.w / 2, e.y - 8, `+${pts}`, "#FFF5C2");
		if (e.kind === "boss") {
			const bossId = e.bossId ?? this.level.bossId ?? "vampire";
			this.showToast(getBossDefeatText(bossId, BOSS_DEFS[bossId].defeatText, this.lang), 3.2);
			this.pickups = this.pickups.filter((pickup) => pickup.kind !== "bird");
			this.projectiles = this.projectiles.filter((projectile) => projectile.kind !== "bird");
		}
	}
	hurtPlayer(p, amount, fromLava) {
		const res = applyDamageToPlayer(p, amount, this.mode === "2p");
		if (res.shieldBroken) {
			sound.playShieldBreak();
			this.trauma = Math.min(1, this.trauma + .45);
			this.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 16, "#F4728C", "circle", 180, 120, 6);
			this.spawnFloatingText(p.x + p.w / 2, p.y - 12, UI_TEXT[this.lang].engine.shieldBroke, "#FFC4D0");
			return;
		}
		if (!res.damaged) return;
		this.damageTaken += 1;
		p.hitFlash = .16;
		this.hitstopTimer = HITSTOP_HEAVY;
		this.trauma = Math.min(1, this.trauma + .55);
		sound.playHurt();
		this.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 14, fromLava ? "#FF622E" : "#E57E77", "circle", 160, 200, 5.5);
		if (res.bubbled) {
			p.carrying = null;
			p.vx = 0;
			p.vy = 0;
			p.bubbleTimer = 0;
			this.spawnFloatingText(p.x + p.w / 2, p.y - 16, UI_TEXT[this.lang].engine.bubbleHelp, "#8AC7E5");
		}
	}
	findNearestPlayer(x, y) {
		let best = null;
		let bestD = 1e400;
		for (const p of this.players) {
			if (!p.alive || p.bubble) continue;
			const d = Math.hypot(p.x - x, p.y - y);
			if (d < bestD) {
				bestD = d;
				best = p;
			}
		}
		return best;
	}
	updateCamera(dt) {
		const worldW = this.level.cols * 48;
		const worldH = this.level.rows * 48;
		const { targetX, targetY } = computeCoopCameraTarget(this.players, this.viewW, this.viewH, worldW, worldH);
		this.camX += (targetX - this.camX) * (1 - Math.exp(-7.5 * dt));
		this.camY += (targetY - this.camY) * (1 - Math.exp(-5.5 * dt));
	}
	checkEndConditions() {
		if (this.phase !== "playing") return;
		if (checkAllPlayersDown(this.players)) {
			this.saveBestScore();
			this.phase = "defeat";
			sound.stopMusic();
			sound.playDefeat();
			this.syncBodyState();
			this.emitHud();
			if (this.btRole === "host") this.emitBtState();
		}
	}
	triggerVictory() {
		if (this.phase !== "playing") return;
		const bonus = 500 + Math.max(0, Math.round(120 - this.elapsed)) * 5;
		if (this.players[0]) this.players[0].score += bonus;
		this.saveBestScore();
		this.highestUnlocked = advanceLevelUnlock(this.highestUnlocked, this.levelIndex, LEVELS.length);
		const unlockRes = unlockSkinForLevel(this.unlockedSkins, this.levelIndex);
		this.unlockedSkins = unlockRes.unlockedSkins;
		this.newlyUnlockedSkin = unlockRes.newlyUnlocked;
		let anyHatExpired = false;
		for (const p of this.players) if (advanceHatAfterVictory(p).expired) anyHatExpired = true;
		this.persistHats();
		if (anyHatExpired) this.showToast(UI_TEXT[this.lang].engine.hatExpired, 2.6);
		try {
			window.localStorage.setItem(STORAGE_UNLOCK_KEY, String(this.highestUnlocked));
			window.localStorage.setItem(STORAGE_UNLOCKED_SKINS_KEY, JSON.stringify(this.unlockedSkins));
		} catch {}
		this.phase = "victory";
		sound.stopMusic();
		sound.playVictory();
		this.syncBodyState();
		this.emitHud();
		if (this.btRole === "host") this.emitBtState();
	}
	redeemCode(raw) {
		if (!isUnlockAllCode(raw)) return false;
		this.cheatMode = true;
		this.highestUnlocked = LEVELS.length - 1;
		this.unlockedSkins = SKIN_LIST.map((s) => s.id);
		try {
			window.localStorage.setItem(STORAGE_CHEAT_KEY, "1");
			window.localStorage.setItem(STORAGE_UNLOCK_KEY, String(this.highestUnlocked));
			window.localStorage.setItem(STORAGE_UNLOCKED_SKINS_KEY, JSON.stringify(this.unlockedSkins));
		} catch {}
		sound.playPowerUp();
		this.showToast(UI_TEXT[this.lang].engine.cheatActivated, 3.2);
		this.emitHud(true);
		return true;
	}
	saveBestScore() {
		if (this.cheatMode) return;
		const total = this.players.reduce((s, p) => s + p.score, 0);
		if (total > this.bestScore) {
			this.bestScore = total;
			try {
				window.localStorage.setItem(STORAGE_BEST_KEY, String(this.bestScore));
			} catch {}
		}
	}
	getTileAtWorld(wx, wy) {
		const col = Math.floor(wx / 48);
		const row = Math.floor(wy / 48);
		return this.level.tiles[row]?.[col] ?? "empty";
	}
	updateParticles(dt) {
		for (const p of this.particles) {
			if (!p.active) continue;
			p.life -= dt;
			if (p.life <= 0) {
				p.active = false;
				continue;
			}
			p.vy += p.gravity * dt;
			p.x += p.vx * dt;
			p.y += p.vy * dt;
			p.alpha = p.life / p.maxLife;
		}
	}
	updateFloatingTexts(dt) {
		for (const ft of this.floatingTexts) {
			if (!ft.active) continue;
			ft.life -= dt;
			if (ft.life <= 0) {
				ft.active = false;
				continue;
			}
			ft.y += ft.vy * dt;
		}
	}
	render() {
		const shakeMag = this.trauma * this.trauma * 12;
		const shakeX = (Math.random() * 2 - 1) * shakeMag;
		const shakeY = (Math.random() * 2 - 1) * shakeMag;
		renderGameWorld(this.ctx, this.viewW, this.viewH, {
			level: this.level,
			players: this.players,
			enemies: this.enemies,
			tufts: this.tufts,
			pickups: this.pickups,
			projectiles: this.projectiles,
			platforms: this.platforms,
			rewards: this.rewards,
			particles: this.particles,
			floatingTexts: this.floatingTexts,
			camX: this.camX,
			camY: this.camY,
			shakeX,
			shakeY,
			time: this.worldTime,
			mode: this.mode,
			isTitle: this.phase === "title",
			lang: this.lang
		});
	}
	emitHud(force = false) {
		let bossHp = 0;
		let bossMaxHp = 0;
		for (let i = 0; i < this.enemies.length; i++) {
			const e = this.enemies[i];
			if (e.kind === "boss" && e.state !== "ko") {
				bossHp = e.hp;
				bossMaxHp = e.maxHp;
				break;
			}
		}
		let totalScore = 0;
		let totalCoins = 0;
		let totalCherries = 0;
		let playersSig = "";
		for (let i = 0; i < this.players.length; i++) {
			const p = this.players[i];
			totalScore += p.score;
			totalCoins += p.coins;
			totalCherries += p.cherries;
			playersSig += `${p.id}:${p.skin}:${p.hp}:${p.activePower ?? ""}:${Math.ceil(p.powerTimer * 2)}:${p.shieldActive ? 1 : 0}:${p.carrying ? 1 : 0}:${p.bubble ? 1 : 0}:${p.alive ? 1 : 0}:${p.combo}:${p.hatId ?? ""}:${p.hatLevelsLeft}|`;
		}
		const progressPct = calculateProgressPct(this.maxReachedX, this.level.spawnP1.col * 48, this.level.goal.col * 48);
		const bossId = this.level.bossId ?? "vampire";
		const bossName = this.level.hasBoss ? getBossName(bossId, BOSS_DEFS[bossId].name, this.lang) : null;
		const sig = `${this.lang}|${this.phase}|${this.mode}|${this.levelIndex}|${totalScore}|${totalCoins}|${totalCherries}|${progressPct}|${bossName ?? ""}|${bossHp}|${this.damageTaken}|${sound.isMuted() ? 1 : 0}|${sound.isMusicEnabled() ? 1 : 0}|${this.highestUnlocked}|${this.unlockedSkins.length}|${this.newlyUnlockedSkin ?? ""}|${this.toastText}|${this.cheatMode ? 1 : 0}|${playersSig}`;
		if (!force && sig === this.lastHudSig) return;
		this.lastHudSig = sig;
		this.onHudUpdate({
			phase: this.phase,
			mode: this.mode,
			levelIndex: this.levelIndex,
			levelCode: this.level.code,
			levelName: this.level.name,
			theme: this.level.theme,
			elapsed: this.elapsed,
			totalScore,
			totalCoins,
			totalCherries,
			bestScore: this.cheatMode ? this.bestScore : Math.max(this.bestScore, totalScore),
			progressPct,
			bossName,
			bossHp,
			bossMaxHp,
			damageTaken: this.damageTaken,
			players: this.players.map((p) => ({
				id: p.id,
				skin: p.skin,
				hp: p.hp,
				maxHp: p.maxHp,
				activePower: p.activePower,
				powerTimer: p.powerTimer,
				powerMaxDuration: p.powerMaxDuration,
				shieldActive: p.shieldActive,
				carrying: p.carrying !== null,
				coins: p.coins,
				score: p.score,
				bubble: p.bubble,
				alive: p.alive,
				combo: p.combo,
				hatId: p.hatId,
				hatLevelsLeft: p.hatLevelsLeft
			})),
			muted: sound.isMuted(),
			musicEnabled: sound.isMusicEnabled(),
			highestUnlocked: this.highestUnlocked,
			unlockedSkins: [...this.unlockedSkins],
			newlyUnlockedSkin: this.newlyUnlockedSkin,
			toastText: this.toastText,
			cheatMode: this.cheatMode
		});
	}
};
var DEFAULT_HIGH_SCORES = [
	{
		id: "seed-1",
		name: "KapiMistrz",
		score: 2850,
		coins: 24,
		levelCode: "2-5",
		mode: "1p",
		skin: "yuzu",
		outcome: "victory",
		date: "2026-12-20"
	},
	{
		id: "seed-2",
		name: "DJ Kapibara",
		score: 2150,
		coins: 19,
		levelCode: "1-4",
		mode: "2p",
		skin: "dj",
		outcome: "victory",
		date: "2026-12-21"
	},
	{
		id: "seed-3",
		name: "SzalikTeam",
		score: 1620,
		coins: 14,
		levelCode: "1-3",
		mode: "2p",
		skin: "scarf",
		outcome: "victory",
		date: "2026-12-22"
	},
	{
		id: "seed-4",
		name: "Dzwoneczek",
		score: 1180,
		coins: 11,
		levelCode: "1-2",
		mode: "1p",
		skin: "bell",
		outcome: "victory",
		date: "2026-12-23"
	},
	{
		id: "seed-5",
		name: "Śpioch",
		score: 840,
		coins: 8,
		levelCode: "1-1",
		mode: "1p",
		skin: "sleepy",
		outcome: "victory",
		date: "2026-12-24"
	}
];
function makeEntryId() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `hs-${crypto.randomUUID()}`;
	return `hs-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
function sanitizeHighScoreEntry(raw, fallbackIndex = 0) {
	if (!raw || typeof raw !== "object") return null;
	const r = raw;
	const score = typeof r.score === "number" && Number.isFinite(r.score) ? Math.max(0, Math.round(r.score)) : null;
	if (score === null) return null;
	const coins = typeof r.coins === "number" && Number.isFinite(r.coins) ? Math.max(0, Math.round(r.coins)) : 0;
	const name = typeof r.name === "string" ? r.name.trim().slice(0, 16) || "Kapibara" : "Kapibara";
	const levelCode = typeof r.levelCode === "string" && r.levelCode.trim() ? r.levelCode.trim().slice(0, 8) : "1-1";
	const mode = r.mode === "2p" ? "2p" : "1p";
	const skin = typeof r.skin === "string" && Object.hasOwn(SKINS, r.skin) ? r.skin : "scarf";
	const outcome = r.outcome === "victory" ? "victory" : "defeat";
	const date = typeof r.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.date) ? r.date : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	return {
		id: typeof r.id === "string" && r.id.trim() ? r.id.trim().slice(0, 64) : `hs-legacy-${fallbackIndex}`,
		name,
		score,
		coins,
		levelCode,
		mode,
		skin,
		outcome,
		date
	};
}
function sortAndTrimHighScores(entries) {
	return [...entries].filter((e) => Number.isFinite(e.score) && e.score >= 0).sort((a, b) => b.score - a.score || b.coins - a.coins).slice(0, 10);
}
function isHighScoreCandidate(entries, score) {
	if (!Number.isFinite(score) || score <= 0) return false;
	if (entries.length < 10) return true;
	const sorted = sortAndTrimHighScores(entries);
	return score >= sorted[sorted.length - 1].score;
}
function insertHighScore(entries, newEntry) {
	const cleanName = newEntry.name.trim().slice(0, 16) || "Kapibara";
	const entry = {
		...newEntry,
		name: cleanName,
		id: makeEntryId(),
		date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
	};
	return sortAndTrimHighScores([...entries, entry]);
}
function loadHighScores() {
	if (typeof window === "undefined") return DEFAULT_HIGH_SCORES;
	try {
		const raw = window.localStorage.getItem(STORAGE_HIGHSCORES_KEY);
		if (!raw) return DEFAULT_HIGH_SCORES;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_HIGH_SCORES;
		const valid = parsed.map((item, idx) => sanitizeHighScoreEntry(item, idx)).filter((item) => item !== null);
		if (valid.length === 0) return DEFAULT_HIGH_SCORES;
		return sortAndTrimHighScores(valid);
	} catch {
		return DEFAULT_HIGH_SCORES;
	}
}
function saveHighScores(entries) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_HIGHSCORES_KEY, JSON.stringify(sortAndTrimHighScores(entries)));
	} catch {}
}
// src/App.tsx
var INITIAL_HUD = {
	phase: "title",
	mode: "1p",
	levelIndex: 0,
	levelCode: "1-1",
	levelName: "Słoneczna Łąka",
	theme: "meadow",
	elapsed: 0,
	totalScore: 0,
	totalCoins: 0,
	totalCherries: 0,
	bestScore: 0,
	progressPct: 0,
	bossName: null,
	bossHp: 0,
	bossMaxHp: 0,
	damageTaken: 0,
	players: [{
		id: 1,
		skin: "scarf",
		hp: 3,
		maxHp: 3,
		activePower: null,
		powerTimer: 0,
		powerMaxDuration: 0,
		shieldActive: false,
		carrying: false,
		coins: 0,
		score: 0,
		bubble: false,
		alive: true,
		combo: 0,
		hatId: null,
		hatLevelsLeft: 0
	}],
	muted: false,
	musicEnabled: true,
	highestUnlocked: 0,
	unlockedSkins: [...STARTER_SKINS],
	newlyUnlockedSkin: null,
	toastText: "",
	cheatMode: false
};
function App() {
	const canvasRef = import_react.useRef(null);
	const engineRef = import_react.useRef(null);
	const [hud, setHud] = import_react.useState(INITIAL_HUD);
	const [lang, setLang] = import_react.useState(() => loadLanguage());
	const [mode, setMode] = import_react.useState("1p");
	const [skinP1, setSkinP1] = import_react.useState("scarf");
	const [skinP2, setSkinP2] = import_react.useState("dj");
	const [levelIndex, setLevelIndex] = import_react.useState(0);
	const [highScores, setHighScores] = import_react.useState(() => loadHighScores());
	const [showHighScores, setShowHighScores] = import_react.useState(false);
	const [scoreSaved, setScoreSaved] = import_react.useState(false);
	const [showTouchControls, setShowTouchControls] = import_react.useState(() => {
		if (typeof window === "undefined") return false;
		if (new URLSearchParams(window.location.search).get("touch") === "1") return true;
		return (window.matchMedia?.("(pointer: coarse)").matches ?? false) || navigator.maxTouchPoints > 0 || window.innerWidth <= 900;
	});
	const btServiceRef = import_react.useRef(null);
	const [btTransport] = import_react.useState(() => getBtTransportKind());
	const [btStatus, setBtStatus] = import_react.useState("idle");
	const [btRole, setBtRole] = import_react.useState(null);
	const [btPeerName, setBtPeerName] = import_react.useState("");
	const [btErrorCode, setBtErrorCode] = import_react.useState("");
	const [btPairedDevices, setBtPairedDevices] = import_react.useState([]);
	const [btShowDevicePicker, setBtShowDevicePicker] = import_react.useState(false);
	const prevPhaseRef = import_react.useRef(hud.phase);
	const langRef = import_react.useRef(lang);
	import_react.useEffect(() => {
		langRef.current = lang;
	}, [lang]);
	import_react.useEffect(() => {
		if ((hud.phase === "victory" || hud.phase === "defeat") && prevPhaseRef.current !== hud.phase) setScoreSaved(false);
		prevPhaseRef.current = hud.phase;
	}, [hud.phase]);
	import_react.useEffect(() => {
		engineRef.current?.setModalOpen(showHighScores);
	}, [showHighScores]);
	import_react.useEffect(() => {
		if (typeof document !== "undefined") document.documentElement.lang = lang;
		engineRef.current?.setLanguage(lang);
	}, [lang]);
	const handleLanguageChange = import_react.useCallback((nextLang) => {
		setLang(nextLang);
		saveLanguage(nextLang);
	}, []);
	import_react.useEffect(() => {
		if (typeof window === "undefined") return;
		if (new URLSearchParams(window.location.search).get("touch") === "1") return;
		const onResize = () => {
			const isCoarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
			setShowTouchControls(isCoarse || navigator.maxTouchPoints > 0 || window.innerWidth <= 900);
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const engine = new GameEngine(canvas, (snapshot) => {
			setHud(snapshot);
		});
		engineRef.current = engine;
		engine.setLanguage(loadLanguage());
		engine.startLoop();
		const params = new URLSearchParams(window.location.search);
		const paramLang = params.get("lang");
		if (paramLang === "pl" || paramLang === "en") {
			setLang(paramLang);
			saveLanguage(paramLang);
			engine.setLanguage(paramLang);
		}
		if (params.get("scores") === "1") {
			setShowHighScores(true);
			engine.setModalOpen(true);
		}
		if (params.get("mode") === "2p") {
			setMode("2p");
			engine.setMode("2p");
		}
		const paramLevel = params.get("level");
		let parsedLevelIdx = 0;
		if (paramLevel !== null && paramLevel.trim() !== "") {
			const raw = Number(paramLevel);
			if (Number.isFinite(raw)) {
				parsedLevelIdx = clampLevelIndex(raw, LEVELS.length);
				setLevelIndex(parsedLevelIdx);
				engine.selectLevel(parsedLevelIdx, true);
			}
		}
		if (params.get("autostart") === "1") engine.startGame(parsedLevelIdx, paramLevel !== null && paramLevel.trim() !== "");
		const btService = new BluetoothMultiplayerService({
			onStatus: (status, role, peerName, error) => {
				setBtStatus(status);
				setBtRole(role);
				setBtPeerName(peerName);
				setBtErrorCode(error ?? "");
				if (status === "connected" && role) {
					setBtShowDevicePicker(false);
					engine.setBluetoothSession(role, (pkt) => btService.send(pkt));
				} else if (status === "idle" || status === "error") engine.setBluetoothSession(null, null);
			},
			onPacket: (pkt) => {
				if (pkt.t === "bye") {
					btService.disconnect(false);
					engine.setBluetoothSession(null, null);
					setBtErrorCode(UI_TEXT[langRef.current].bt.peerDisconnected);
					engine.goToTitle();
					return;
				}
				const res = engine.handleBluetoothPacket(pkt);
				if (pkt.t === "start") {
					setLevelIndex(pkt.levelIndex);
					setSkinP1(pkt.skinP1);
					setSkinP2(pkt.skinP2);
				}
				if (res?.lobby) {
					setLevelIndex(res.lobby.levelIndex);
					setSkinP1(res.lobby.skinP1);
					setSkinP2(res.lobby.skinP2);
				}
				if (res?.skin) {
					if (res.skin.playerId === 1) setSkinP1(res.skin.skin);
					else setSkinP2(res.skin.skin);
				}
			},
			onDisconnect: () => {
				engine.setBluetoothSession(null, null);
				setBtErrorCode(UI_TEXT[langRef.current].bt.peerDisconnected);
				if (prevPhaseRef.current === "playing" || prevPhaseRef.current === "paused") engine.goToTitle();
			}
		});
		btServiceRef.current = btService;
		return () => {
			btService.destroy();
			btServiceRef.current = null;
			engine.destroy();
			engineRef.current = null;
		};
	}, []);
	const handleModeChange = (nextMode) => {
		setMode(nextMode);
		if (nextMode === "1p" && btStatus !== "idle") {
			btServiceRef.current?.disconnect(true);
			setBtShowDevicePicker(false);
			setBtErrorCode("");
		}
		engineRef.current?.setMode(nextMode);
	};
	const handleBtHost = import_react.useCallback(() => {
		setBtShowDevicePicker(false);
		setBtErrorCode("");
		btServiceRef.current?.startHost();
	}, []);
	const handleBtRefreshDevices = import_react.useCallback(async () => {
		const svc = btServiceRef.current;
		if (!svc) return;
		await svc.requestPermissions();
		const list = await svc.getPairedDevices();
		setBtPairedDevices(list);
	}, []);
	const handleBtToggleJoin = import_react.useCallback(() => {
		setBtShowDevicePicker((prev) => {
			const next = !prev;
			if (next) handleBtRefreshDevices();
			return next;
		});
	}, [handleBtRefreshDevices]);
	const handleBtOpenSettings = import_react.useCallback(() => {
		btServiceRef.current?.openSettings();
	}, []);
	const handleBtConnectDevice = import_react.useCallback((device) => {
		setBtErrorCode("");
		btServiceRef.current?.connectNative(device);
	}, []);
	const handleBtConnectWebBt = import_react.useCallback(() => {
		setBtErrorCode("");
		btServiceRef.current?.connectWebBluetooth();
	}, []);
	const handleBtDisconnect = import_react.useCallback(() => {
		setBtShowDevicePicker(false);
		setBtErrorCode("");
		btServiceRef.current?.disconnect(true);
		engineRef.current?.setBluetoothSession(null, null);
	}, []);
	const handleSkinChange = (playerId, skin) => {
		if (!hud.unlockedSkins.includes(skin)) return;
		if (playerId === 1) setSkinP1(skin);
		else setSkinP2(skin);
		engineRef.current?.setSkin(playerId, skin);
	};
	const handleLevelChange = (idx) => {
		if (idx > hud.highestUnlocked) return;
		setLevelIndex(idx);
		engineRef.current?.selectLevel(idx);
	};
	const handleStart = () => {
		if (mode === "2p" && (btStatus !== "connected" || btRole !== "host")) return;
		setShowHighScores(false);
		engineRef.current?.startGame(levelIndex);
	};
	const handleTouchInput = import_react.useCallback((control, pressed) => {
		engineRef.current?.setVirtualInput(control, pressed);
	}, []);
	const handleToggleTouch = import_react.useCallback(() => setShowTouchControls((v) => !v), []);
	const handleToggleMusic = import_react.useCallback(() => engineRef.current?.toggleMusic(), []);
	const handleToggleMute = import_react.useCallback(() => engineRef.current?.toggleMute(), []);
	const handleRestart = import_react.useCallback(() => engineRef.current?.restartLevel(), []);
	const handlePauseToggle = import_react.useCallback(() => {
		engineRef.current?.setPaused(prevPhaseRef.current === "playing");
	}, []);
	const handleSaveScore = (name) => {
		if (hud.cheatMode || scoreSaved || !isHighScoreCandidate(highScores, hud.totalScore)) return;
		const next = insertHighScore(highScores, {
			name,
			score: hud.totalScore,
			coins: hud.totalCoins,
			levelCode: hud.levelCode,
			mode: hud.mode,
			skin: hud.players[0]?.skin ?? skinP1,
			outcome: hud.phase === "victory" ? "victory" : "defeat"
		});
		setHighScores(next);
		saveHighScores(next);
		setScoreSaved(true);
	};
	const boardBest = highScores[0]?.score ?? 0;
	const displayBest = Math.max(hud.bestScore, boardBest);
	const canSaveScore = !hud.cheatMode && (hud.phase === "victory" || hud.phase === "defeat") && isHighScoreCandidate(highScores, hud.totalScore);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative w-full h-full overflow-hidden bg-[#5C94FC]",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
				ref: canvasRef,
				"data-testid": "game-canvas",
				tabIndex: 0,
				className: "block w-full h-full outline-none"
			}),
			hud.phase === "title" && /* @__PURE__ */ import_jsx_runtime.jsx(TitleScreen, {
				lang,
				onLanguageChange: handleLanguageChange,
				mode,
				skinP1,
				skinP2,
				unlockedSkins: hud.unlockedSkins,
				levelIndex,
				highestUnlocked: hud.highestUnlocked,
				bestScore: displayBest,
				onModeChange: handleModeChange,
				onSkinChange: handleSkinChange,
				onLevelChange: handleLevelChange,
				onOpenHighScores: () => setShowHighScores(true),
				onStart: handleStart,
				btTransport,
				btStatus,
				btRole,
				btPeerName,
				btErrorCode,
				btPairedDevices,
				btShowDevicePicker,
				onBtHost: handleBtHost,
				onBtToggleJoin: handleBtToggleJoin,
				onBtRefreshDevices: handleBtRefreshDevices,
				onBtOpenSettings: handleBtOpenSettings,
				onBtConnectDevice: handleBtConnectDevice,
				onBtConnectWebBt: handleBtConnectWebBt,
				onBtDisconnect: handleBtDisconnect
			}),
			hud.phase !== "title" && /* @__PURE__ */ import_jsx_runtime.jsx(Hud, {
				lang,
				hud,
				showTouchControls,
				onToggleTouchControls: handleToggleTouch,
				onToggleMusic: handleToggleMusic,
				onToggleMute: handleToggleMute,
				onPause: handlePauseToggle,
				onRestart: handleRestart
			}),
			hud.phase === "playing" && showTouchControls && /* @__PURE__ */ import_jsx_runtime.jsx(MobileControls, {
				lang,
				onInput: handleTouchInput
			}),
			(hud.phase === "paused" || hud.phase === "victory" || hud.phase === "defeat") && /* @__PURE__ */ import_jsx_runtime.jsx(StatusModal, {
				lang,
				onLanguageChange: handleLanguageChange,
				hud: {
					...hud,
					bestScore: displayBest
				},
				canSaveScore,
				scoreSaved,
				onSaveScore: handleSaveScore,
				onOpenHighScores: () => setShowHighScores(true),
				onEquipSkin: (skin) => handleSkinChange(1, skin),
				onToggleMusic: () => engineRef.current?.toggleMusic(),
				onRedeemCode: (code) => engineRef.current?.redeemCode(code) ?? false,
				onResume: () => engineRef.current?.setPaused(false),
				onRestart: () => engineRef.current?.restartLevel(),
				onNextLevel: () => engineRef.current?.nextLevel(),
				onTitle: () => engineRef.current?.goToTitle(),
				isBtGuest: btRole === "guest" && btStatus === "connected"
			}),
			showHighScores && /* @__PURE__ */ import_jsx_runtime.jsx(HighScoreModal, {
				lang,
				entries: highScores,
				onClose: () => setShowHighScores(false)
			})
		]
	});
}
// src/main.tsx
if ("serviceWorker" in navigator) registerSW({ immediate: true });
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
