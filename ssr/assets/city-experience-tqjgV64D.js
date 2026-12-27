import { E as __toESM, b as require_react, t as require_jsx_runtime } from "../index.js";
import { t as Link } from "./link-B7_01Hzq.js";
import { CityDirectory } from "./city-directory-BCglhLXu.js";
import { t as Image } from "./image-Cbv_KaPo.js";
//#region lib/site-content.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var splitDisplayTitle = (value) => value.split(/\r?\n/).filter(Boolean).slice(0, 3);
//#endregion
//#region app/city-experience.tsx
var import_jsx_runtime = require_jsx_runtime();
var civicPages = [
	{
		id: "news",
		label: "City mail",
		boot: "NEWS"
	},
	{
		id: "faq",
		label: "FAQ",
		boot: "FAQ"
	},
	{
		id: "privacy",
		label: "Privacy",
		boot: "PRIVACY"
	},
	{
		id: "access",
		label: "Access",
		boot: "ACCESS"
	},
	{
		id: "soon",
		label: "Coming soon",
		boot: "SOON"
	}
];
var quickActions = [
	{
		label: "OPEN THE CITY MAP",
		href: "/city"
	},
	{
		label: "READ LATEST DISPATCHES",
		href: "/blog"
	},
	{
		label: "RELEASE LEDGER",
		href: "/releases"
	}
];
function DisplayTitle({ value }) {
	const lines = splitDisplayTitle(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [line, index < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})] }, `${line}-${index}`)) });
}
function ModalShell({ label, onClose, children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-backdrop",
		role: "presentation",
		onMouseDown: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: `city-window ${className}`,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": label,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "window-bar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CUTE CITY MUNICIPAL WINDOW · ", label] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": `Close ${label}`,
					"data-modal-close": "",
					children: "CLOSE ×"
				})]
			}), children]
		})
	});
}
function CivicCopy({ page, content, email, setEmail, consent, setConsent, formState, onSubmit }) {
	if (page === "news") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "civic-copy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "window-kicker",
				children: "BOOT OFFICE 01 · CORRESPONDENCE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisplayTitle, { value: content.newsletterTitle }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.newsletterBody }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "signup-form",
				onSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "city-email",
						children: "Electronic mail address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "signup-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "city-email",
							name: "email",
							type: "email",
							autoComplete: "email",
							required: true,
							maxLength: 254,
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: "you@somewhere.edu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !consent || formState === "saving",
							children: formState === "saving" ? "STAMPING…" : "ENTER CITY MAIL →"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "consent-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: consent,
							onChange: (e) => setConsent(e.target.checked)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I want Cute City release mail and understand I can leave at any time. No surveillance carnival." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "honeypot",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "city-company",
							children: "Company"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "city-company",
							name: "company",
							tabIndex: -1,
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `form-note ${formState}`,
						"aria-live": "polite",
						children: [
							formState === "saved" && "Address received. The fog now knows where to write.",
							formState === "error" && "The boot office jammed. Please try again in a moment.",
							formState === "idle" && "One address. A consent timestamp. Nothing clever hidden underneath."
						]
					})
				]
			})
		]
	});
	if (page === "faq") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "civic-copy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "window-kicker",
				children: "BOOT OFFICE 02 · QUESTIONS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"FREQUENTLY",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"ASKED, RARELY."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "plain-list",
				children: content.faq.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: item.question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.answer })] }, item.question))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "modal-doc-link",
				href: "/faq",
				children: "OPEN THE FULL FAQ PAGE →"
			})
		]
	});
	if (page === "privacy") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "civic-copy legal-copy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "window-kicker",
				children: "BOOT OFFICE 03 · PRIVACY"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"SMALL DATA.",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"PLAIN WORDS."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.privacyBody }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [content.privacyUse, content.contactEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				" Privacy requests: ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "inline-legal-link",
					href: `mailto:${content.contactEmail}`,
					children: content.contactEmail
				}),
				"."
			] }) : null] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: content.privacyNote }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "modal-doc-link",
				href: "/privacy",
				children: "OPEN THE PRIVACY PAGE →"
			})
		]
	});
	if (page === "access") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "civic-copy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "window-kicker",
				children: "BOOT OFFICE 04 · ACCESS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"THE CITY HAS",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"CURB CUTS."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.accessibilityBody }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [content.accessibilityContact, content.contactEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				" Report obstacles to ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "inline-legal-link",
					href: `mailto:${content.contactEmail}`,
					children: content.contactEmail
				}),
				"."
			] }) : null] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "modal-doc-link",
				href: "/accessibility",
				children: "OPEN THE ACCESSIBILITY PAGE →"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "civic-copy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "window-kicker",
				children: "BOOT OFFICE 05 · PERMITS PENDING"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
				"THE REST IS",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"UNDER MIST."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "future-list",
				children: content.comingSoon.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }), item] }, item))
			})
		]
	});
}
function SceneShortcuts({ onOpenBoots, onOpenJournal }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "scene-shortcuts",
		"aria-label": "City quick links",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onOpenBoots(),
				children: "OPEN MAIL DESK"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onOpenJournal(),
				children: "OPEN THE JOURNAL"
			}),
			quickActions.map((action) => action.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				className: "scene-shortcut",
				href: action.href,
				children: action.label
			}, action.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "scene-shortcut",
				type: "button",
				onClick: action.onOpen,
				children: action.label
			}, action.label))
		]
	});
}
function CityExperience({ content, releases }) {
	const [modal, setModal] = (0, import_react.useState)(null);
	const [bootsPage, setBootsPage] = (0, import_react.useState)("news");
	const [journalPage, setJournalPage] = (0, import_react.useState)("entry");
	const [release, setRelease] = (0, import_react.useState)(releases[0]?.platform ?? "android");
	const [email, setEmail] = (0, import_react.useState)("");
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [formState, setFormState] = (0, import_react.useState)("idle");
	const openedAt = (0, import_react.useRef)(0);
	const selectedRelease = (0, import_react.useMemo)(() => releases.find((item) => item.platform === release) ?? releases[0], [release, releases]);
	(0, import_react.useEffect)(() => {
		openedAt.current = Date.now();
		["/miss-information-boots-closeup.png", "/noter-field-journal.png"].forEach((src) => {
			const image = new window.Image();
			image.src = src;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!modal) return;
		const onKeyDown = (event) => {
			if (event.key === "Escape") setModal(null);
		};
		document.body.classList.add("modal-open");
		window.addEventListener("keydown", onKeyDown);
		requestAnimationFrame(() => {
			document.querySelector("[data-modal-close]")?.focus();
		});
		return () => {
			document.body.classList.remove("modal-open");
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [modal]);
	async function subscribe(event) {
		event.preventDefault();
		const company = new FormData(event.currentTarget).get("company")?.toString() ?? "";
		setFormState("saving");
		try {
			if (!(await fetch("/api/newsletter", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					email,
					consent,
					company,
					source: "miss-information-boots",
					t: Date.now() - openedAt.current
				})
			})).ok) throw new Error();
			setFormState("saved");
			setEmail("");
			setConsent(false);
		} catch {
			setFormState("error");
		}
	}
	const openBoots = (page = "news") => {
		setBootsPage(page);
		setModal("boots");
	};
	const openJournal = (page = "entry") => {
		setJournalPage(page);
		setModal("journal");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "city-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#first-address",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "city-masthead",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "masthead-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "wordmark",
						href: "#first-address",
						"aria-label": "Cute City home",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CUTE" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CITY" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: ".CC" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CityDirectory, { current: "/" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "masthead-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CHARTER 0001" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "POPULATION: UNCONFIRMED" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VISIBILITY: POOR" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "city-intro",
				id: "first-address",
				"aria-labelledby": "city-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "intro-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.introKicker }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "city-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisplayTitle, { value: content.introTitle })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "instructions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "instruction-mark",
								children: "?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.introBody })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "city-status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-light" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: content.statusTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: content.statusNote })] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "scene-viewport",
				"aria-label": "The first revealed block of Cute City",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "scene-canvas",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
							className: "city-art",
							src: "/cute-city-hero.png",
							alt: "A misty city street with Miss Information Boots, a lost journal keeper, and a seated resident holding a sign.",
							width: 1672,
							height: 941,
							priority: true,
							sizes: "(max-width:980px) 980px,100vw",
							unoptimized: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mist mist-left" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mist mist-right" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "person-caption boots-caption",
							children: [
								"MISS INFORMATION BOOTS",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MUNICIPAL, PROBABLY" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "object-hotspot boots-hotspot",
							type: "button",
							onClick: () => {
								openBoots("news");
							},
							"aria-label": "Inspect Miss Information Boots' boots",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INSPECT BOOTS" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "person-caption journal-caption",
							children: [
								"LOST PERSON",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HAS NOTES" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "object-hotspot journal-hotspot",
							type: "button",
							onClick: () => {
								openJournal("entry");
							},
							"aria-label": "Read the lost person's electronic field journal",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "READ JOURNAL" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `wallet-placeholder ${content.walletAssetKey ? "wallet-live" : ""}`,
							role: "img",
							"aria-label": content.walletAssetKey ? "Cryptocurrency wallet QR code" : "Reserved space for a cryptocurrency wallet QR code",
							children: [content.walletAssetKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
								src: "/api/assets/wallet-qr",
								alt: "Cute City wallet QR code",
								width: 320,
								height: 320,
								unoptimized: true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fake-qr" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"WALLET",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"ASSET",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"RESERVED"
							] })] }), content.walletAddressLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: content.walletAddressLabel }) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "scene-coordinate coord-a",
							children: "49°?′??″ N"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "scene-coordinate coord-b",
							children: "STREET NAME WITHHELD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "scroll-hint",
							children: "← DRAG / SCROLL THE STREET →"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneShortcuts, {
							onOpenBoots: () => openBoots("news"),
							onOpenJournal: () => openJournal("entry")
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "city-footer city-footer--with-links",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.footerPrimary }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.footerSecondary }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "scene-footer-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/city",
								children: "CITY MAP"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/faq",
								children: "FAQ"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/releases",
								children: "RELEASES"
							})
						]
					})
				]
			}),
			modal === "boots" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalShell, {
				label: "MISS INFORMATION BOOTS",
				onClose: () => setModal(null),
				className: "boots-window",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "boots-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "boots-art-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
								src: "/miss-information-boots-closeup.png",
								alt: "An extreme inked close-up of elaborate civic cowboy boots.",
								width: 1448,
								height: 1086,
								sizes: "(max-width:900px) 100vw,50vw",
								priority: true,
								unoptimized: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "boot-menu",
								children: civicPages.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: bootsPage === item.id ? "active" : "",
									onClick: () => setBootsPage(item.id),
									style: { "--boot-index": index },
									children: item.boot
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "boot-instruction",
								children: "THE LETTERING IS LOAD-BEARING. PICK ONE."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "civic-panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "civic-tabs",
							"aria-label": "Boot office pages",
							children: civicPages.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: bootsPage === item.id ? "active" : "",
								onClick: () => setBootsPage(item.id),
								children: item.label
							}, item.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CivicCopy, {
							page: bootsPage,
							content,
							email,
							setEmail,
							consent,
							setConsent,
							formState,
							onSubmit: subscribe
						})]
					})]
				})
			}),
			modal === "journal" && selectedRelease && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalShell, {
				label: "RECOVERED FIELD JOURNAL",
				onClose: () => setModal(null),
				className: "journal-window",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "journal-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "journal-art",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
							src: "/noter-field-journal.png",
							alt: "",
							width: 1448,
							height: 1086,
							sizes: "(max-width:900px) 100vw,42vw",
							priority: true,
							unoptimized: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "device-stamp",
							children: ["NOTER", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PERCYPHON FIELD UNIT" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "journal-paper",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "journal-tabs",
								"aria-label": "Journal tabs",
								children: [
									"entry",
									"downloads",
									"source"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setJournalPage(item),
									className: journalPage === item ? "active" : "",
									children: item.toUpperCase()
								}, item))
							}),
							journalPage === "entry" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journal-entry",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "entry-date",
										children: "ENTRY 0001 · DATE UNRELIABLE"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisplayTitle, { value: content.journalTitle }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.journalBody }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.journalProductNote }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "ink-link",
										type: "button",
										onClick: () => setJournalPage("downloads"),
										children: "TURN PAGE →"
									})
								]
							}),
							journalPage === "downloads" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journal-entry",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "entry-date",
										children: "DISTRIBUTION LEDGER · LIVE RECORD"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
										"TAKE THE",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"NOTEBOOK."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "release-picker",
										htmlFor: "release-platform",
										children: "Choose a build"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										id: "release-platform",
										value: release,
										onChange: (e) => setRelease(e.target.value),
										children: releases.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.platform,
											children: item.label
										}, item.platform))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "release-ticket",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PLATFORM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: selectedRelease.label })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "STATUS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [selectedRelease.state, selectedRelease.version ? ` · ${selectedRelease.version}` : ""] })] }),
											selectedRelease.published && selectedRelease.downloadUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												className: "release-download",
												href: selectedRelease.downloadUrl,
												target: "_blank",
												rel: "noreferrer",
												children: "DOWNLOAD VERIFIED RELEASE →"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: true,
												children: "DOWNLOAD OPENS AT RELEASE"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "release-proofs",
										children: [selectedRelease.checksumUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: selectedRelease.checksumUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "CHECKSUMS ↗"
										}) : null, selectedRelease.signatureUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: selectedRelease.signatureUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "SIGNATURE ↗"
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "margin-note",
										children: "Signed artifacts and checksums appear here—not mystery binaries."
									})
								]
							}),
							journalPage === "source" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journal-entry",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "entry-date",
										children: "SOURCE ROUTES · CIVIC RECORD"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
										"FOSS OR",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"IT DIDN'T HAPPEN."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.sourceIntro }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "source-list",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRIMARY" }), content.sourceRepositoryUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: content.sourceRepositoryUrl,
												target: "_blank",
												rel: "noreferrer",
												children: "public repository ↗"
											}) : "repository route pending"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MIRROR" }), content.sourceMirrorUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: content.sourceMirrorUrl,
												target: "_blank",
												rel: "noreferrer",
												children: "independent mirror ↗"
											}) : "independent host pending"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ISSUES" }), content.issueTrackerUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: content.issueTrackerUrl,
												target: "_blank",
												rel: "noreferrer",
												children: "issue tracker ↗"
											}) : "public desk pending"] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "ink-link",
										type: "button",
										onClick: () => {
											openBoots("news");
										},
										children: "ASK THE BOOTS TO WRITE YOU →"
									})
								]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { CityExperience };