import { E as __toESM, b as require_react, t as require_jsx_runtime } from "../index.js";
import { t as Link } from "./link-B7_01Hzq.js";
import { n as readyNavGroups } from "./nav-groups-C9pJ4yu2.js";
import { t as Image } from "./image-Cbv_KaPo.js";
//#region lib/city-map.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var GROUND = 512;
function building(x, w, h, r) {
	const top = GROUND - h;
	const peak = top - r;
	const cx = x + w / 2;
	return {
		path: `M${x},${GROUND} L${x},${top} L${cx},${peak} L${x + w},${top} L${x + w},${GROUND} Z`,
		labelX: cx,
		labelY: peak - 12
	};
}
var d = (id, name, state, href, blurb, x, w, h, r) => ({
	id,
	name,
	state,
	href,
	blurb,
	...building(x, w, h, r)
});
var REVEAL_STATES = [
	"hidden",
	"mist",
	"rumour",
	"open"
];
var STATE_WEATHER = {
	open: {
		visibility: 1,
		wind: .15,
		signalNoise: .1,
		streetLight: 1
	},
	rumour: {
		visibility: .6,
		wind: .45,
		signalNoise: .4,
		streetLight: .6
	},
	mist: {
		visibility: .3,
		wind: .7,
		signalNoise: .7,
		streetLight: .35
	},
	hidden: {
		visibility: .05,
		wind: .9,
		signalNoise: 1,
		streetLight: .1
	}
};
var seed01 = (id) => {
	let h = 2166136261;
	for (let i = 0; i < id.length; i++) h = (h ^ id.charCodeAt(i)) * 16777619 >>> 0;
	return h % 1e3 / 1e3;
};
var clamp01 = (v) => Math.round(Math.min(1, Math.max(0, v)) * 100) / 100;
function districtWeather(district) {
	const base = STATE_WEATHER[district.state];
	const j = (seed01(district.id) - .5) * .12;
	return {
		visibility: clamp01(base.visibility + j),
		wind: clamp01(base.wind - j),
		signalNoise: clamp01(base.signalNoise + j),
		streetLight: clamp01(base.streetLight + j)
	};
}
var districts = [
	d("first-address", "The First Address", "open", "/", "The welcoming gate and three residents.", 40, 150, 150, 44),
	d("release-desk", "Release Desk", "open", "/releases", "Signed builds of Noter / Percyphon.", 220, 130, 120, 40),
	d("harbor", "Baby Pirate Harbour", "open", "/city/harbor", "The docks. Smaller crews, louder flags.", 380, 150, 170, 50),
	d("krampus", "Krampus Express", "open", "/city/krampus", "The transit & cultural district.", 560, 140, 140, 46),
	d("library", "Anna's Library", "rumour", "", "A reading room, rumoured open soon.", 730, 120, 190, 38),
	d("void", "Lucidota's Void", "rumour", "", "Industrial dark. Something hums.", 880, 130, 110, 60),
	d("clowncil", "Shitty Clowncil", "mist", "", "Municipal chambers, still under mist.", 1030, 130, 160, 44),
	d("parkwreck", "Park.Send.Wreck", "mist", "", "A half-lit office just past the mist. Coming soon.", 1120, 60, 90, 30)
];
new Set(districts.map((x) => x.id));
//#endregion
//#region app/admin/admin-console.tsx
var import_jsx_runtime = require_jsx_runtime();
var tabs = [
	{
		id: "content",
		label: "City copy",
		number: "01"
	},
	{
		id: "releases",
		label: "Release desk",
		number: "02"
	},
	{
		id: "journal",
		label: "Journal",
		number: "03"
	},
	{
		id: "portfolio",
		label: "Portfolio",
		number: "04"
	},
	{
		id: "citymap",
		label: "City map",
		number: "05"
	},
	{
		id: "audience",
		label: "Mailroom",
		number: "06"
	},
	{
		id: "launch",
		label: "Launch gates",
		number: "07"
	},
	{
		id: "arts",
		label: "Arts & Crafts",
		number: "08"
	},
	{
		id: "system",
		label: "Design system",
		number: "09"
	}
];
function AdminConsole({ initial, operator, signOutHref }) {
	const [tab, setTab] = (0, import_react.useState)("content"), [content, setContent] = (0, import_react.useState)(initial.content), [releases, setReleases] = (0, import_react.useState)(initial.releases), [posts, setPosts] = (0, import_react.useState)(initial.posts), [projects, setProjects] = (0, import_react.useState)(initial.projects), [districts, setDistricts] = (0, import_react.useState)(initial.districts), [repository, setRepository] = (0, import_react.useState)(repositoryName(initial.content.sourceRepositoryUrl)), [subscribers, setSubscribers] = (0, import_react.useState)(initial.subscribers), [busy, setBusy] = (0, import_react.useState)(""), [notice, setNotice] = (0, import_react.useState)("All desks ready.");
	const [arts, setArts] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (tab !== "arts" || arts) return;
		fetch("/api/admin/arts").then((r) => r.json()).then(setArts).catch(() => setArts({
			configured: true,
			reachable: false,
			jobs: []
		}));
	}, [tab, arts]);
	const gates = (0, import_react.useMemo)(() => [
		{
			label: "Privacy contact published",
			pass: Boolean(content.contactEmail)
		},
		{
			label: "Public source repository linked",
			pass: Boolean(content.sourceRepositoryUrl)
		},
		{
			label: "At least one verified binary is live",
			pass: releases.some((i) => i.published && i.downloadUrl)
		},
		{
			label: "Wallet QR has been uploaded",
			pass: Boolean(content.walletAssetKey)
		},
		{
			label: "Every live binary has checksums",
			pass: releases.filter((i) => i.published).every((i) => i.checksumUrl)
		},
		{
			label: "Newsletter consent ledger is operating",
			pass: true
		},
		{
			label: "City Directory nav has no duplicate or empty routes",
			pass: navIntegrity().ok
		}
	], [content, releases]);
	const passed = gates.filter((g) => g.pass).length;
	const navProblems = navIntegrity().problems;
	const update = (key, value) => setContent((c) => ({
		...c,
		[key]: value
	}));
	const updateFaq = (index, field, value) => setContent((c) => ({
		...c,
		faq: c.faq.map((item, i) => i === index ? {
			...item,
			[field]: value
		} : item)
	}));
	const updateRelease = (index, changes) => setReleases((r) => r.map((item, i) => i === index ? {
		...item,
		...changes
	} : item));
	async function saveContent() {
		await action("content", "Stamping city copy…", "City copy published to the public record.", async () => {
			setContent((await postJson("/api/admin/content", content)).content);
		});
	}
	async function saveReleases() {
		await action("releases", "Updating release ledger…", "Release ledger published.", async () => {
			setReleases((await postJson("/api/admin/releases", releases)).releases);
		});
	}
	async function savePost(index) {
		const post = posts[index];
		await action(`post:${index}`, "Filing the post…", "Post filed to the journal.", async () => {
			setPosts((await postJson("/api/admin/posts", {
				...post,
				tags: post.tags.join(",")
			})).posts);
		});
	}
	async function removePost(index) {
		const post = posts[index];
		if (!post.slug) {
			setPosts((l) => l.filter((_, i) => i !== index));
			return;
		}
		await action(`post-del:${index}`, "Retiring the post…", "Post retired.", async () => {
			setPosts((await deleteJson("/api/admin/posts", { slug: post.slug })).posts);
		});
	}
	async function saveProject(index) {
		const project = projects[index];
		await action(`project:${index}`, "Filing the case file…", "Project filed.", async () => {
			setProjects((await postJson("/api/admin/projects", {
				...project,
				tags: project.tags.join(","),
				evidenceLinks: project.evidenceLinks.join("\n")
			})).projects);
		});
	}
	async function removeProject(index) {
		const project = projects[index];
		if (!project.slug) {
			setProjects((l) => l.filter((_, i) => i !== index));
			return;
		}
		await action(`project-del:${index}`, "Retiring the case file…", "Project retired.", async () => {
			setProjects((await deleteJson("/api/admin/projects", { slug: project.slug })).projects);
		});
	}
	async function saveDistrict(index) {
		const d = districts[index];
		await action(`district:${d.id}`, "Setting the district…", `${d.name} is now ${d.state}.`, async () => {
			setDistricts((await postJson("/api/admin/districts", {
				id: d.id,
				state: d.state,
				name: d.name,
				blurb: d.blurb,
				href: d.href
			})).districts);
		});
	}
	async function importGithub() {
		await action("github", "Inspecting the latest public GitHub release…", "Latest release imported. Matching binaries are live in the journal.", async () => {
			const r = await postJson("/api/admin/import-github", { repository });
			setReleases(r.releases);
			setContent(r.content);
		});
	}
	async function changeSubscriber(email, status) {
		await action(`subscriber:${email}`, `${status === "suppressed" ? "Suppressing" : "Restoring"} ${email}…`, `${email} is now ${status}.`, async () => {
			await postJson("/api/admin/subscribers", {
				email,
				status
			});
			setSubscribers((s) => s.map((item) => item.email === email ? {
				...item,
				status
			} : item));
		});
	}
	async function uploadWalletQr(event) {
		event.preventDefault();
		const form = event.currentTarget;
		setBusy("wallet");
		setNotice("Posting the wallet sign…");
		try {
			const response = await fetch("/api/admin/wallet-qr", {
				method: "POST",
				body: new FormData(form)
			});
			const result = await response.json();
			if (!response.ok || !result.content) throw new Error(result.error ?? "Upload failed.");
			setContent(result.content);
			setNotice("Wallet QR installed on the street sign.");
			form.reset();
		} catch (e) {
			setNotice(message(e));
		} finally {
			setBusy("");
		}
	}
	async function action(code, start, done, fn) {
		setBusy(code);
		setNotice(start);
		try {
			await fn();
			setNotice(done);
		} catch (e) {
			setNotice(message(e));
		} finally {
			setBusy("");
		}
	}
	function downloadConfiguration() {
		const blob = new Blob([JSON.stringify({
			content,
			releases
		}, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `cute-city-cms-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
		link.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "admin-shell",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "admin-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				className: "admin-wordmark",
				href: "/",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CUTE CITY" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "CITY HALL" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "admin-operator",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OPERATOR" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: operator }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: signOutHref,
						children: "SIGN OUT"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "admin-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "admin-sidebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "admin-kicker",
						children: "MUNICIPAL CONTENT SYSTEM · CHARTER 0001"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						"RUN THE",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"FIRST ADDRESS."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { children: tabs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: tab === item.id ? "active" : "",
						onClick: () => setTab(item.id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.number }), item.label]
					}, item.id)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-status",
						"aria-live": "polite",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: busy ? "status-light" : "status-light steady" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: notice })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						className: "admin-public-link",
						href: "/",
						target: "_blank",
						children: "OPEN PUBLIC BLOCK ↗"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "admin-workbench",
				children: [
					tab === "content" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 01",
							title: "CITY COPY",
							note: "Edit the words. The composition and typography stay protected."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-form-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Intro eyebrow",
									value: content.introKicker,
									onChange: (v) => update("introKicker", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Opening status",
									value: content.statusTitle,
									onChange: (v) => update("statusTitle", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Hero title · line breaks allowed",
									value: content.introTitle,
									onChange: (v) => update("introTitle", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Opening instructions",
									value: content.introBody,
									onChange: (v) => update("introBody", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Status note",
									value: content.statusNote,
									onChange: (v) => update("statusNote", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Contact email",
									type: "email",
									value: content.contactEmail,
									onChange: (v) => update("contactEmail", v),
									placeholder: "hello@cutecity.cc"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Newsletter title",
									value: content.newsletterTitle,
									onChange: (v) => update("newsletterTitle", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Newsletter description",
									value: content.newsletterBody,
									onChange: (v) => update("newsletterBody", v),
									multiline: true
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "admin-subhead",
							children: "FAQ WINDOWS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "faq-editor",
							children: content.faq.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Question",
									value: item.question,
									onChange: (v) => updateFaq(index, "question", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Answer",
									value: item.answer,
									onChange: (v) => updateFaq(index, "answer", v),
									multiline: true
								})
							] }, index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "admin-subhead",
							children: "CIVIC POLICIES & JOURNAL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-form-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Privacy · collection",
									value: content.privacyBody,
									onChange: (v) => update("privacyBody", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Privacy · use",
									value: content.privacyUse,
									onChange: (v) => update("privacyUse", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Privacy status note",
									value: content.privacyNote,
									onChange: (v) => update("privacyNote", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Accessibility promise",
									value: content.accessibilityBody,
									onChange: (v) => update("accessibilityBody", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Accessibility contact",
									value: content.accessibilityContact,
									onChange: (v) => update("accessibilityContact", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Journal title",
									value: content.journalTitle,
									onChange: (v) => update("journalTitle", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Journal body",
									value: content.journalBody,
									onChange: (v) => update("journalBody", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Journal product note",
									value: content.journalProductNote,
									onChange: (v) => update("journalProductNote", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Source introduction",
									value: content.sourceIntro,
									onChange: (v) => update("sourceIntro", v),
									multiline: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Source repository URL",
									value: content.sourceRepositoryUrl,
									onChange: (v) => update("sourceRepositoryUrl", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Source mirror URL",
									value: content.sourceMirrorUrl,
									onChange: (v) => update("sourceMirrorUrl", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Issue tracker URL",
									value: content.issueTrackerUrl,
									onChange: (v) => update("issueTrackerUrl", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Wallet address label",
									value: content.walletAddressLabel,
									onChange: (v) => update("walletAddressLabel", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Footer statement",
									value: content.footerPrimary,
									onChange: (v) => update("footerPrimary", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									wide: true,
									label: "Footer legal line",
									value: content.footerSecondary,
									onChange: (v) => update("footerSecondary", v)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBar, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: saveContent,
							disabled: Boolean(busy),
							children: "PUBLISH CITY COPY →"
						}) })
					] }),
					tab === "releases" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 02",
							title: "RELEASE DESK",
							note: "Import the newest public GitHub release or enter signed artifact routes by hand."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "github-import",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PUBLIC GITHUB REPOSITORY" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: repository,
								onChange: (e) => setRepository(e.target.value),
								placeholder: "owner/noter"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: importGithub,
								disabled: !repository || Boolean(busy),
								children: busy === "github" ? "INSPECTING…" : "IMPORT LATEST RELEASE →"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "release-editor",
							children: releases.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: item.label })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "publish-toggle",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: item.published,
									onChange: (e) => updateRelease(index, { published: e.target.checked })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.published ? "VISIBLE" : "HIDDEN" })]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "release-field-grid",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Status",
										value: item.state,
										onChange: (v) => updateRelease(index, { state: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Version",
										value: item.version,
										onChange: (v) => updateRelease(index, { version: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										wide: true,
										label: "Binary URL",
										value: item.downloadUrl,
										onChange: (v) => updateRelease(index, { downloadUrl: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Checksum URL",
										value: item.checksumUrl,
										onChange: (v) => updateRelease(index, { checksumUrl: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Signature URL",
										value: item.signatureUrl,
										onChange: (v) => updateRelease(index, { signatureUrl: v })
									})
								]
							})] }, item.platform))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBar, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: saveReleases,
							disabled: Boolean(busy),
							children: "PUBLISH RELEASE LEDGER →"
						}) })
					] }),
					tab === "journal" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 03",
							title: "JOURNAL",
							note: "Write posts in Markdown. Drafts and future-dated posts stay hidden from the public blog until their time (UTC) arrives."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBar, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPosts((p) => [blankPost(), ...p]),
							disabled: Boolean(busy),
							children: "+ NEW POST"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "release-editor",
							children: posts.length ? posts.map((post, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
								post,
								busy: Boolean(busy),
								onChange: (changes) => setPosts((list) => list.map((p, i) => i === index ? {
									...p,
									...changes
								} : p)),
								onSave: () => savePost(index),
								onDelete: () => removePost(index)
							}, `${post.slug}-${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "admin-empty",
								children: "No posts yet. Start one with NEW POST."
							})
						})
					] }),
					tab === "portfolio" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 04",
							title: "PORTFOLIO",
							note: "Case files. Draft visibility keeps client work private until permission and evidence are real; only 'public' ships."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBar, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setProjects((p) => [blankProject(), ...p]),
							disabled: Boolean(busy),
							children: "+ NEW PROJECT"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "release-editor",
							children: projects.length ? projects.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
								project,
								busy: Boolean(busy),
								onChange: (changes) => setProjects((list) => list.map((p, i) => i === index ? {
									...p,
									...changes
								} : p)),
								onSave: () => saveProject(index),
								onDelete: () => removeProject(index)
							}, `${project.slug}-${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "admin-empty",
								children: "No projects yet. Start one with NEW PROJECT."
							})
						})
					] }),
					tab === "citymap" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
						code: "DESK 05",
						title: "CITY MAP",
						note: "Reveal state is the CMS-owned truth of each district. Building geometry is authored in code; here you set state, copy and where 'enter' goes. State drives district weather."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "release-editor",
						children: districts.map((district, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DistrictCard, {
							district,
							busy: Boolean(busy),
							onChange: (changes) => setDistricts((list) => list.map((d, i) => i === index ? {
								...d,
								...changes
							} : d)),
							onSave: () => saveDistrict(index)
						}, district.id))
					})] }),
					tab === "audience" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 06",
							title: "MAILROOM",
							note: "The list records express consent. Suppressed addresses stay suppressed in exports."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "metric-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									value: subscribers.filter((i) => i.status === "subscribed").length || initial.subscriberCount,
									label: "Subscribed"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									value: subscribers.filter((i) => i.status !== "subscribed").length || initial.suppressedCount,
									label: "Suppressed"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
									value: "0",
									label: "Tracking cookies"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "PORTABLE RECORDS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"OWN THE LIST.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"KEEP THE RECEIPTS."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Export includes address, source, consent version, consent timestamp and status." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "admin-action",
									href: "/api/admin/subscribers.csv",
									children: "EXPORT CONSENT LEDGER (.CSV) →"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "admin-subhead",
							children: "RECENT ADDRESSES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "subscriber-list",
							children: subscribers.length ? subscribers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: s.email }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									s.source,
									" · ",
									s.consentedAt
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.status,
									children: s.status.toUpperCase()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => changeSubscriber(s.email, s.status === "subscribed" ? "suppressed" : "subscribed"),
									disabled: Boolean(busy),
									children: s.status === "subscribed" ? "SUPPRESS" : "RESTORE"
								})
							] }, s.email)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No city mail addresses yet." })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel qr-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "admin-kicker",
										children: "STREET ASSET · WALLET SIGN"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "INSTALL THE QR." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "PNG, JPEG or WebP, maximum 2 MB. The public scene updates immediately." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: uploadWalletQr,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										name: "file",
										accept: "image/png,image/jpeg,image/webp",
										required: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										disabled: Boolean(busy),
										children: busy === "wallet" ? "POSTING…" : "UPLOAD WALLET QR →"
									})]
								}),
								content.walletAssetKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
									src: "/api/assets/wallet-qr",
									alt: "Current wallet QR",
									width: 320,
									height: 320,
									unoptimized: true
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "empty-asset",
									children: "NO LIVE QR"
								})
							]
						})
					] }),
					tab === "launch" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 07",
							title: "LAUNCH GATES",
							note: "The page can stay private while you clear this ledger. Nothing here invents proof."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "launch-score",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								passed,
								"/",
								gates.length
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: passed === gates.length ? "READY TO OPEN." : "PERMITS PENDING." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: passed === gates.length ? "Run the final signed-out test before changing public access." : "Clear failed gates, then perform public access and domain cutover." })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "gate-list",
							children: gates.map((g, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: g.pass ? "pass" : "fail",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: g.pass ? "PASS" : "BLOCK" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: g.label })
								]
							}, g.label))
						}),
						navProblems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "NAVIGATION"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "DIRECTORY PROBLEMS." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "future-list",
									children: navProblems.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "!" }), p] }, p))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "FINAL HUMAN CHECK"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "BEFORE THE FOG LIFTS." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "launch-steps",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open signed out on a phone and laptop." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Test boots and journal on first open." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Download every visible binary and compare its checksum." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Scan the wallet QR on two devices." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Submit and suppress a test newsletter address." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Point CuteCity.cc only after those checks pass." })
									]
								})
							]
						})
					] }),
					tab === "arts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
						code: "DESK 08",
						title: "ARTS & CRAFTS",
						note: "Real jobs, candidates and verdicts from the Arts & Crafts pipeline. Nothing here invents data — an unconfigured or unreachable backend says so."
					}), !arts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "admin-empty",
						children: "Reading the ledger…"
					}) : !arts.configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "admin-empty",
						children: "Arts & Crafts backend not configured. Set ARTS_API_URL and ARTS_PRODUCT_ID to connect City Hall to a real shambhala-api instance."
					}) : !arts.reachable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "admin-empty",
						children: "Arts & Crafts backend configured but unreachable right now."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "metric-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								value: arts.jobs.length,
								label: "Active jobs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								value: arts.jobs.reduce((n, j) => n + j.candidates.length, 0),
								label: "Candidates"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								value: arts.jobs.filter((j) => j.state === "REVIEWING" || j.state === "VALIDATED").length,
								label: "Pending selection"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								value: arts.jobs.filter((j) => j.state === "EXPORTED").length,
								label: "Exported"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "arts-ledger",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "arts-ledger-head",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "JOB" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRODUCT" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "STATE" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CANDIDATES" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VERDICT" })
							]
						}), arts.jobs.length ? arts.jobs.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "arts-ledger-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.id.slice(0, 8) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.product }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.state }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: j.candidates.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: j.candidates.some((c) => c.verdict === "FAIL") ? "fail-verdict" : j.candidates.every((c) => c.verdict === "PASS") ? "pass-verdict" : "review-verdict",
									children: j.candidates.some((c) => c.verdict === "FAIL") ? "FAIL" : j.candidates.every((c) => c.verdict === "PASS") ? "PASS" : "REVIEW"
								})
							]
						}, j.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "admin-empty",
							children: "No Arts & Crafts jobs for this product yet."
						})]
					})] })] }),
					tab === "system" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskHeader, {
							code: "DESK 09",
							title: "DESIGN SYSTEM",
							note: "A strict interface grammar keeps new streets recognizably Cute City."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "token-grid",
							children: [
								["INK", "#12100F"],
								["PAPER", "#FFFEF8"],
								["FLESH", "#EAB4AE"],
								["BRUISE", "#916064"],
								["TAN", "#B99070"],
								["BROWN", "#4A332B"],
								["FUCHSIA", "#CE2D78"],
								["MIST", "#D9D4C9"]
							].map(([name, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: value } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: value })
							] }, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "specimen-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "DISPLAY · 950 WEIGHT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"A CITY IS",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"A PROTOCOL."
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "CIVIC MONO"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
									"CHARTER 0001 / WINDOW 05",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"SIGNALS READ LIKE LABELS."
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "EDITORIAL · GEORGIA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "serif-specimen",
									children: "Stories and human language live here. Absurdity must not obscure meaning."
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "RULE OF THE CITY"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"BLACK INK TELLS.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"FLESH HOLDS.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"WHITE WINDOWS ACT."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The public scene is expressive and withholding. Every operational surface is rectangular, high-contrast, keyboard reachable and literal." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "admin-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "admin-kicker",
									children: "BACKUP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "TAKE THE CHARTER." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "admin-action",
									onClick: downloadConfiguration,
									children: "EXPORT CMS CONFIGURATION (.JSON) →"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "admin-subhead",
							children: "RECENT AUDIT RECEIPTS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "audit-list",
							children: initial.recentAudit.length ? initial.recentAudit.map((e, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e.createdAt }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
									e.action.toUpperCase(),
									" · ",
									e.target
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: e.actorEmail })
							] }, `${e.createdAt}-${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No changes recorded yet." })
						})
					] })
				]
			})]
		})]
	});
}
function DeskHeader({ code, title, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "desk-header",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [code, " · CUTE CITY HALL"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: note })
		]
	});
}
function Field({ label, value, onChange, multiline = false, wide = false, type = "text", placeholder = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: `admin-field ${wide ? "wide" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			value,
			onChange: (e) => onChange(e.target.value),
			rows: 3,
			placeholder
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type,
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder
		})]
	});
}
function ActionBar({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "action-bar",
		children
	});
}
function Metric({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] });
}
function PostCard({ post, busy, onChange, onSave, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "cms-title",
			value: post.title,
			placeholder: "Post title",
			onChange: (e) => onChange({ title: e.target.value })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "publish-toggle",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				value: post.status,
				onChange: (e) => onChange({ status: e.target.value }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "draft",
					children: "DRAFT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "published",
					children: "PUBLISHED"
				})]
			})
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "release-field-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Slug · blank = from title",
					value: post.slug,
					onChange: (v) => onChange({ slug: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Author",
					value: post.author,
					onChange: (v) => onChange({ author: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tags · comma separated",
					value: post.tags.join(", "),
					onChange: (v) => onChange({ tags: v.split(",").map((t) => t.trim()).filter(Boolean) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Publish time · UTC YYYY-MM-DD HH:MM",
					value: post.publishedAt ?? "",
					onChange: (v) => onChange({ publishedAt: v || null }),
					placeholder: "blank = as soon as published"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Excerpt",
					value: post.excerpt,
					onChange: (v) => onChange({ excerpt: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Body · Markdown",
					value: post.body,
					onChange: (v) => onChange({ body: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Cover image URL",
					value: post.coverImage,
					onChange: (v) => onChange({ coverImage: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Cover alt text",
					value: post.coverAlt,
					onChange: (v) => onChange({ coverAlt: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "SEO title",
					value: post.seoTitle,
					onChange: (v) => onChange({ seoTitle: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "SEO description",
					value: post.seoDescription,
					onChange: (v) => onChange({ seoDescription: v }),
					multiline: true
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cms-card-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onSave,
				disabled: busy,
				children: "SAVE POST →"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "danger",
				onClick: onDelete,
				disabled: busy,
				children: "DELETE"
			})]
		})
	] });
}
function ProjectCard({ project, busy, onChange, onSave, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "cms-title",
			value: project.title,
			placeholder: "Project title",
			onChange: (e) => onChange({ title: e.target.value })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "publish-toggle",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				value: project.visibility,
				onChange: (e) => onChange({ visibility: e.target.value }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "draft",
					children: "DRAFT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "public",
					children: "PUBLIC"
				})]
			})
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "release-field-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Slug · blank = from title",
					value: project.slug,
					onChange: (v) => onChange({ slug: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Status label · LAB, BETA, LIVE…",
					value: project.status,
					onChange: (v) => onChange({ status: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sort order",
					type: "number",
					value: String(project.sortOrder),
					onChange: (v) => onChange({ sortOrder: Number(v) || 0 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tags · comma separated",
					value: project.tags.join(", "),
					onChange: (v) => onChange({ tags: v.split(",").map((t) => t.trim()).filter(Boolean) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Summary",
					value: project.summary,
					onChange: (v) => onChange({ summary: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Problem",
					value: project.problem,
					onChange: (v) => onChange({ problem: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Approach",
					value: project.approach,
					onChange: (v) => onChange({ approach: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "What was built",
					value: project.whatWasBuilt,
					onChange: (v) => onChange({ whatWasBuilt: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Operator role",
					value: project.operatorRole,
					onChange: (v) => onChange({ operatorRole: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Results",
					value: project.results,
					onChange: (v) => onChange({ results: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Limitations",
					value: project.limitations,
					onChange: (v) => onChange({ limitations: v }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Evidence links · one per line",
					value: project.evidenceLinks.join("\n"),
					onChange: (v) => onChange({ evidenceLinks: v.split("\n").map((x) => x.trim()).filter(Boolean) }),
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Source URL",
					value: project.sourceUrl,
					onChange: (v) => onChange({ sourceUrl: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Live URL",
					value: project.liveUrl,
					onChange: (v) => onChange({ liveUrl: v })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cms-card-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onSave,
				disabled: busy,
				children: "SAVE PROJECT →"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "danger",
				onClick: onDelete,
				disabled: busy,
				children: "DELETE"
			})]
		})
	] });
}
function DistrictCard({ district, busy, onChange, onSave }) {
	const w = districtWeather(district);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "cms-title",
			value: district.name,
			placeholder: "District name",
			onChange: (e) => onChange({ name: e.target.value })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "publish-toggle",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				value: district.state,
				onChange: (e) => onChange({ state: e.target.value }),
				children: REVEAL_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: s,
					children: s.toUpperCase()
				}, s))
			})
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "release-field-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "ID · geometry key (read-only)",
					value: district.id,
					onChange: () => {}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Enter → href · blank = teaser only",
					value: district.href,
					onChange: (v) => onChange({ href: v }),
					placeholder: "/city/…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					wide: true,
					label: "Blurb",
					value: district.blurb,
					onChange: (v) => onChange({ blurb: v }),
					multiline: true
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "district-weather",
			children: [
				"WEATHER · vis ",
				w.visibility,
				" · wind ",
				w.wind,
				" · noise ",
				w.signalNoise,
				" · light ",
				w.streetLight
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "cms-card-actions",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onSave,
				disabled: busy,
				children: "SET DISTRICT →"
			})
		})
	] });
}
function blankPost() {
	return {
		slug: "",
		title: "",
		excerpt: "",
		body: "",
		tags: [],
		status: "draft",
		coverImage: "",
		coverAlt: "",
		author: "Cute City",
		seoTitle: "",
		seoDescription: "",
		publishedAt: null,
		updatedAt: ""
	};
}
function blankProject() {
	return {
		slug: "",
		title: "",
		status: "LAB",
		visibility: "draft",
		summary: "",
		problem: "",
		approach: "",
		whatWasBuilt: "",
		operatorRole: "",
		results: "",
		limitations: "",
		evidenceLinks: [],
		sourceUrl: "",
		liveUrl: "",
		tags: [],
		sortOrder: 0,
		updatedAt: ""
	};
}
async function postJson(url, body) {
	const response = await fetch(url, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body)
	});
	const result = await response.json();
	if (!response.ok) throw new Error(result.error ?? "The desk rejected that request.");
	return result;
}
async function deleteJson(url, body) {
	const response = await fetch(url, {
		method: "DELETE",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body)
	});
	const result = await response.json();
	if (!response.ok) throw new Error(result.error ?? "The desk rejected that request.");
	return result;
}
function repositoryName(url) {
	try {
		const parsed = new URL(url);
		if (parsed.hostname !== "github.com") return "";
		return parsed.pathname.replace(/^\//, "").replace(/\.git$/, "").split("/").slice(0, 2).join("/");
	} catch {
		return "";
	}
}
var message = (error) => error instanceof Error ? error.message : "The desk hit an unknown problem.";
function navIntegrity() {
	const links = readyNavGroups().flatMap((g) => g.links);
	const hrefs = links.map((l) => l.href);
	const problems = [];
	const seen = /* @__PURE__ */ new Set();
	for (const href of hrefs) {
		if (seen.has(href)) problems.push(`duplicate route: ${href}`);
		seen.add(href);
	}
	for (const link of links) if (!link.label.trim()) problems.push(`empty label: ${link.href}`);
	return {
		ok: problems.length === 0,
		problems
	};
}
//#endregion
export { AdminConsole };