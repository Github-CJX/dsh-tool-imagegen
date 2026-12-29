window.__ModuleLoader__.load({
	id: "@local/dsh-tool-imagegen",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	Object.defineProperties(exports, {
		__esModule: { value: true },
		[Symbol.toStringTag]: { value: "Module" }
	});
	//#region \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: ((k) => from[k]).bind(null, key),
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	//#endregion
	let react = require("react");
	let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
	let react_jsx_runtime = require("react/jsx-runtime");
	let react_dom = require("react-dom");
	let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
	_deepseek_ai_dsh_client_ui_primitives = __toESM(_deepseek_ai_dsh_client_ui_primitives, 1);
	//#region src/client/locales.ts
	const zh = {
		cardTitle: "生图插件",
		cardDescription: "OpenAI 兼容文生图：模型在对话中调用 generate_image，图片直接内联显示在对话框。",
		fieldEnabled: "启用",
		fieldEnabledHelp: "关闭后对话中的生图请求会被忽略。",
		fieldAnnounce: "向模型告知能力",
		fieldAnnounceHelp: "开启后会把生图用法写入系统提示，模型更可能自动调用。",
		fieldApiUrl: "接口地址",
		fieldApiUrlHelp: "OpenAI 兼容 /images/generations 的 base URL（如 https://api.ephone.ai/v1）。",
		fieldApiKey: "API 密钥",
		fieldApiKeyHelp: "仅保存在本机设置文件中，不会回显。",
		fieldModel: "模型",
		fieldModelHelp: "上游模型名，默认 gpt-image-2，可手写修改。",
		fieldSize: "尺寸",
		fieldSizeHelp: "gpt-image-2 官方尺寸下拉可选（auto = 上游默认），也可手写任意合法尺寸（最大边 ≤ 3840px）。",
		fieldCount: "张数",
		fieldCountHelp: "一次生成几张（1–4）。",
		fieldQuality: "画质",
		fieldQualityHelp: "low / medium / high，留空用上游默认。",
		fieldOutputFormat: "输出格式",
		fieldOutputFormatHelp: "png / jpeg / webp，留空用上游默认。",
		fieldBackground: "背景",
		fieldBackgroundHelp: "transparent / opaque / auto（图生图也适用），留空用上游默认。",
		fieldStyle: "风格",
		fieldStyleHelp: "vivid / natural（部分模型/网关支持），留空用上游默认。",
		fieldModeration: "审核档位",
		fieldModerationHelp: "low / medium / high（较新参数，部分网关不支持），留空用上游默认。",
		fieldWatermark: "水印",
		fieldWatermarkHelp: "triw / none / auto（较新参数，部分网关不支持），留空用上游默认。",
		fieldOptionalPlaceholder: "留空用上游默认",
		fieldGatedHint: "未勾选：此参数不发送给上游、模型也不可见。勾选后即可编辑使用。",
		fieldUnsupportedHint: "此参数大部分网关不支持，如果确认支持，请自行打开。",
		comboAria: "选项列表",
		comboEmpty: "无匹配选项",
		save: "保存",
		saving: "保存中…",
		discard: "放弃",
		unsaved: "有未保存的修改",
		saved: "已保存",
		failed: "保存失败",
		notServed: "当前环境不提供该设置",
		loading: "加载中…",
		expand: "展开",
		collapse: "收起",
		overridden: "已覆盖",
		reset: "重置",
		invalidNumber: "请输入有效数字",
		inherit: "继承",
		on: "开",
		off: "关",
		readOnly: "当前环境为只读，无法保存",
		notExposed: "此设置当前不可用（仅本机回环地址可访问）。",
		apiKeySet: "已保存（出于安全不显示内容，可留空表示不变）",
		apiKeyClear: "清除已保存的密钥",
		toolviewTitle: "生成图片",
		toolviewModel: "模型",
		toolviewPrompt: "提示词",
		toolviewRunning: "正在生成…",
		toolviewFailed: "生成失败",
		toolviewDownload: "下载图片",
		toolviewView: "全屏查看",
		toolviewOpen: "本地打开",
		toolviewOpening: "正在打开…",
		toolviewOpenFailed: "打开失败",
		toolviewEdit: "修改",
		toolviewEditing: "处理中…",
		toolviewEditReady: "已加入待发送：输入修改需求后发送",
		toolviewEditFailed: "操作失败",
		toolviewEditNoHandle: "这张图片没有可用的编辑副本（工作目录副本已被清理）",
		toolviewSize: "尺寸",
		toolviewDetails: "详情",
		toolviewPromptExpand: "展开提示词",
		toolviewPromptCollapse: "收起提示词",
		uploadTitle: "上传图片",
		uploadHelp: "当前模型不支持直接传图：点击上传参考图，模型会收到图片路径，可基于它生成或修改。",
		uploading: "上传中…",
		uploaded: "已上传",
		uploadFailed: "上传失败",
		uploadTooLarge: "图片超过 5MB 上限",
		uploadTypeRejected: "仅支持 PNG / JPEG / WebP / GIF",
		uploadSelected: "已选图片，输入消息后发送",
		uploadRemove: "移除图片",
		storageTitle: "生图存储",
		storageDescription: "上传参考图与生成图片的占用与清理。",
		storageUploads: "上传文件",
		storageAttachments: "附件对象",
		storageCleanup: "清理未引用文件",
		storageCleaning: "清理中…",
		storageCleanupDone: "已清理：上传 {uploads} 个、附件 {attachments} 个，共释放 {bytes}",
		storageFailed: "存储操作失败",
		"image.label": "图片",
		"image.openOriginal": "查看原图",
		"image.openOriginalLabel": "打开原图 {label}",
		"image.loading": "加载中…",
		"image.loadFailed": "加载失败",
		"image.preview": "图片预览",
		"image.closePreview": "关闭预览",
		"message.extraBlock": "附加内容",
		"json.truncated": "…已截断（共 {total} 项）",
		copy: "复制",
		copied: "已复制",
		"clock.md": "{m}月{d}日",
		"clock.ymd": "{y}年{m}月{d}日"
	};
	const en = {
		cardTitle: "Image Generator",
		cardDescription: "OpenAI-compatible text-to-image: the model calls generate_image in chat and images render inline in the conversation.",
		fieldEnabled: "Enabled",
		fieldEnabledHelp: "When off, image generation requests from chat are ignored.",
		fieldAnnounce: "Announce capability to model",
		fieldAnnounceHelp: "When on, image usage is written into the system prompt so the model is more likely to call it.",
		fieldApiUrl: "API URL",
		fieldApiUrlHelp: "OpenAI-compatible /images/generations base URL (e.g. https://api.ephone.ai/v1).",
		fieldApiKey: "API key",
		fieldApiKeyHelp: "Stored only in the local settings file; never echoed back.",
		fieldModel: "Model",
		fieldModelHelp: "Upstream model name; defaults to gpt-image-2, editable by hand.",
		fieldSize: "Size",
		fieldSizeHelp: "Official gpt-image-2 sizes in the dropdown (auto = upstream default); any legal size (max side ≤ 3840px) can also be typed.",
		fieldCount: "Count",
		fieldCountHelp: "How many images to generate (1–4).",
		fieldQuality: "Quality",
		fieldQualityHelp: "low / medium / high; leave empty for the upstream default.",
		fieldOutputFormat: "Output format",
		fieldOutputFormatHelp: "png / jpeg / webp; leave empty for the upstream default.",
		fieldBackground: "Background",
		fieldBackgroundHelp: "transparent / opaque / auto (also for image-to-image); leave empty for the upstream default.",
		fieldStyle: "Style",
		fieldStyleHelp: "vivid / natural (some models/gateways); leave empty for the upstream default.",
		fieldModeration: "Moderation",
		fieldModerationHelp: "low / medium / high (newer parameter, some gateways reject it); leave empty for the upstream default.",
		fieldWatermark: "Watermark",
		fieldWatermarkHelp: "triw / none / auto (newer parameter, some gateways reject it); leave empty for the upstream default.",
		fieldOptionalPlaceholder: "Upstream default if empty",
		fieldGatedHint: "Unchecked: not sent upstream, invisible to the model. Check to use this parameter.",
		fieldUnsupportedHint: "Most gateways do not support this parameter; enable it yourself only if you confirm yours does.",
		comboAria: "Options",
		comboEmpty: "No matching option",
		save: "Save",
		saving: "Saving…",
		discard: "Discard",
		unsaved: "You have unsaved changes",
		saved: "Saved",
		failed: "Save failed",
		notServed: "This setting is not available in this environment",
		loading: "Loading…",
		expand: "Expand",
		collapse: "Collapse",
		overridden: "Overridden",
		reset: "Reset",
		invalidNumber: "Enter a valid number",
		inherit: "Inherit",
		on: "On",
		off: "Off",
		readOnly: "Read-only in this environment; cannot save",
		notExposed: "This setting is unavailable (loopback only).",
		apiKeySet: "Saved (hidden for security; leave empty to keep)",
		apiKeyClear: "Clear the stored key",
		toolviewTitle: "Generated image",
		toolviewModel: "Model",
		toolviewPrompt: "Prompt",
		toolviewRunning: "Generating…",
		toolviewFailed: "Generation failed",
		toolviewDownload: "Download image",
		toolviewView: "View fullscreen",
		toolviewOpen: "Open locally",
		toolviewOpening: "Opening…",
		toolviewOpenFailed: "Open failed",
		toolviewEdit: "Edit",
		toolviewEditing: "Preparing…",
		toolviewEditReady: "Added as edit reference — type your request and send",
		toolviewEditFailed: "Edit failed",
		toolviewEditNoHandle: "This image has no editable copy left (its work-dir copy was pruned)",
		toolviewSize: "Size",
		toolviewDetails: "Details",
		toolviewPromptExpand: "Show full prompt",
		toolviewPromptCollapse: "Hide prompt",
		uploadTitle: "Upload image",
		uploadHelp: "This model cannot take images directly: upload a reference and the model receives its path for image-to-image.",
		uploading: "Uploading…",
		uploaded: "Uploaded",
		uploadFailed: "Upload failed",
		uploadTooLarge: "Image exceeds the 5MB limit",
		uploadTypeRejected: "Only PNG / JPEG / WebP / GIF are supported",
		uploadSelected: "Image selected — type a message and send",
		uploadRemove: "Remove image",
		storageTitle: "Image storage",
		storageDescription: "Space used by reference uploads and generated images, with orphan cleanup.",
		storageUploads: "Upload files",
		storageAttachments: "Attachment objects",
		storageCleanup: "Clean up unreferenced files",
		storageCleaning: "Cleaning…",
		storageCleanupDone: "Removed {uploads} upload(s) and {attachments} attachment(s), freeing {bytes}",
		storageFailed: "Storage operation failed",
		"image.label": "Image",
		"image.openOriginal": "Open original",
		"image.openOriginalLabel": "Open original {label}",
		"image.loading": "Loading…",
		"image.loadFailed": "Load failed",
		"image.preview": "Image preview",
		"image.closePreview": "Close preview",
		"message.extraBlock": "Additional content",
		"json.truncated": "…truncated ({total} total)",
		copy: "Copy",
		copied: "Copied",
		"clock.md": "{m}/{d}",
		"clock.ymd": "{y}-{m}-{d}"
	};
	//#endregion
	//#region src/client/settings-form.ts
	/**
	* Staged form model behind the plugin settings card. A card stages what the
	* user types and writes it only when they save — the settings write is a
	* durable, revision-fenced document mutation, so staging keeps what is on
	* screen exactly what a save would store. Self-contained slice of the same
	* pattern the platform's own settings cards use (this package must not depend
	* on the primitives' form model: it changes between releases, and the card owns
	* controls — checkboxes and combo boxes — that the primitives do not offer).
	*/
	/** A free-text field. An empty draft clears the field. */
	function textField(field) {
		return {
			field,
			format: (value) => typeof value === "string" ? value : "",
			parse: (text) => {
				const trimmed = text.trim();
				return trimmed === "" ? { kind: "clear" } : {
					kind: "set",
					value: trimmed
				};
			}
		};
	}
	/** A boolean field, edited through true/false draft text. */
	function booleanField(field) {
		return {
			field,
			format: (value) => typeof value === "boolean" ? String(value) : "",
			parse: (text) => {
				if (text === "true") return {
					kind: "set",
					value: true
				};
				if (text === "false") return {
					kind: "set",
					value: false
				};
			}
		};
	}
	/** A numeric field, edited through a plain-text draft (invalid text blocks the save). */
	function numberField$1(field) {
		return {
			field,
			format: (value) => typeof value === "number" && Number.isFinite(value) ? String(value) : "",
			parse: (text) => {
				const trimmed = text.trim();
				if (trimmed === "") return { kind: "clear" };
				const value = Number(trimmed);
				if (!Number.isFinite(value)) return void 0;
				return {
					kind: "set",
					value
				};
			}
		};
	}
	/**
	* A secret field (role('secret') in the namespace schema). The stored value is
	* never rendered or returned by the redacted wire view, so:
	*  - an empty draft means "no change" (typing nothing must never clear an
	*    invisible stored key); the dedicated clear action stages an explicit clear;
	*  - a write's outcome is judged by the namespace's secrets sidecar through
	*    the {@link CardForm} `secretSettled` hook, never by the user layer.
	*/
	function secretField(field) {
		return {
			field,
			secret: true,
			format: () => "",
			parse: (text) => {
				const trimmed = text.trim();
				if (trimmed === "") return void 0;
				return {
					kind: "set",
					value: trimmed
				};
			}
		};
	}
	/**
	* Stages one card's edits over one settings scope and writes them on save.
	*
	* The Host is the only authority on whether a value was accepted — its
	* validators own the constraints no schema can express — so the outcome is
	* read back from the section rather than predicted here. A save that did not
	* land keeps its drafts, so the user can correct them instead of retyping.
	*/
	var CardForm = class {
		scope;
		options;
		specs;
		staged = /* @__PURE__ */ new Map();
		listeners = /* @__PURE__ */ new Set();
		saving = false;
		failed = false;
		/**
		* @param scope - the bound settings scope for this card's namespace.
		* @param specs - the fields this card edits.
		* @param options.secretSettled - for secret fields, whether the namespace
		*   currently holds a stored secret (the redacted view never round-trips the
		*   value, so a write's outcome is read from the secrets sidecar instead).
		*/
		constructor(scope, specs, options = {}) {
			this.scope = scope;
			this.options = options;
			this.specs = new Map(specs.map((spec) => [spec.field, spec]));
			scope.subscribe(() => {
				this.publish();
			});
		}
		/** Publish a projection of this form, rebuilt whenever the scope or a draft changes. */
		bind(project) {
			const store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(project());
			this.listeners.add(() => {
				store.set(project());
			});
			return store;
		}
		/** Read the card-level state: what the Host serves, and what a save would do. */
		shell() {
			const snapshot = this.scope.getSnapshot();
			const plan = this.plan();
			return {
				available: snapshot.status !== "loading",
				exposed: snapshot.status === "ready",
				writable: snapshot.writable,
				dirty: plan.length > 0,
				invalid: plan.some((item) => item.run === void 0),
				saving: this.saving,
				failed: this.failed
			};
		}
		/** Read one field's state from the effective section and its staged draft. */
		field(field) {
			const spec = this.specOf(field);
			const staged = this.staged.get(field);
			if (staged === void 0) return {
				text: spec.format(this.sectionValue(field)),
				overridden: this.stored(field),
				invalid: false
			};
			const write = staged.clear ? { kind: "clear" } : spec.parse(staged.text);
			return {
				text: staged.text,
				overridden: write?.kind === "set",
				invalid: write === void 0 && !(spec.secret === true && staged.text.trim() === "")
			};
		}
		/** The actions the card's slot registration injects. */
		actions() {
			return {
				edit: (field, text) => {
					this.stage(field, {
						text,
						clear: false
					});
				},
				resetField: (field) => {
					this.stage(field, {
						text: this.specOf(field).format(this.baseValue(field)),
						clear: true
					});
				},
				save: () => {
					this.save();
				},
				discard: () => {
					if (this.staged.size === 0 && !this.failed) return;
					this.staged.clear();
					this.failed = false;
					this.publish();
				}
			};
		}
		/**
		* Write every staged edit, then re-seed from what the Host accepted.
		* @returns settlement after every write and the read-back.
		*/
		async save() {
			const plan = this.plan();
			const writes = plan.flatMap((item) => item.run === void 0 ? [] : [item.run]);
			if (plan.length === 0 || this.saving || writes.length !== plan.length) return;
			this.saving = true;
			this.failed = false;
			this.publish();
			let landed = true;
			for (const write of writes) landed = await write() && landed;
			if (landed) this.staged.clear();
			this.saving = false;
			this.failed = !landed;
			this.publish();
		}
		/**
		* Every staged edit a save would write. An entry whose draft is not a value
		* its field accepts carries no write: the form is still dirty, and the save
		* refuses rather than dropping the edit. A staged edit that matches the
		* effective section is not a write at all.
		*/
		plan() {
			const plan = [];
			for (const [field, staged] of this.staged) {
				const spec = this.specOf(field);
				if (staged.clear) {
					if (spec.secret === true ? this.options.secretSettled?.(field) ?? false : this.stored(field)) plan.push({
						field,
						run: () => this.clear(field)
					});
					continue;
				}
				if (staged.text === spec.format(this.sectionValue(field))) continue;
				const write = spec.parse(staged.text);
				if (write === void 0) plan.push({
					field,
					run: void 0
				});
				else if (write.kind === "clear") plan.push({
					field,
					run: () => this.clear(field)
				});
				else plan.push({
					field,
					run: () => this.store(field, write.value)
				});
			}
			return plan;
		}
		async clear(field) {
			await this.scope.unset(field);
			if (this.specOf(field).secret === true) return !(this.options.secretSettled?.(field) ?? false);
			return !this.stored(field);
		}
		async store(field, value) {
			await this.scope.set(field, value);
			if (this.specOf(field).secret === true) return this.options.secretSettled?.(field) ?? true;
			return this.userLayer()?.[field] === value;
		}
		stage(field, edit) {
			this.staged.set(field, edit);
			this.failed = false;
			this.publish();
		}
		specOf(field) {
			const spec = this.specs.get(field);
			if (spec === void 0) throw new Error(`settings card has no field ${field}`);
			return spec;
		}
		snapshotOf() {
			return this.scope.getSnapshot();
		}
		sectionValue(field) {
			return this.snapshotOf().value?.[field];
		}
		baseValue(field) {
			return this.snapshotOf().base?.[field];
		}
		userLayer() {
			return this.snapshotOf().user;
		}
		stored(field) {
			const user = this.userLayer();
			return user !== void 0 && Object.hasOwn(user, field);
		}
		publish() {
			for (const listener of [...this.listeners]) listener();
		}
	};
	//#endregion
	//#region src/client/protocol.ts
	/**
	* Loopback bridge reporting, for one `generate_image` call, what that call
	* produced — the durable attachment references plus the work-dir edit handles
	* and captions — as compact JSON.
	*
	* The pictures themselves travel as native `image` blocks in the tool's own
	* result, so the browser loads them through the platform's session-authorized
	* `loadImage` loader (`ToolCallOwnerProps.loadImage`) and reuses the shipped
	* `tool.call.images` lightbox. This route only carries the facts an `image`
	* block cannot: the per-image upload work-dir path (also handed to the model in
	* the result's text envelope) and the prompt/model/size captions.
	*/
	const IMAGEGEN_IMAGES_API = { path: "/api/dsh-tool-imagegen/images" };
	/**
	* Browser URL of one generated image's bytes.
	*
	* The toolview resolves its pictures through the platform's own
	* session-authorized `loadImage` (the tool result carries native `image`
	* blocks). The turn-level card cannot: it renders at the turn tail, where that
	* loader is not part of the owner props, so it reads the bytes from this
	* plugin's own route. Authorization is the same rule either way — the route
	* only answers for a call the named session actually holds (or the run this
	* process retained for it).
	* @param sessionId - the session the call belongs to.
	* @param callId - the `generate_image` call id.
	* @param index - the image's position within that call's result.
	* @returns the relative URL of the image bytes.
	*/
	function generatedImageUrl(sessionId, callId, index) {
		return `${IMAGEGEN_IMAGES_API.path}?session=${encodeURIComponent(sessionId)}&call=${encodeURIComponent(callId)}&index=${index}`;
	}
	/**
	* Browser URL of one session's whole Turn-level generated-image projection.
	*
	* The Turn-tail card prefers the client-side fold, which costs no request. This
	* route is the fallback for what that fold cannot cover: a Definition only sees
	* events matched AFTER it was registered, so a Turn whose events were folded
	* earlier — or a Turn outside the loaded window — has no client-side data. The
	* host reads the same facts from the session's own durable log.
	* @param sessionId - the session to project.
	* @returns the relative URL of the per-Turn manifest.
	*/
	function generatedTurnsUrl(sessionId) {
		return `${IMAGEGEN_IMAGES_API.path}?session=${encodeURIComponent(sessionId)}`;
	}
	/**
	* Loopback bridge route accepting a text-model upload: the client POSTs the
	* image bytes (base64), the host stores them in the upload work dir + the
	* attachment store, then enqueues a user message ([uploaded-image] block +
	* model-facing text envelope) into the session so the image renders inline
	* while the model only ever sees the text envelope.
	*/
	const UPLOAD_API = { path: "/api/dsh-tool-imagegen/upload" };
	/** Storage-maintenance bridges (stats + orphan cleanup). */
	const MAINTENANCE_API = {
		stats: "/api/dsh-tool-imagegen/maintenance/stats",
		cleanup: "/api/dsh-tool-imagegen/maintenance/cleanup"
	};
	/**
	* Loopback bridge route opening one referenced image in the system's default
	* image viewer (the inline view's 本地打开 button). The host re-checks the
	* session's events — the same rule as the platform's own attachment route and
	* as {@link IMAGEGEN_IMAGES_API} — then copies the
	* bytes to a host-side temp file and hands it to the OS opener; the browser
	* never gets the bytes or a path.
	*/
	const OPEN_API = { path: "/api/dsh-tool-imagegen/open" };
	/** Third line of the envelope: the typed user request the host embedded. */
	const ENVELOPE_REQUEST_MARKER = "用户接下来的要求：";
	/** Placeholder the host writes when the upload carried no text. */
	const ENVELOPE_NO_REQUEST = "（暂无文字说明，请先向用户确认要如何修改或生成这张图）";
	/**
	* Extract the user's typed request from a model-facing upload envelope. The
	* bubble renderer filters envelope text out of the visible bubble — but the
	* user's own words live in the envelope's third line, so they are pulled out
	* and shown instead. Returns undefined when the text is not an envelope or
	* carries no request.
	*/
	function envelopeRequestText(envelope) {
		if (envelope.startsWith("【dsh-imagegen】") === false) return void 0;
		const index = envelope.lastIndexOf(ENVELOPE_REQUEST_MARKER);
		if (index < 0) return void 0;
		const request = envelope.slice(index + 9).trim();
		return request === "" || request === ENVELOPE_NO_REQUEST ? void 0 : request;
	}
	/**
	* Read {@link GeneratedImagesMeta} out of an untrusted value: the persisted
	* `tool/result.data.meta`, or any object of the same shape. Returns undefined
	* when the value is not that shape, so a view never throws on a foreign
	* payload (a throw would abdicate the keyed toolview entry).
	* @param value - candidate metadata (block.meta, an HTTP body, undefined).
	* @returns the validated metadata, or undefined.
	*/
	function generatedImagesMeta(value) {
		if (value === null || typeof value !== "object" || Array.isArray(value)) return void 0;
		const candidate = value;
		if (!Array.isArray(candidate.images)) return void 0;
		const images = [];
		for (const entry of candidate.images) {
			if (entry === null || typeof entry !== "object" || Array.isArray(entry)) continue;
			const image = entry;
			if (typeof image.attachmentId !== "string" || image.attachmentId === "") continue;
			images.push({
				attachmentId: image.attachmentId,
				mediaType: typeof image.mediaType === "string" ? image.mediaType : "image/png",
				bytes: typeof image.bytes === "number" ? image.bytes : 0,
				width: typeof image.width === "number" ? image.width : 0,
				height: typeof image.height === "number" ? image.height : 0,
				...typeof image.name === "string" && image.name !== "" ? { name: image.name } : {},
				...typeof image.path === "string" && image.path !== "" ? { path: image.path } : {}
			});
		}
		if (images.length === 0) return void 0;
		return {
			prompt: typeof candidate.prompt === "string" ? candidate.prompt : "",
			model: typeof candidate.model === "string" ? candidate.model : "",
			size: typeof candidate.size === "string" ? candidate.size : "",
			images
		};
	}
	//#endregion
	//#region /0cssm:src/client/settings-card.module.css.js
	const css$2 = "/**\n * dsh-tool-imagegen settings card styles. Mirrors the official plugin-config\n * card chrome (@deepseek-ai/dsh-client-ui-settings-plugins PluginCard + fields)\n * so the card reads as a sibling of the bash / agent-loop / web-search cards;\n * colors ride the dsh --dsw-* tokens.\n */\n\n.dsh-tig_card_10gqfzv {\n  list-style: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-3);\n  transition: border-color 0.16s, background 0.16s;\n}\n\n.dsh-tig_card_10gqfzv:hover {\n  border-color: var(--dsw-alias-label-dimmed);\n}\n\n/* An open card reads as the one being worked on, not merely taller. */\n.dsh-tig_card_10gqfzv:has(.dsh-tig_body_10gqfzv) {\n  background: var(--dsw-alias-bg-layer-2);\n  border-color: var(--dsw-alias-label-dimmed);\n}\n\n.dsh-tig_header_10gqfzv {\n  width: 100%;\n  appearance: none;\n  border: 0;\n  background: none;\n  font: inherit;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 12px;\n}\n\n.dsh-tig_header_10gqfzv:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: -2px;\n}\n\n.dsh-tig_headText_10gqfzv {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.dsh-tig_name_10gqfzv {\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-tig_description_10gqfzv {\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dsh-tig_chevron_10gqfzv,\n.dsh-tig_chevronOpen_10gqfzv {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  transition: transform 0.16s;\n}\n\n.dsh-tig_chevronOpen_10gqfzv {\n  transform: rotate(180deg);\n}\n\n/* Carried on the header so a collapsed card still says it holds edits. */\n.dsh-tig_pending_10gqfzv {\n  flex: none;\n  border-radius: 999px;\n  padding: 1px 8px;\n  font-size: 11px;\n  line-height: 17px;\n  font-weight: 500;\n  white-space: nowrap;\n  background: var(--dsw-alias-bg-module-platform);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dsh-tig_body_10gqfzv {\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  margin: 0 16px;\n  padding-bottom: 8px;\n}\n\n/* --- fields (mirror of the official plugin-config fields) --------------------- */\n\n.dsh-tig_field_10gqfzv {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 0;\n}\n\n.dsh-tig_field_10gqfzv + .dsh-tig_field_10gqfzv {\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-tig_head_10gqfzv {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.dsh-tig_label_10gqfzv {\n  flex: 1;\n  min-width: 0;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-tig_badges_10gqfzv {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.dsh-tig_badge_10gqfzv {\n  border-radius: 999px;\n  padding: 1px 8px;\n  font-size: 11px;\n  line-height: 17px;\n  white-space: nowrap;\n  font-weight: 500;\n  background: var(--dsw-alias-bg-module-platform);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dsh-tig_reset_10gqfzv {\n  border: none;\n  background: none;\n  padding: 0;\n  font: inherit;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.dsh-tig_reset_10gqfzv:hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-tig_reset_10gqfzv:disabled {\n  cursor: default;\n  opacity: 0.5;\n}\n\n.dsh-tig_input_10gqfzv,\n.dsh-tig_select_10gqfzv {\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-3);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n  outline: none;\n}\n\n.dsh-tig_input_10gqfzv:focus-visible,\n.dsh-tig_select_10gqfzv:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.dsh-tig_input_10gqfzv:disabled,\n.dsh-tig_select_10gqfzv:disabled {\n  color: var(--dsw-alias-label-tertiary);\n  cursor: default;\n}\n\n.dsh-tig_inputInvalid_10gqfzv {\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--dsw-alias-label-error);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-3);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n  outline: none;\n}\n\n/* --- editable combo (input + styled option panel, replaces the native\n     datalist popup that looked detached from the card) ------------------------ */\n\n/* One row: the parameter-enable checkbox in front of the combo/input. */\n.dsh-tig_comboRow_10gqfzv {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n}\n\n/* Plain (non-combo) inputs inside the row also fill the remaining width. */\n.dsh-tig_comboRow_10gqfzv .dsh-tig_input_10gqfzv,\n.dsh-tig_comboRow_10gqfzv .dsh-tig_inputInvalid_10gqfzv {\n  flex: 1;\n  min-width: 0;\n}\n\n.dsh-tig_combo_10gqfzv {\n  position: relative;\n  /* A flex item in .dsh-tig_comboRow_10gqfzv; flex:1 fills the row (min-width:0 stops the\n     input's intrinsic min-content from stretching the row past the card). */\n  flex: 1;\n  min-width: 0;\n}\n\n.dsh-tig_comboInput_10gqfzv,\n.dsh-tig_comboInputInvalid_10gqfzv {\n  /* width:100% + padding can overflow the card when the host CSS has no\n     global border-box reset — size the box explicitly instead. */\n  box-sizing: border-box;\n  width: 100%;\n  height: 34px;\n  padding: 0 34px 0 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-3);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n  outline: none;\n}\n\n.dsh-tig_comboInputInvalid_10gqfzv {\n  border-color: var(--dsw-alias-label-error);\n}\n\n.dsh-tig_comboInput_10gqfzv:focus-visible,\n.dsh-tig_comboInputInvalid_10gqfzv:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.dsh-tig_comboInput_10gqfzv:disabled,\n.dsh-tig_comboInputInvalid_10gqfzv:disabled {\n  color: var(--dsw-alias-label-tertiary);\n  cursor: default;\n}\n\n.dsh-tig_comboToggle_10gqfzv {\n  position: absolute;\n  top: 0;\n  right: 0;\n  height: 34px;\n  width: 32px;\n  border: none;\n  background: none;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  border-radius: 0 8px 8px 0;\n}\n\n.dsh-tig_comboToggle_10gqfzv:hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-tig_comboToggle_10gqfzv:disabled {\n  cursor: default;\n}\n\n.dsh-tig_comboToggle_10gqfzv:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: -2px;\n}\n\n.dsh-tig_comboPanel_10gqfzv {\n  box-sizing: border-box;\n  position: absolute;\n  z-index: 30;\n  top: calc(100% + 4px);\n  left: 0;\n  width: 100%;\n  max-height: 224px;\n  overflow-y: auto;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2);\n  box-shadow: 0 8px 24px rgb(0 0 0 / 0.2);\n  padding: 4px;\n}\n\n.dsh-tig_comboOption_10gqfzv,\n.dsh-tig_comboEmpty_10gqfzv {\n  appearance: none;\n  border: none;\n  background: none;\n  box-sizing: border-box;\n  width: 100%;\n  text-align: left;\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  padding: 6px 10px;\n  border-radius: 6px;\n}\n\n.dsh-tig_comboOption_10gqfzv {\n  /* Long option values must truncate, never stretch the panel wider than\n     the field. */\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n}\n\n.dsh-tig_comboOption_10gqfzv:hover,\n.dsh-tig_comboOptionSelected_10gqfzv {\n  background: var(--dsw-alias-bg-module-platform);\n}\n\n.dsh-tig_comboOption_10gqfzv:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: -1px;\n}\n\n.dsh-tig_comboEmpty_10gqfzv {\n  color: var(--dsw-alias-label-tertiary);\n  cursor: default;\n}\n\n/* --- parameter-enable checkbox (field head, before the label) ---------------- */\n\n.dsh-tig_enableCheck_10gqfzv {\n  flex: none;\n  width: 16px;\n  height: 16px;\n  margin: 0;\n  accent-color: var(--dsw-alias-brand-primary, var(--dsw-static-deepseek-500));\n  cursor: pointer;\n}\n\n.dsh-tig_enableCheck_10gqfzv:disabled {\n  cursor: default;\n  opacity: 0.5;\n}\n\n.dsh-tig_hint_10gqfzv,\n.dsh-tig_invalid_10gqfzv {\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.dsh-tig_hint_10gqfzv {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dsh-tig_invalid_10gqfzv {\n  color: var(--dsw-alias-label-error);\n}\n\n.dsh-tig_readOnly_10gqfzv,\n.dsh-tig_notExposed_10gqfzv {\n  margin: 12px 0 0;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* --- footer (mirror of the official card footer) ------------------------------ */\n\n.dsh-tig_footer_10gqfzv {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 12px 0 4px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-tig_failed_10gqfzv {\n  flex: 1;\n  min-width: 0;\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-error);\n}\n\n/* Storage-maintenance section (embedded in the settings card body). */\n.dsh-tig_storageSection_10gqfzv {\n  margin-top: 14px;\n  padding-top: 12px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-tig_storageHeading_10gqfzv {\n  margin: 0 0 6px;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Storage-maintenance lines (sizes / cleanup outcome). */\n.dsh-tig_storageLine_10gqfzv {\n  margin: 0 0 4px;\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dsh-tig_saved_10gqfzv {\n  flex: 1;\n  min-width: 0;\n  margin: 8px 0 0;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--dsw-alias-state-success-primary, var(--dsw-static-deepseek-500));\n}\n\n.dsh-tig_discard_10gqfzv,\n.dsh-tig_save_10gqfzv {\n  appearance: none;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  padding: 5px 14px;\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  cursor: pointer;\n}\n\n.dsh-tig_discard_10gqfzv {\n  border-color: var(--dsw-alias-border-l2);\n  background: none;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dsh-tig_discard_10gqfzv:hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-label-dimmed);\n}\n\n.dsh-tig_save_10gqfzv {\n  background: var(--dsw-alias-label-primary);\n  color: var(--dsw-alias-bg-layer-3);\n}\n\n.dsh-tig_discard_10gqfzv:disabled,\n.dsh-tig_save_10gqfzv:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n\n.dsh-tig_discard_10gqfzv:focus-visible,\n.dsh-tig_save_10gqfzv:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 1px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dsh-tig_card_10gqfzv, .dsh-tig_chevron_10gqfzv, .dsh-tig_chevronOpen_10gqfzv {\n    transition: none;\n  }\n}\n";
	const tagId$2 = "@local/dsh-tool-imagegen/src/client/settings-card.module.css";
	if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
		const tag = document.createElement("style");
		tag.dataset.pluginCss = tagId$2;
		tag.textContent = css$2;
		document.head.appendChild(tag);
	}
	var settings_card_module_css_default = {
		"card": "dsh-tig_card_10gqfzv",
		"body": "dsh-tig_body_10gqfzv",
		"header": "dsh-tig_header_10gqfzv",
		"headText": "dsh-tig_headText_10gqfzv",
		"name": "dsh-tig_name_10gqfzv",
		"description": "dsh-tig_description_10gqfzv",
		"chevron": "dsh-tig_chevron_10gqfzv",
		"chevronOpen": "dsh-tig_chevronOpen_10gqfzv",
		"pending": "dsh-tig_pending_10gqfzv",
		"field": "dsh-tig_field_10gqfzv",
		"head": "dsh-tig_head_10gqfzv",
		"label": "dsh-tig_label_10gqfzv",
		"badges": "dsh-tig_badges_10gqfzv",
		"badge": "dsh-tig_badge_10gqfzv",
		"reset": "dsh-tig_reset_10gqfzv",
		"input": "dsh-tig_input_10gqfzv",
		"select": "dsh-tig_select_10gqfzv",
		"inputInvalid": "dsh-tig_inputInvalid_10gqfzv",
		"comboRow": "dsh-tig_comboRow_10gqfzv",
		"combo": "dsh-tig_combo_10gqfzv",
		"comboInput": "dsh-tig_comboInput_10gqfzv",
		"comboInputInvalid": "dsh-tig_comboInputInvalid_10gqfzv",
		"comboToggle": "dsh-tig_comboToggle_10gqfzv",
		"comboPanel": "dsh-tig_comboPanel_10gqfzv",
		"comboOption": "dsh-tig_comboOption_10gqfzv",
		"comboEmpty": "dsh-tig_comboEmpty_10gqfzv",
		"comboOptionSelected": "dsh-tig_comboOptionSelected_10gqfzv",
		"enableCheck": "dsh-tig_enableCheck_10gqfzv",
		"hint": "dsh-tig_hint_10gqfzv",
		"invalid": "dsh-tig_invalid_10gqfzv",
		"readOnly": "dsh-tig_readOnly_10gqfzv",
		"notExposed": "dsh-tig_notExposed_10gqfzv",
		"footer": "dsh-tig_footer_10gqfzv",
		"failed": "dsh-tig_failed_10gqfzv",
		"storageSection": "dsh-tig_storageSection_10gqfzv",
		"storageHeading": "dsh-tig_storageHeading_10gqfzv",
		"storageLine": "dsh-tig_storageLine_10gqfzv",
		"saved": "dsh-tig_saved_10gqfzv",
		"discard": "dsh-tig_discard_10gqfzv",
		"save": "dsh-tig_save_10gqfzv"
	};
	//#endregion
	//#region src/client/MaintenanceCard.tsx
	/**
	* The dsh-tool-imagegen storage-maintenance section: shows how much space the
	* upload work dir and the attachment store occupy, and offers a one-click
	* orphan cleanup — files no session (live or persisted) references are
	* removed, and the freed space is reported.
	*
	* The `plugins.item` slot holds one entry per plugin id, and the plugin owns
	* exactly one settings page, so this is not a standalone card: it renders as a
	* section INSIDE the generator settings card (see SettingsCard.tsx), bound to
	* the same loopback maintenance bridge.
	*/
	/** Human-readable byte size (KiB / MiB). */
	function formatBytes(bytes) {
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KiB`;
		return `${(bytes / 1024 / 1024).toFixed(1)} MiB`;
	}
	/** Line copy for one area (e.g. "上传文件 3 个 · 2.1 MiB"). */
	function areaLabel(t, area, key) {
		if (area === void 0) return `${t(key)} · ${t("loading")}`;
		return `${t(key)} ${area.count} · ${formatBytes(area.bytes)}`;
	}
	let statsCache;
	const STATS_TTL_MS = 1e4;
	const StorageSection = (0, react.memo)(function StorageSection({ t, fetchFn }) {
		const [uploads, setUploads] = (0, react.useState)(void 0);
		const [attachments, setAttachments] = (0, react.useState)(void 0);
		const [running, setRunning] = (0, react.useState)(false);
		const [report, setReport] = (0, react.useState)(void 0);
		const [error, setError] = (0, react.useState)(void 0);
		const refresh = (0, react.useCallback)(async () => {
			if (statsCache !== void 0 && Date.now() - statsCache.at < STATS_TTL_MS) {
				setUploads(statsCache.uploads);
				setAttachments(statsCache.attachments);
				setError(void 0);
				return;
			}
			try {
				const body = await (await fetchFn(MAINTENANCE_API.stats, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: "{}"
				})).json();
				if (body.ok !== true) throw new Error(body.message ?? "maintenance unavailable");
				if (body.uploads !== void 0 && body.attachments !== void 0) statsCache = {
					at: Date.now(),
					uploads: body.uploads,
					attachments: body.attachments
				};
				setUploads(body.uploads);
				setAttachments(body.attachments);
				setError(void 0);
			} catch (statsError) {
				setError(statsError instanceof Error && statsError.message !== "" ? statsError.message : t("storageFailed"));
			}
		}, [fetchFn, t]);
		(0, react.useEffect)(() => {
			refresh();
		}, [refresh]);
		const onCleanup = (0, react.useCallback)(async () => {
			setRunning(true);
			setError(void 0);
			setReport(void 0);
			try {
				const body = await (await fetchFn(MAINTENANCE_API.cleanup, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: "{}"
				})).json();
				if (body.ok !== true) throw new Error(body.message ?? "cleanup failed");
				statsCache = void 0;
				const total = (body.uploads?.bytesFreed ?? 0) + (body.attachments?.bytesFreed ?? 0);
				setReport(t("storageCleanupDone", {
					uploads: body.uploads?.removed ?? 0,
					attachments: body.attachments?.removed ?? 0,
					bytes: formatBytes(total)
				}));
				refresh();
			} catch (cleanupError) {
				setError(cleanupError instanceof Error && cleanupError.message !== "" ? cleanupError.message : t("storageFailed"));
			} finally {
				setRunning(false);
			}
		}, [
			fetchFn,
			t,
			refresh
		]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: settings_card_module_css_default.storageSection,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.storageHeading,
					children: t("storageTitle")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.storageLine,
					children: areaLabel(t, uploads, "storageUploads")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.storageLine,
					children: areaLabel(t, attachments, "storageAttachments")
				}),
				error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.failed,
					role: "status",
					children: error
				}) : null,
				report !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.saved,
					role: "status",
					children: report
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: settings_card_module_css_default.footer,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: settings_card_module_css_default.save,
						disabled: running,
						onClick: () => {
							onCleanup();
						},
						children: t(running ? "storageCleaning" : "storageCleanup")
					})
				})
			]
		});
	});
	//#endregion
	//#region src/client/SettingsCard.tsx
	/**
	* The dsh-tool-imagegen settings card: api_url, api_key (secret, display-only
	* "set" state), model (default gpt-image-2, hand-editable), size, count, and
	* the plugin switches. Registers into the `plugins.bundle.config` keyed slot
	* (DSH 0.4+), where the Plugins page renders a third-party bundle's own form
	* on its bundle page with `view: 'page'`. Bound to the platform's own
	* configuration-form service for the `dsh-imagegen` settings namespace.
	*
	* Performance: the card subscribes to the whole staged-form snapshot, so every
	* keystroke rebuilds it. To keep typing smooth the field controls are memoized
	* and every per-field handler is referentially stable (built once from the
	* stable form actions) — a keystroke in one field re-renders only that field,
	* not all twenty.
	*/
	/**
	* Disclosure chevron. Drawn inline rather than taken from
	* `@deepseek-ai/dsh-client-ui-primitives`: that package's icon export names are
	* renamed between releases (2.0.10's `IconChevronDownOutline14` is
	* `IconChevronDownOutlineRegular` here), they are not part of a published
	* contract, and a missing export renders `undefined` — which makes React throw
	* and abdicates this slot entry, hiding the whole settings page. One 12px glyph
	* is not worth that coupling: it is decoration, and `currentColor` keeps the
	* host theme in charge of its colour.
	* @param props.className - the rotation class owned by the stylesheet.
	* @returns the chevron glyph.
	*/
	function Chevron({ className }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
			className,
			width: "12",
			height: "12",
			viewBox: "0 0 16 16",
			"aria-hidden": "true",
			focusable: "false",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				d: "M4 6.5 8 10.5 12 6.5",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		});
	}
	/** Enum suggestion lists for the optional upstream parameters (editable, not enforced). */
	const ENUM_OPTIONS = {
		quality: [
			"low",
			"medium",
			"high"
		],
		output_format: [
			"png",
			"jpeg",
			"webp"
		],
		background: [
			"transparent",
			"opaque",
			"auto"
		],
		style: ["vivid", "natural"],
		moderation: [
			"low",
			"medium",
			"high"
		],
		watermark: [
			"triw",
			"none",
			"auto"
		]
	};
	/** Official gpt-image-2 canvas sizes (最大边 ≤ 3840px；'auto' = 上游默认).
	*  A suggestion list only — any size the upstream accepts can be typed. */
	const SIZE_OPTIONS = [
		"auto",
		"512x512",
		"1024x1024",
		"1536x1024",
		"1024x1536",
		"2048x2048",
		"2048x1152",
		"3840x2160",
		"2160x3840"
	];
	/** Bridges the imagegen scope onto the card's staged form. */
	var ImageGenSettingsCardController = class {
		scope;
		form;
		/** @param scope - the bound bridge scope for the dsh-imagegen namespace. */
		constructor(scope) {
			this.scope = scope;
			this.form = new CardForm(scope, [
				booleanField("enabled"),
				booleanField("announceToAgent"),
				textField("apiUrl"),
				secretField("apiKey"),
				textField("model"),
				textField("size"),
				numberField$1("n"),
				textField("quality"),
				textField("output_format"),
				textField("background"),
				textField("style"),
				textField("moderation"),
				textField("watermark"),
				booleanField("quality_enabled"),
				booleanField("output_format_enabled"),
				booleanField("background_enabled"),
				booleanField("style_enabled"),
				booleanField("moderation_enabled"),
				booleanField("watermark_enabled")
			], { secretSettled: () => this.scope.getKeySetSnapshot() });
		}
		projection() {
			return {
				...this.form.shell(),
				enabled: this.form.field("enabled"),
				announceToAgent: this.form.field("announceToAgent"),
				apiUrl: this.form.field("apiUrl"),
				apiKey: this.form.field("apiKey"),
				model: this.form.field("model"),
				size: this.form.field("size"),
				n: this.form.field("n"),
				quality: this.form.field("quality"),
				output_format: this.form.field("output_format"),
				background: this.form.field("background"),
				style: this.form.field("style"),
				moderation: this.form.field("moderation"),
				watermark: this.form.field("watermark"),
				quality_enabled: this.form.field("quality_enabled"),
				output_format_enabled: this.form.field("output_format_enabled"),
				background_enabled: this.form.field("background_enabled"),
				style_enabled: this.form.field("style_enabled"),
				moderation_enabled: this.form.field("moderation_enabled"),
				watermark_enabled: this.form.field("watermark_enabled")
			};
		}
		/**
		* Build the face the card's slot registration injects.
		* @returns the card's snapshot, the key-set flag, and the form actions.
		*/
		inject() {
			const cardStore = this.form.bind(() => this.projection());
			const keySetStore = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(this.scope.getKeySetSnapshot());
			this.scope.subscribeKeySet(() => {
				keySetStore.set(this.scope.getKeySetSnapshot());
			});
			return {
				hooks: {
					imageGenSettingsCard: cardStore,
					imageGenKeySet: keySetStore
				},
				...this.form.actions()
			};
		}
	};
	/**
	* Render the card.
	*
	* The Plugins page asks one registration for two different things: `view:
	* 'summary'` is the one-liner on the plugin's card in the list, and `view:
	* 'page'` is the body of the plugin's own page. Only the page draws the form —
	* returning the form for the summary would nest the whole card inside its own
	* list row.
	* @param props - the requested view, locale copy, the card snapshot, the
	*   injected maintenance face, and the form actions.
	* @returns the one-liner, the card, or nothing while the namespace is loading.
	*/
	function ImageGenSettingsCard(props) {
		const { t, maintenance } = props;
		const state = props.useImageGenSettingsCard((snapshot) => snapshot);
		const keySet = props.useImageGenKeySet((snapshot) => snapshot);
		const [open, setOpen] = (0, react.useState)(false);
		if (props.view === "summary") return t("cardDescription");
		if (!state.available) return null;
		const title = t("cardTitle");
		const blocked = !state.dirty || state.invalid || state.saving;
		const disabled = !state.writable;
		const fieldProps = {
			overriddenLabel: t("overridden"),
			resetLabel: t("reset"),
			invalidLabel: t("invalidNumber"),
			disabled,
			comboAriaLabel: t("comboAria"),
			comboEmptyLabel: t("comboEmpty")
		};
		const handlers = (0, react.useMemo)(() => {
			const text = (field) => ({
				onEdit: (value) => {
					props.edit(field, value);
				},
				onReset: () => {
					props.resetField(field);
				},
				onClear: () => {
					props.resetField(field);
				}
			});
			const gated = (field) => ({
				onEdit: (value) => {
					props.edit(field, value);
				},
				onReset: () => {
					props.resetField(field);
				},
				onChecked: (checked) => {
					props.edit(`${field}_enabled`, checked ? "true" : "false");
				}
			});
			const flag = (field) => ({
				onEdit: (value) => {
					props.edit(field, value);
				},
				onReset: () => {
					props.resetField(field);
				}
			});
			return {
				apiKey: text("apiKey"),
				apiUrl: text("apiUrl"),
				model: text("model"),
				size: text("size"),
				quality: gated("quality"),
				output_format: gated("output_format"),
				background: gated("background"),
				style: gated("style"),
				moderation: gated("moderation"),
				watermark: gated("watermark"),
				n: text("n"),
				enabled: flag("enabled"),
				announceToAgent: flag("announceToAgent")
			};
		}, [props.edit, props.resetField]);
		if (!state.exposed) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
			className: settings_card_module_css_default.card,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: settings_card_module_css_default.header,
				"aria-expanded": open,
				"aria-label": `${t(open ? "collapse" : "expand")}: ${title}`,
				onClick: () => {
					setOpen(!open);
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: settings_card_module_css_default.headText,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: settings_card_module_css_default.name,
						children: title
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: settings_card_module_css_default.description,
						children: t("cardDescription")
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Chevron, { className: open ? settings_card_module_css_default.chevronOpen : settings_card_module_css_default.chevron })]
			}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: settings_card_module_css_default.body,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.notExposed,
					role: "status",
					children: t("notExposed")
				})
			}) : null]
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
			className: settings_card_module_css_default.card,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: settings_card_module_css_default.header,
				"aria-expanded": open,
				"aria-label": `${t(open ? "collapse" : "expand")}: ${title}`,
				onClick: () => {
					setOpen(!open);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: settings_card_module_css_default.headText,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: settings_card_module_css_default.name,
							children: title
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: settings_card_module_css_default.description,
							children: t("cardDescription")
						})]
					}),
					state.dirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: settings_card_module_css_default.pending,
						children: t("unsaved")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Chevron, { className: open ? settings_card_module_css_default.chevronOpen : settings_card_module_css_default.chevron })
				]
			}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: settings_card_module_css_default.body,
				children: [
					!state.writable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: settings_card_module_css_default.readOnly,
						role: "status",
						children: t("readOnly")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-apikey",
						label: t("fieldApiKey"),
						hint: keySet ? t("apiKeySet") : t("fieldApiKeyHelp"),
						placeholder: "sk-…",
						secret: true,
						...fieldProps,
						...state.apiKey,
						overridden: false,
						onEdit: handlers.apiKey.onEdit,
						onReset: handlers.apiKey.onReset,
						clearLabel: t("apiKeyClear"),
						onClear: handlers.apiKey.onClear,
						canClear: keySet
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-apiurl",
						label: t("fieldApiUrl"),
						hint: t("fieldApiUrlHelp"),
						placeholder: "https://api.ephone.ai/v1",
						...fieldProps,
						...state.apiUrl,
						onEdit: handlers.apiUrl.onEdit,
						onReset: handlers.apiUrl.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-model",
						label: t("fieldModel"),
						hint: t("fieldModelHelp"),
						placeholder: "gpt-image-2",
						...fieldProps,
						...state.model,
						onEdit: handlers.model.onEdit,
						onReset: handlers.model.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-size",
						label: t("fieldSize"),
						hint: t("fieldSizeHelp"),
						placeholder: "auto",
						comboOptions: SIZE_OPTIONS,
						...fieldProps,
						...state.size,
						onEdit: handlers.size.onEdit,
						onReset: handlers.size.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-quality",
						label: t("fieldQuality"),
						hint: state.quality_enabled.text === "true" ? t("fieldQualityHelp") : t("fieldGatedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.quality,
						checked: state.quality_enabled.text === "true",
						onChecked: handlers.quality.onChecked,
						...fieldProps,
						...state.quality,
						locked: state.quality_enabled.text !== "true",
						onEdit: handlers.quality.onEdit,
						onReset: handlers.quality.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-output-format",
						label: t("fieldOutputFormat"),
						hint: state.output_format_enabled.text === "true" ? t("fieldOutputFormatHelp") : t("fieldUnsupportedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.output_format,
						checked: state.output_format_enabled.text === "true",
						onChecked: handlers.output_format.onChecked,
						...fieldProps,
						...state.output_format,
						locked: state.output_format_enabled.text !== "true",
						onEdit: handlers.output_format.onEdit,
						onReset: handlers.output_format.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-background",
						label: t("fieldBackground"),
						hint: state.background_enabled.text === "true" ? t("fieldBackgroundHelp") : t("fieldGatedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.background,
						checked: state.background_enabled.text === "true",
						onChecked: handlers.background.onChecked,
						...fieldProps,
						...state.background,
						locked: state.background_enabled.text !== "true",
						onEdit: handlers.background.onEdit,
						onReset: handlers.background.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-style",
						label: t("fieldStyle"),
						hint: state.style_enabled.text === "true" ? t("fieldStyleHelp") : t("fieldUnsupportedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.style,
						checked: state.style_enabled.text === "true",
						onChecked: handlers.style.onChecked,
						...fieldProps,
						...state.style,
						locked: state.style_enabled.text !== "true",
						onEdit: handlers.style.onEdit,
						onReset: handlers.style.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-moderation",
						label: t("fieldModeration"),
						hint: state.moderation_enabled.text === "true" ? t("fieldModerationHelp") : t("fieldGatedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.moderation,
						checked: state.moderation_enabled.text === "true",
						onChecked: handlers.moderation.onChecked,
						...fieldProps,
						...state.moderation,
						locked: state.moderation_enabled.text !== "true",
						onEdit: handlers.moderation.onEdit,
						onReset: handlers.moderation.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-watermark",
						label: t("fieldWatermark"),
						hint: state.watermark_enabled.text === "true" ? t("fieldWatermarkHelp") : t("fieldUnsupportedHint"),
						placeholder: t("fieldOptionalPlaceholder"),
						comboOptions: ENUM_OPTIONS.watermark,
						checked: state.watermark_enabled.text === "true",
						onChecked: handlers.watermark.onChecked,
						...fieldProps,
						...state.watermark,
						locked: state.watermark_enabled.text !== "true",
						onEdit: handlers.watermark.onEdit,
						onReset: handlers.watermark.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
						id: "dsh-imagegen-settings-count",
						label: t("fieldCount"),
						hint: t("fieldCountHelp"),
						placeholder: "1",
						...fieldProps,
						...state.n,
						onEdit: handlers.n.onEdit,
						onReset: handlers.n.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BooleanField, {
						id: "dsh-imagegen-settings-enabled",
						label: t("fieldEnabled"),
						hint: t("fieldEnabledHelp"),
						inheritLabel: t("inherit"),
						onLabel: t("on"),
						offLabel: t("off"),
						...fieldProps,
						...state.enabled,
						onEdit: handlers.enabled.onEdit,
						onReset: handlers.enabled.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BooleanField, {
						id: "dsh-imagegen-settings-announce",
						label: t("fieldAnnounce"),
						hint: t("fieldAnnounceHelp"),
						inheritLabel: t("inherit"),
						onLabel: t("on"),
						offLabel: t("off"),
						...fieldProps,
						...state.announceToAgent,
						onEdit: handlers.announceToAgent.onEdit,
						onReset: handlers.announceToAgent.onReset
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: settings_card_module_css_default.footer,
						children: [
							state.failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_card_module_css_default.failed,
								role: "status",
								children: t("failed")
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: settings_card_module_css_default.discard,
								disabled: !state.dirty || state.saving,
								onClick: props.discard,
								children: t("discard")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: settings_card_module_css_default.save,
								disabled: blocked,
								onClick: props.save,
								children: t(!state.saving ? "save" : "saving")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StorageSection, {
						t,
						fetchFn: maintenance.fetchFn
					})
				]
			}) : null]
		});
	}
	/**
	* A staged value field; `secret` renders a password control and
	* `comboOptions` renders a self-drawn editable combo (input + option panel
	* styled as part of the card — the native datalist popup looked detached
	* from the card). Suggestions are hints only: any typed value is kept,
	* the panel filters by substring, and the current draft is marked.
	* Memoized: with stable handlers + primitive props it re-renders only when
	* its own draft changed, not when a sibling field was edited.
	*/
	const ValueField = (0, react.memo)(function ValueField(props) {
		const [open, setOpen] = (0, react.useState)(false);
		const [focusIndex, setFocusIndex] = (0, react.useState)(0);
		const comboRef = (0, react.useRef)(null);
		(0, react.useEffect)(() => {
			if (!open) return;
			const onDown = (event) => {
				if (event.target instanceof Node && comboRef.current?.contains(event.target) === false) setOpen(false);
			};
			const onKey = (event) => {
				if (event.key === "Escape") setOpen(false);
			};
			document.addEventListener("pointerdown", onDown);
			document.addEventListener("keydown", onKey);
			return () => {
				document.removeEventListener("pointerdown", onDown);
				document.removeEventListener("keydown", onKey);
			};
		}, [open]);
		const needle = props.text.trim().toLowerCase();
		const exactMatch = props.comboOptions !== void 0 && props.comboOptions.includes(props.text.trim());
		const matches = props.comboOptions !== void 0 ? exactMatch ? props.comboOptions : props.comboOptions.filter((option) => option.toLowerCase().includes(needle)) : [];
		(0, react.useEffect)(() => {
			setFocusIndex(0);
		}, [needle]);
		const combo = props.comboOptions !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: settings_card_module_css_default.combo,
			ref: comboRef,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					id: props.id,
					className: props.invalid ? settings_card_module_css_default.comboInputInvalid : settings_card_module_css_default.comboInput,
					type: "text",
					autoComplete: "off",
					role: "combobox",
					"aria-expanded": open,
					"aria-controls": `${props.id}-options`,
					"aria-activedescendant": open && matches[focusIndex] !== void 0 ? `${props.id}-option-${focusIndex}` : void 0,
					...props.invalid ? { "aria-invalid": true } : {},
					value: props.text,
					placeholder: props.placeholder ?? "",
					disabled: props.disabled || props.locked === true,
					onChange: (event) => {
						props.onEdit(event.target.value);
					},
					onClick: () => {
						if (!props.disabled && props.locked !== true && !open) setOpen(true);
					},
					onFocus: () => {
						if (!props.disabled && props.locked !== true && props.text.trim() !== "") setOpen(true);
					},
					onKeyDown: (event) => {
						if (event.key === "ArrowDown") {
							event.preventDefault();
							setOpen(true);
							setFocusIndex(Math.min(focusIndex + 1, Math.max(matches.length - 1, 0)));
						} else if (event.key === "ArrowUp") {
							event.preventDefault();
							setOpen(true);
							setFocusIndex(Math.max(focusIndex - 1, 0));
						} else if (event.key === "Enter" && open && matches[focusIndex] !== void 0) {
							event.preventDefault();
							props.onEdit(matches[focusIndex]);
							setOpen(false);
						}
					}
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: settings_card_module_css_default.comboToggle,
					"aria-label": props.comboAriaLabel,
					"aria-expanded": open,
					disabled: props.disabled || props.locked === true,
					onClick: () => {
						setOpen(!open);
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Chevron, {})
				}),
				open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: settings_card_module_css_default.comboPanel,
					id: `${props.id}-options`,
					role: "listbox",
					children: matches.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: settings_card_module_css_default.comboEmpty,
						children: props.comboEmptyLabel
					}) : matches.map((option, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						id: `${props.id}-option-${index}`,
						role: "option",
						"aria-selected": option === props.text.trim(),
						className: option === props.text.trim() ? `${settings_card_module_css_default.comboOption} ${settings_card_module_css_default.comboOptionSelected}` : settings_card_module_css_default.comboOption,
						onMouseEnter: () => {
							setFocusIndex(index);
						},
						onMouseDown: (event) => {
							event.preventDefault();
						},
						onClick: () => {
							props.onEdit(option);
							setOpen(false);
						},
						children: option
					}, option))
				}) : null
			]
		}) : null;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: settings_card_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: settings_card_module_css_default.head,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
							className: settings_card_module_css_default.label,
							htmlFor: props.id,
							children: props.label
						}),
						props.overridden ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: settings_card_module_css_default.badges,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: settings_card_module_css_default.badge,
								children: props.overriddenLabel
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: settings_card_module_css_default.reset,
								disabled: props.disabled,
								onClick: props.onReset,
								children: props.resetLabel
							})]
						}) : null,
						props.secret === true && props.canClear === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: settings_card_module_css_default.reset,
							disabled: props.disabled,
							onClick: props.onClear,
							children: props.clearLabel ?? props.resetLabel
						}) : null
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: settings_card_module_css_default.comboRow,
					children: [props.checked !== void 0 && props.onChecked !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: settings_card_module_css_default.enableCheck,
						"aria-label": props.label,
						checked: props.checked,
						disabled: props.disabled,
						onChange: (event) => {
							props.onChecked(event.target.checked);
						}
					}) : null, combo ?? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						id: props.id,
						className: props.invalid ? settings_card_module_css_default.inputInvalid : settings_card_module_css_default.input,
						type: props.secret === true ? "password" : "text",
						autoComplete: props.secret === true ? "off" : void 0,
						...props.invalid ? { "aria-invalid": true } : {},
						value: props.text,
						placeholder: props.placeholder ?? "",
						disabled: props.disabled || props.locked === true,
						onChange: (event) => {
							props.onEdit(event.target.value);
						}
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: props.invalid ? settings_card_module_css_default.invalid : settings_card_module_css_default.hint,
					children: props.invalid ? props.invalidLabel : props.hint
				})
			]
		});
	});
	/** A staged boolean field: 继承 / 开 / 关. Memoized like ValueField. */
	const BooleanField = (0, react.memo)(function BooleanField(props) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: settings_card_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: settings_card_module_css_default.head,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
						className: settings_card_module_css_default.label,
						htmlFor: props.id,
						children: props.label
					}), props.overridden ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: settings_card_module_css_default.badges,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: settings_card_module_css_default.badge,
							children: props.overriddenLabel
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: settings_card_module_css_default.reset,
							disabled: props.disabled,
							onClick: props.onReset,
							children: props.resetLabel
						})]
					}) : null]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
					id: props.id,
					className: settings_card_module_css_default.select,
					value: props.text,
					disabled: props.disabled,
					onChange: (event) => {
						props.onEdit(event.target.value);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "",
							children: props.inheritLabel
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "true",
							children: props.onLabel
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "false",
							children: props.offLabel
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: settings_card_module_css_default.hint,
					children: props.hint
				})
			]
		});
	});
	//#endregion
	//#region src/client/settings-scope.ts
	/**
	* Browser-side settings scope for the plugin's `dsh-imagegen` entry.
	*
	* The plugin used to serve its own namespace over a loopback HTTP bridge
	* (`/api/dsh-tool-imagegen/settings/{describe,mutate}`) because the older
	* client's settings scope refused every third-party namespace. That is no
	* longer the case: the current client exposes the platform's own configuration
	* forms through the `configForms` service, which owns the transport, revision
	* fencing, conflict detection, schema validation and secret redaction.
	*
	* This module is a thin adapter: it binds `configForms.get(namespace)` — the
	* same object the shipped settings pages consume — onto the small structural
	* face the plugin's own `CardForm` is written against, and it derives the
	* "a key is configured" flag from the shared mirror. `ConfigForm`'s own
	* snapshot deliberately does NOT carry the `secrets` sidecar, so that flag can
	* only be read from `configForms.describe()`.
	*
	* Types are declared locally rather than imported from
	* `@deepseek-ai/dsh-client-store`: the platform no longer ships type
	* declarations, and the plugin's build is transpile-only, so a local structural
	* face is both honest and sufficient.
	*/
	/** Field path this plugin stores its API key under. */
	const API_KEY_FIELD = "apiKey";
	/**
	* Read one namespace row out of a mirror snapshot. Prefers the mirror's own
	* `namespace()` helper and falls back to scanning the snapshot, so a mirror
	* that stops shipping the helper degrades instead of throwing.
	* @param mirror - the shared settings mirror.
	* @param namespace - the entry id to look up.
	* @returns the row, or undefined while the namespace is not served.
	*/
	function namespaceRow(mirror, namespace) {
		try {
			const direct = mirror.namespace?.(namespace);
			if (direct !== void 0) return direct;
		} catch {}
		return mirror.getSnapshot().view?.namespaces?.find((row) => row.ns === namespace);
	}
	/**
	* Whether one field of a namespace currently holds a stored secret. The Host
	* strips `role('secret')` values from every response and reports only presence,
	* so this sidecar — not the section value — is the card's evidence.
	* @param mirror - the shared settings mirror.
	* @param namespace - the entry id to inspect.
	* @param field - the top-level field name to test.
	* @returns true when the Host reports a stored value at that path.
	*/
	function secretIsSet(mirror, namespace, field) {
		const secrets = namespaceRow(mirror, namespace)?.secrets;
		if (!Array.isArray(secrets)) return false;
		return secrets.some((secret) => secret.set === true && secret.path?.join(".") === field);
	}
	/**
	* A scope for a deployment that composed no configuration-form service. The
	* card renders its "not offered here" state instead of controls, and every
	* write is a refusal — a missing optional service must never take the GUI down.
	* @returns a permanently unavailable scope.
	*/
	function unavailableScope() {
		const store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)({
			status: "unavailable",
			value: void 0,
			base: void 0,
			user: void 0,
			revision: void 0,
			writable: false,
			mode: "memory"
		});
		const keySet = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(false);
		return {
			getSnapshot: () => store.getSnapshot(),
			subscribe: (listener) => store.subscribe(listener),
			set: () => Promise.resolve(false),
			unset: () => Promise.resolve(false),
			load: () => Promise.resolve(),
			getKeySetSnapshot: () => keySet.getSnapshot(),
			subscribeKeySet: (listener) => keySet.subscribe(listener),
			dispose: () => {}
		};
	}
	/**
	* Bind the plugin's settings scope onto the platform's configuration-form
	* service.
	* @param forms - the client's `configForms` service.
	* @param namespace - the plugin's profile entry id (`dsh-imagegen`).
	* @returns the bound scope; `unavailable` until (or unless) the Host serves the
	*   namespace, which the card renders as "current environment does not offer
	*   this setting" rather than as an error.
	*/
	function bindImageGenScope(forms, namespace) {
		const scope = forms.get(namespace);
		const mirror = forms.describe();
		const keySet = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(secretIsSet(mirror, namespace, API_KEY_FIELD));
		const syncKeySet = () => {
			const next = secretIsSet(mirror, namespace, API_KEY_FIELD);
			if (keySet.getSnapshot() !== next) keySet.set(next);
		};
		const unsubscribeMirror = mirror.subscribe(syncKeySet);
		mirror.load().then(syncKeySet, syncKeySet);
		return {
			getSnapshot: () => scope.getSnapshot(),
			subscribe: (listener) => scope.subscribe(listener),
			set: (field, value) => scope.set(field, value),
			unset: (field) => scope.unset(field),
			load: () => mirror.load().then(syncKeySet, syncKeySet),
			getKeySetSnapshot: () => keySet.getSnapshot(),
			subscribeKeySet: (listener) => keySet.subscribe(listener),
			dispose: () => {
				unsubscribeMirror();
			}
		};
	}
	//#endregion
	//#region /0cssm:src/client/generate-image-view.module.css.js
	const css$1 = "/**\n * dsh-tool-imagegen inline conversation view. Mirrors the platform tool-row\n * chrome so generated images read as a sibling of the bash/read/search rows,\n * riding the dsh --dsw-* tokens.\n */\n\n.dsh-tig_root_lw9tw4 {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-3);\n  overflow: hidden;\n}\n\n.dsh-tig_head_lw9tw4 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  height: 40px;\n  padding: 0 14px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n}\n\n.dsh-tig_title_lw9tw4 {\n  color: var(--dsw-alias-label-secondary);\n  flex: none;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 24px;\n}\n\n.dsh-tig_meta_lw9tw4 {\n  color: var(--dsw-alias-label-tertiary);\n  flex: auto;\n  min-width: 0;\n  font-size: 12px;\n  line-height: 24px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n\n.dsh-tig_state_lw9tw4 {\n  color: var(--dsw-alias-state-error-primary);\n  flex: none;\n  font-size: 12px;\n  line-height: 24px;\n}\n\n.dsh-tig_body_lw9tw4 {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 14px;\n}\n\n.dsh-tig_image_lw9tw4 {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.dsh-tig_frame_lw9tw4 {\n  position: relative;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-layer-2);\n  overflow: hidden;\n}\n\n.dsh-tig_img_lw9tw4 {\n  display: block;\n  max-width: 100%;\n  max-height: 480px;\n  margin: 0 auto;\n}\n\n/* Action cluster (view / download / open) over the image corner, revealed on\n   hover or focus like the platform's own image overlays. */\n.dsh-tig_actions_lw9tw4 {\n  position: absolute;\n  right: 10px;\n  bottom: 10px;\n  display: flex;\n  gap: 6px;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n\n.dsh-tig_frame_lw9tw4:hover .dsh-tig_actions_lw9tw4,\n.dsh-tig_frame_lw9tw4:focus-within .dsh-tig_actions_lw9tw4 {\n  opacity: 1;\n}\n\n.dsh-tig_action_lw9tw4 {\n  padding: 4px 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-3) 86%, transparent);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  text-decoration: none;\n  cursor: pointer;\n  font-family: inherit;\n}\n\n.dsh-tig_action_lw9tw4:hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-border-l1);\n}\n\n.dsh-tig_action_lw9tw4:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n\n/* Fullscreen image viewer overlay. Fixed + portaled to `document.dsh-tig_body_lw9tw4` by the\n   component (see FullscreenViewer): an in-place fixed layer inside the\n   transcript's process disclosure can be trapped by an ancestor's containing\n   block, which is what made 全屏查看 look like a dead button. The z-index is\n   deliberately far above the platform's floating layers (its elevation\n   overlays sit at 1100) so no shipped surface can cover an open viewer. */\n.dsh-tig_viewer_lw9tw4 {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgb(0 0 0 / 72%);\n}\n\n.dsh-tig_viewerImg_lw9tw4 {\n  max-width: 92vw;\n  max-height: 92vh;\n  border-radius: 8px;\n  box-shadow: 0 12px 48px rgb(0 0 0 / 55%);\n}\n\n.dsh-tig_viewerClose_lw9tw4 {\n  position: absolute;\n  top: 14px;\n  right: 18px;\n  width: 36px;\n  height: 36px;\n  border: 1px solid rgb(255 255 255 / 28%);\n  border-radius: 50%;\n  background: rgb(0 0 0 / 45%);\n  color: var(--dsw-alias-label-primary, #fff);\n  font-size: 16px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.dsh-tig_viewerClose_lw9tw4:hover {\n  background: rgb(0 0 0 / 65%);\n}\n\n.dsh-tig_caption_lw9tw4 {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.dsh-tig_captionLine_lw9tw4 {\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n\n.dsh-tig_captionPrompt_lw9tw4 {\n  color: var(--dsw-alias-label-secondary);\n}\n\n/* Prompt caption row: the one-line preview plus the 展开提示词 / 收起提示词\n   toggle, so the full prompt stays reachable without crowding the card. */\n.dsh-tig_promptRow_lw9tw4 {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  min-width: 0;\n}\n\n.dsh-tig_promptRow_lw9tw4 .dsh-tig_captionPrompt_lw9tw4 {\n  flex: 1;\n  min-width: 0;\n}\n\n/* Expanded: the same line wraps to the complete prompt. */\n.dsh-tig_promptRow_lw9tw4[data-expanded='true'] .dsh-tig_captionPrompt_lw9tw4 {\n  white-space: normal;\n  overflow: visible;\n  word-break: break-word;\n}\n\n.dsh-tig_promptToggle_lw9tw4 {\n  flex: none;\n  margin: 0;\n  padding: 0;\n  border: none;\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: inherit;\n  font-size: 12px;\n  line-height: 1.5;\n  white-space: nowrap;\n  cursor: pointer;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n\n.dsh-tig_promptToggle_lw9tw4:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dsh-tig_actionError_lw9tw4 {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.dsh-tig_editReady_lw9tw4 {\n  color: var(--dsw-alias-state-success-primary);\n}\n\n/* --- running / loading / error states ---------------------------------------- */\n\n.dsh-tig_running_lw9tw4 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 40px;\n  padding: 10px 14px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dsh-tig_spinner_lw9tw4 {\n  flex: none;\n  width: 14px;\n  height: 14px;\n  border: 2px solid var(--dsw-alias-border-l2);\n  border-top-color: var(--dsw-alias-label-tertiary);\n  border-radius: 50%;\n  animation: dsh-tool-imagegen-spin 0.8s linear infinite;\n}\n\n@keyframes dsh-tool-imagegen-spin {\n  to { transform: rotate(360deg); }\n}\n\n.dsh-tig_loading_lw9tw4 {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 120px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 20px;\n}\n\n.dsh-tig_loadFailed_lw9tw4 {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 120px;\n  padding: 0 14px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 12px;\n  line-height: 20px;\n  text-align: center;\n}\n\n/* The Turn-tail picture card (GeneratedTurnTail): rendered by ui-chat beneath a\n   completed Turn's closing prose and OUTSIDE its collapsible tool group, so a\n   generated picture reads as part of the answer. It stacks the pictures of\n   every settled generate_image call of that Turn. */\n.dsh-tig_turnTail_lw9tw4 {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-top: 10px;\n  min-width: 0;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dsh-tig_spinner_lw9tw4 {\n    animation: none;\n  }\n}\n";
	const tagId$1 = "@local/dsh-tool-imagegen/src/client/generate-image-view.module.css";
	if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
		const tag = document.createElement("style");
		tag.dataset.pluginCss = tagId$1;
		tag.textContent = css$1;
		document.head.appendChild(tag);
	}
	var generate_image_view_module_css_default = {
		"root": "dsh-tig_root_lw9tw4",
		"head": "dsh-tig_head_lw9tw4",
		"title": "dsh-tig_title_lw9tw4",
		"meta": "dsh-tig_meta_lw9tw4",
		"state": "dsh-tig_state_lw9tw4",
		"body": "dsh-tig_body_lw9tw4",
		"image": "dsh-tig_image_lw9tw4",
		"frame": "dsh-tig_frame_lw9tw4",
		"img": "dsh-tig_img_lw9tw4",
		"actions": "dsh-tig_actions_lw9tw4",
		"action": "dsh-tig_action_lw9tw4",
		"viewer": "dsh-tig_viewer_lw9tw4",
		"viewerImg": "dsh-tig_viewerImg_lw9tw4",
		"viewerClose": "dsh-tig_viewerClose_lw9tw4",
		"caption": "dsh-tig_caption_lw9tw4",
		"captionLine": "dsh-tig_captionLine_lw9tw4",
		"captionPrompt": "dsh-tig_captionPrompt_lw9tw4",
		"promptRow": "dsh-tig_promptRow_lw9tw4",
		"promptToggle": "dsh-tig_promptToggle_lw9tw4",
		"actionError": "dsh-tig_actionError_lw9tw4",
		"editReady": "dsh-tig_editReady_lw9tw4",
		"running": "dsh-tig_running_lw9tw4",
		"spinner": "dsh-tig_spinner_lw9tw4",
		"loading": "dsh-tig_loading_lw9tw4",
		"loadFailed": "dsh-tig_loadFailed_lw9tw4",
		"turnTail": "dsh-tig_turnTail_lw9tw4"
	};
	//#endregion
	//#region src/client/GenerateImageView.tsx
	/**
	* The inline conversation view for the `generate_image` tool, registered as the
	* keyed `tool.call.toolview` entry for that tool name. Because the entry is
	* keyed, it REPLACES the generic tool row for generate_image calls — so this
	* view must cover running, settled, and error states itself.
	*
	* How the pictures reach the browser: the tool result carries the platform's
	* OWN `image` blocks, so this view resolves them through the session-authorized
	* `loadImage` loader the slot owner hands every atomic tool view
	* (`ToolCallOwnerProps.loadImage`) — never through a plugin route of its own.
	* That is the same path the shipped `read_image` card takes, and it is what
	* makes the picture durable across reloads.
	*
	* Display style: the shipped tool-card chrome (header row + padded body, image
	* capped at 480px tall and centered in a full-width frame, hover actions pinned
	* to the frame's bottom-right corner, meta/prompt caption lines underneath).
	* The frame keeps the full body width so the action cluster always has room —
	* a hugging frame left the bottom-right buttons cramped for tall portrait
	* images.
	*
	* The current DSH chat (default "compact" transcript view) folds a closed
	* turn's tool calls into a process disclosure that starts collapsed. That is
	* why the pictures ALSO render at the Turn tail, outside the group, through
	* {@link GeneratedTurnTail} — this card covers the open Turn (where the group
	* is still in the flow) and the per-call actions.
	*/
	/**
	* Resolve one durable attachment to a browser URL through the loader the slot
	* owner supplies. The loader is synchronous in some builds and returns a
	* promise in others; both are accepted, and a `null`/`undefined` result is
	* reported as a failure rather than rendering a broken `<img>`.
	* @param loadImage - the session-authorized loader from the owner props.
	* @param attachment - the durable reference to resolve.
	* @returns the displayable URL.
	*/
	async function resolveImageUrl(loadImage, attachment) {
		const url = await loadImage(attachment);
		if (typeof url !== "string" || url === "") throw new Error("图片地址不可用（会话未授权该附件）");
		return url;
	}
	/** The attachment reference one metadata record describes. */
	function attachmentOf(image) {
		return {
			attachmentId: image.attachmentId,
			mediaType: image.mediaType,
			bytes: image.bytes,
			width: image.width,
			height: image.height,
			...image.name === void 0 ? {} : { name: image.name }
		};
	}
	/** Text blocks in the settled content (used as the error/summary envelope). */
	function textBlocks(content) {
		return content.filter((block) => block !== null && typeof block === "object" && "type" in block && block.type === "text" && typeof block.text === "string").map((block) => block.text);
	}
	/**
	* Read the durable `image` attachment references off the settled content, in
	* block order. These are the platform's own blocks (the tool renders them), so
	* the loader the slot owner supplies can resolve every one of them.
	*/
	function imageAttachments(content) {
		const refs = [];
		for (const block of content) {
			if (block === null || typeof block !== "object" || !("type" in block) || block.type !== "image") continue;
			const ref = block.attachment;
			if (ref === null || typeof ref !== "object") continue;
			refs.push(ref);
		}
		return refs;
	}
	/**
	* Read the settled content array off a tool-call block. The transcript hands
	* the raw lifecycle form `{ name, argsRaw, content }` for settled calls, but
	* some surfaces deliver the nested form `{ kind, call, result: { content } }` —
	* accept both so the view never throws on an unexpected shape (a throw would
	* abdicate the keyed entry and fall back to the generic folded tool row).
	*/
	function settledContentOf(block) {
		if (block === null || typeof block !== "object") return void 0;
		const candidate = block;
		if (Array.isArray(candidate.content)) return candidate.content;
		if (candidate.result !== null && typeof candidate.result === "object") {
			const result = candidate.result;
			if (Array.isArray(result.content)) return result.content;
		}
	}
	/**
	* Read the metadata the tool persisted for this call (`tool/result.data.meta`)
	* off either block form. Absent metadata is not an error: the pictures come
	* from the content's `image` blocks, so the view falls back to the manifest
	* route for the captions and work-dir handles.
	*/
	function settledMetaOf(block) {
		if (block === null || typeof block !== "object") return void 0;
		const direct = generatedImagesMeta(block.meta);
		if (direct !== void 0) return direct;
		const result = block.result;
		if (result === null || typeof result !== "object") return void 0;
		return generatedImagesMeta(result.meta);
	}
	/** Read the call id off either block form (the manifest route key). */
	function callIdOf(block) {
		if (block === null || typeof block !== "object") return void 0;
		const candidate = block;
		if (typeof candidate.callId === "string" && candidate.callId !== "") return candidate.callId;
		const call = candidate.call;
		if (call !== null && typeof call === "object") {
			const id = call.callId ?? call.id;
			if (typeof id === "string" && id !== "") return id;
		}
	}
	/** Read the isError flag off either block form (false when absent). */
	function settledErrorOf(block) {
		if (block === null || typeof block !== "object") return false;
		const candidate = block;
		if (candidate.isError === true) return true;
		if (candidate.result !== null && typeof candidate.result === "object") return candidate.result.isError === true;
		return false;
	}
	/** Parse the running call's argsRaw (either block form) for a readable prompt. */
	function promptFromArgs(block) {
		if (block === null || typeof block !== "object") return void 0;
		const candidate = block;
		let argsRaw = candidate.argsRaw;
		if (typeof argsRaw !== "string" && candidate.call !== null && typeof candidate.call === "object") argsRaw = candidate.call.argsRaw;
		if (typeof argsRaw !== "string" || argsRaw === "") return void 0;
		try {
			const parsed = JSON.parse(argsRaw);
			return typeof parsed.prompt === "string" && parsed.prompt !== "" ? parsed.prompt : void 0;
		} catch {
			return;
		}
	}
	/**
	* Render the generate_image call inline.
	* @param props - the tool call's owner share, the locale seat, and the bridge faces.
	* @returns the inline card.
	*/
	function GenerateImageView(props) {
		const { t, block } = props;
		const rootRef = (0, react.useRef)(null);
		const content = settledContentOf(block);
		const settled = content !== void 0;
		const attachments = settled ? imageAttachments(content) : [];
		const isError = settledErrorOf(block);
		const callId = callIdOf(block);
		const [meta, setMeta] = (0, react.useState)(() => settledMetaOf(block));
		(0, react.useEffect)(() => {
			const persisted = settledMetaOf(block);
			if (persisted !== void 0) {
				setMeta(persisted);
				return;
			}
			if (callId === void 0 || attachments.length === 0) return;
			let alive = true;
			props.loadImagesMeta(callId).then((loaded) => {
				if (alive && loaded !== void 0) setMeta(loaded);
			}).catch(() => {});
			return () => {
				alive = false;
			};
		}, [
			block,
			callId,
			attachments.length,
			props.loadImagesMeta
		]);
		const [viewing, setViewing] = (0, react.useState)(void 0);
		const runningPrompt = settled ? void 0 : promptFromArgs(block);
		const captionMeta = () => {
			const parts = [];
			if (meta !== void 0 && meta.model !== "") parts.push(meta.model);
			if (meta !== void 0 && meta.size !== "") parts.push(meta.size);
			return parts.join(" · ");
		};
		if (!settled) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: generate_image_view_module_css_default.root,
			ref: rootRef,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: generate_image_view_module_css_default.head,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: generate_image_view_module_css_default.title,
					children: t("toolviewTitle")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: generate_image_view_module_css_default.meta,
					children: runningPrompt ?? ""
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: generate_image_view_module_css_default.running,
				role: "status",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: generate_image_view_module_css_default.spinner,
					"aria-hidden": true
				}), t("toolviewRunning")]
			})]
		});
		if (attachments.length === 0) {
			const envelope = textBlocks(content).join("\n");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: generate_image_view_module_css_default.root,
				ref: rootRef,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: generate_image_view_module_css_default.head,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: generate_image_view_module_css_default.title,
						children: t("toolviewTitle")
					}), isError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: generate_image_view_module_css_default.state,
						children: t("toolviewFailed")
					}) : null]
				}), envelope !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: generate_image_view_module_css_default.running,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: generate_image_view_module_css_default.captionPrompt,
						children: envelope
					})
				}) : null]
			});
		}
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: generate_image_view_module_css_default.root,
			ref: rootRef,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: generate_image_view_module_css_default.head,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: generate_image_view_module_css_default.title,
							children: t("toolviewTitle")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: generate_image_view_module_css_default.meta,
							children: [attachments.length > 1 ? `${attachments.length} · ` : "", captionMeta()]
						}),
						isError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: generate_image_view_module_css_default.state,
							children: t("toolviewFailed")
						}) : null
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: generate_image_view_module_css_default.body,
					children: attachments.map((attachment, index) => {
						const record = meta?.images.find((image) => image.attachmentId === attachment.attachmentId);
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ImageCard, {
							attachment,
							record,
							prompt: meta?.prompt ?? "",
							callId,
							loadImage: props.loadImage,
							openLocally: props.openLocally,
							stageEdit: props.stageEdit,
							loadEditBytes: props.loadEditBytes,
							onView: (url, name) => setViewing({
								url,
								name
							}),
							t: props.t,
							index
						}, attachment.attachmentId ?? `generated-${index}`);
					})
				}),
				viewing !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FullscreenViewer, {
					url: viewing.url,
					name: viewing.name,
					onClose: () => setViewing(void 0)
				}) : null
			]
		});
	}
	/**
	* Fullscreen image overlay: dark backdrop, Esc / backdrop-click closes.
	*
	* Rendered through a PORTAL into `document.body` rather than in place. The
	* transcript nests this card inside the turn's process disclosure and a
	* scroll container, both of which are exactly the situations where an inline
	* `position: fixed` overlay can end up inside an ancestor stacking/containing
	* block and never paint above the page — which is why 全屏查看 appeared to do
	* nothing. Mounting at the document root sidesteps every ancestor's
	* transform/filter/overflow, and the explicit z-index clears the platform's
	* own floating layers (`--dsw-elevation-*` overlays sit at 1100).
	*/
	function FullscreenViewer(props) {
		const { url, name, onClose } = props;
		(0, react.useEffect)(() => {
			const onKey = (event) => {
				if (event.key === "Escape") onClose();
			};
			window.addEventListener("keydown", onKey);
			const previousOverflow = document.body.style.overflow;
			document.body.style.overflow = "hidden";
			return () => {
				window.removeEventListener("keydown", onKey);
				document.body.style.overflow = previousOverflow;
			};
		}, [onClose]);
		if (typeof document === "undefined") return null;
		return (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: generate_image_view_module_css_default.viewer,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": name,
			onClick: onClose,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: generate_image_view_module_css_default.viewerClose,
				"aria-label": "close",
				onClick: onClose,
				children: "✕"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				className: generate_image_view_module_css_default.viewerImg,
				src: url,
				alt: name,
				onClick: (event) => event.stopPropagation()
			})]
		}), document.body);
	}
	/** A usable file name for one generated image (metadata name or fallback). */
	function fileNameOf(record, attachment, index) {
		const name = record?.name ?? attachment.name;
		if (typeof name === "string" && name !== "") return name;
		const extension = (() => {
			switch (attachment.mediaType) {
				case "image/jpeg": return "jpg";
				case "image/webp": return "webp";
				case "image/gif": return "gif";
				default: return "png";
			}
		})();
		return `generated-${index + 1}.${extension}`;
	}
	/**
	* One generated image: resolve its URL through the session-authorized loader,
	* then render the frame + caption and the hover action cluster.
	*/
	function ImageCard(props) {
		const { attachment, record, prompt, callId, loadImage, openLocally, stageEdit, loadEditBytes, onView, t, index } = props;
		const [url, setUrl] = (0, react.useState)(void 0);
		const [failed, setFailed] = (0, react.useState)(void 0);
		const [openState, setOpenState] = (0, react.useState)("idle");
		const [openError, setOpenError] = (0, react.useState)(void 0);
		const [editState, setEditState] = (0, react.useState)("idle");
		const [editError, setEditError] = (0, react.useState)(void 0);
		const promptRef = (0, react.useRef)(null);
		const [promptOpen, setPromptOpen] = (0, react.useState)(false);
		const [promptClipped, setPromptClipped] = (0, react.useState)(false);
		(0, react.useLayoutEffect)(() => {
			const el = promptRef.current;
			if (el === null) return;
			const measure = () => {
				setPromptClipped(el.scrollWidth > el.clientWidth + 1);
			};
			measure();
			if (typeof ResizeObserver === "undefined") return;
			const observer = new ResizeObserver(measure);
			observer.observe(el);
			return () => observer.disconnect();
		}, [prompt, promptOpen]);
		(0, react.useEffect)(() => {
			let alive = true;
			resolveImageUrl(loadImage, attachment).then((resolved) => {
				if (alive) setUrl(resolved);
			}).catch((error) => {
				if (!alive) return;
				setFailed(error instanceof Error ? error.message : String(error));
			});
			return () => {
				alive = false;
			};
		}, [loadImage, attachment]);
		const handleOpen = () => {
			if (openState === "opening") return;
			setOpenState("opening");
			setOpenError(void 0);
			openLocally(attachment).then(() => setOpenState("idle")).catch((error) => {
				setOpenState("failed");
				setOpenError(error instanceof Error ? error.message : String(error));
			});
		};
		const handleEdit = () => {
			if (editState === "staging") return;
			if (record === void 0 || callId === void 0) {
				setEditState("failed");
				setEditError(t("toolviewEditNoHandle"));
				return;
			}
			setEditState("staging");
			setEditError(void 0);
			loadEditBytes(record.attachmentId, callId).then(async (data) => {
				if (typeof data !== "string" || data === "") throw new Error(t("toolviewEditNoHandle"));
				await stageEdit({
					...record,
					data
				}, callId);
			}).then(() => setEditState("staged")).catch((error) => {
				setEditState("failed");
				setEditError(error instanceof Error ? error.message : String(error));
			});
		};
		const name = fileNameOf(record, attachment, index);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: generate_image_view_module_css_default.image,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: generate_image_view_module_css_default.frame,
				children: url !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					className: generate_image_view_module_css_default.img,
					src: url,
					alt: prompt,
					loading: "lazy"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: generate_image_view_module_css_default.actions,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: generate_image_view_module_css_default.action,
							onClick: () => onView(url, name),
							title: t("toolviewView"),
							children: t("toolviewView")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: generate_image_view_module_css_default.action,
							onClick: handleEdit,
							disabled: editState === "staging",
							title: t("toolviewEdit"),
							children: editState === "staging" ? t("toolviewEditing") : t("toolviewEdit")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
							className: generate_image_view_module_css_default.action,
							href: url,
							download: name,
							title: t("toolviewDownload"),
							children: t("toolviewDownload")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: generate_image_view_module_css_default.action,
							onClick: handleOpen,
							disabled: openState === "opening",
							title: t("toolviewOpen"),
							children: openState === "opening" ? t("toolviewOpening") : t("toolviewOpen")
						})
					]
				})] }) : failed !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: generate_image_view_module_css_default.loadFailed,
					role: "status",
					children: failed
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: generate_image_view_module_css_default.loading })
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: generate_image_view_module_css_default.caption,
				children: [
					prompt !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: generate_image_view_module_css_default.promptRow,
						"data-expanded": promptOpen ? "true" : void 0,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							ref: promptRef,
							className: `${generate_image_view_module_css_default.captionLine} ${generate_image_view_module_css_default.captionPrompt}`,
							children: prompt
						}), promptOpen || promptClipped ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: generate_image_view_module_css_default.promptToggle,
							"aria-expanded": promptOpen,
							title: promptOpen ? t("toolviewPromptCollapse") : t("toolviewPromptExpand"),
							onClick: () => setPromptOpen(!promptOpen),
							children: promptOpen ? t("toolviewPromptCollapse") : t("toolviewPromptExpand")
						}) : null]
					}) : null,
					editState === "staged" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: `${generate_image_view_module_css_default.captionLine} ${generate_image_view_module_css_default.editReady}`,
						children: t("toolviewEditReady")
					}) : null,
					editState === "failed" && editError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: `${generate_image_view_module_css_default.captionLine} ${generate_image_view_module_css_default.actionError}`,
						children: [
							t("toolviewEditFailed"),
							"：",
							editError
						]
					}) : null,
					openState === "failed" && openError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: `${generate_image_view_module_css_default.captionLine} ${generate_image_view_module_css_default.actionError}`,
						children: [
							t("toolviewOpenFailed"),
							"：",
							openError
						]
					}) : null
				]
			})]
		});
	}
	//#endregion
	//#region src/client/turn-definition.ts
	/**
	* Turn-level projection of the pictures a Turn generated, for the transcript
	* card registered in the `conversation.chat.turnTail` list seat.
	*
	* Why a Turn Definition and not just the toolview: the default ("compact")
	* transcript folds a closed Turn's tool calls into a process disclosure, so a
	* picture that lives only inside the `generate_image` tool card is hidden as
	* soon as the Turn ends. A Turn Definition publishes the settled result
	* against its Turn, and the Turn-tail seat renders it BENEATH the closing
	* prose and OUTSIDE that collapsible group — which is where the user expects a
	* generated picture to appear.
	*
	* The pictures are narrowed from the persisted result JSON (the `image` blocks
	* the tool rendered), exactly like the shipped `schedule_create` card narrows
	* its created task: Session-log replay reproduces the card with no Host
	* change and no presentation metadata. The call's own tool-group cell keeps
	* its keyed `tool.call.toolview` view, which is where the per-call actions
	* (本地打开 / 修改 / 全屏查看) live while the Turn is still open.
	*/
	/** Only a durable append-origin tool/result may settle a call in DSH 0.4. */
	function isAppendToolResult(event) {
		return event.type === "tool/result" && event.surfaceOp === "append";
	}
	/** The `kind` this definition publishes under (the Turn data key). */
	const GENERATED_IMAGES_KIND = "imagegen-generated";
	/**
	* Bounded runtime trace.
	*
	* A Definition that is registered but never matched is INDISTINGUISHABLE from
	* one that was never registered, and from one whose Turn data is not the map
	* the seat reads: all three leave the card returning null. These few lines
	* separate the cases at the source (the fold itself) rather than inferring it
	* from the seat.
	*/
	const trace = {
		match: 0,
		start: 0,
		update: 0
	};
	/** Record one fold step, within a small per-phase budget. */
	function traceStep(phase, detail) {
		const limit = phase === "match" ? 2 : 3;
		if (trace[phase] >= limit) return;
		trace[phase] += 1;
		console.info(`[dsh-tool-imagegen] definition ${phase}: ${detail}`);
	}
	/**
	* Block types whose attachment is one of OUR pictures. `image` is the platform
	* block the tool renders today; `generated-image` is the plugin's old private
	* block, still present in sessions written before that fix, so replaying an
	* older session still shows its pictures.
	*/
	const PICTURE_BLOCK_TYPES = /* @__PURE__ */ new Set(["image", "generated-image"]);
	/** Read a string field off an unknown record. */
	function stringField(value, key) {
		if (value === null || typeof value !== "object") return void 0;
		const field = value[key];
		return typeof field === "string" && field !== "" ? field : void 0;
	}
	/** Read a number field off an unknown record. */
	function numberField(value, key) {
		if (value === null || typeof value !== "object") return void 0;
		const field = value[key];
		return typeof field === "number" && Number.isFinite(field) ? field : void 0;
	}
	/**
	* Narrow one content array to the pictures it carries, in block order.
	* @param content - the settled result's content blocks.
	* @returns the pictures, empty when the call produced none.
	*/
	function picturesInContent(content) {
		if (!Array.isArray(content)) return [];
		const images = [];
		for (const block of content) {
			if (block === null || typeof block !== "object") continue;
			const type = block.type;
			if (typeof type !== "string" || !PICTURE_BLOCK_TYPES.has(type)) continue;
			const ref = block.attachment;
			const attachmentId = stringField(ref, "attachmentId");
			if (attachmentId === void 0) continue;
			images.push({
				attachmentId,
				mediaType: stringField(ref, "mediaType") ?? "image/png",
				...numberField(ref, "bytes") === void 0 ? {} : { bytes: numberField(ref, "bytes") },
				...numberField(ref, "width") === void 0 ? {} : { width: numberField(ref, "width") },
				...numberField(ref, "height") === void 0 ? {} : { height: numberField(ref, "height") },
				...stringField(ref, "name") === void 0 ? {} : { name: stringField(ref, "name") },
				index: images.length
			});
		}
		return images;
	}
	/** Read the call id a settled tool result belongs to. */
	function resultCallId(data) {
		const message = data?.message;
		return stringField(message, "toolCallId") ?? stringField(message?.source, "callId") ?? stringField(data, "callId");
	}
	/** Read the prompt off a call's raw arguments. */
	function promptOf(argsRaw) {
		if (typeof argsRaw !== "string" || argsRaw === "") return "";
		try {
			const parsed = JSON.parse(argsRaw);
			return typeof parsed.prompt === "string" ? parsed.prompt : "";
		} catch {
			return "";
		}
	}
	/**
	* Read the prompt off a call's arguments in either shape the platform logs:
	* a raw JSON string (top-level `tool/call`) or an already-parsed object
	* (`tool/ptc-dispatch`, whose `arguments` is the normalized logged object).
	*/
	function promptOfArgs(value) {
		if (typeof value === "string") return promptOf(value);
		if (value === null || typeof value !== "object") return "";
		const prompt = value.prompt;
		return typeof prompt === "string" ? prompt : "";
	}
	/**
	* Turn index of every top-level tool call seen so far, keyed by call id.
	*
	* A PTC sub-call event (`tool/ptc-dispatch`) carries no `turn` of its own —
	* only `rootCallId`, the top-level `tool/call` that ran the program. `match`
	* must name the Turn before the registry hands the event to `update`, so the
	* owning Turn is remembered here when the root `tool/call` is matched. Call ids
	* are unique per session and the map is bounded, so stale entries from older
	* Turns or sessions cannot collide.
	*/
	const ROOT_CALL_TURNS = /* @__PURE__ */ new Map();
	/** Cap on remembered root calls; the oldest entry is evicted first. */
	const ROOT_CALL_TURNS_LIMIT = 512;
	/** Remember which Turn owns one top-level tool call. */
	function rememberRootCallTurn(callId, turn) {
		ROOT_CALL_TURNS.delete(callId);
		ROOT_CALL_TURNS.set(callId, turn);
		while (ROOT_CALL_TURNS.size > ROOT_CALL_TURNS_LIMIT) {
			const oldest = ROOT_CALL_TURNS.keys().next();
			if (oldest.done === true) break;
			ROOT_CALL_TURNS.delete(oldest.value);
		}
	}
	/**
	* Fold one settled PTC sub-call into the Turn's picture list.
	*
	* PTC (`run_code` / programmatic tool calling) dispatches nested tools as
	* `tool/ptc-dispatch` events instead of a top-level `tool/call` +
	* `tool/result` pair. The event carries the sub-call id (`subCallId`, which is
	* also the id the plugin's manifest/byte routes are keyed by), the logged
	* arguments object and the settled content blocks — including the native
	* `image` blocks the tool returned. Nothing about the picture changes; only the
	* event type the projection has to read does.
	*/
	function foldPtcDispatch(state, event) {
		const data = event.data;
		if (stringField(data, "name") !== "generate_image") return state;
		if (data?.isError === true) return state;
		const callId = stringField(data, "subCallId");
		if (callId === void 0) return state;
		const images = picturesInContent(data?.content);
		if (images.length === 0) return state;
		const seq = typeof event.seq === "number" ? event.seq : 0;
		traceStep("update", `settled PTC call="${callId}" images=${images.length} turn=${state.turn}`);
		return {
			...state,
			calls: [...state.calls, {
				callId,
				seq,
				prompt: promptOfArgs(data.arguments),
				images
			}]
		};
	}
	/**
	* The Turn Definition. Registered with `ctx.uiConversation.events.register`;
	* its `kind` is the key the Turn-tail card reads through
	* `owner.turn.data.get(GENERATED_IMAGES_KIND)`.
	*
	* Only events that can change the projection are matched, so an unrelated
	* `tool/result` never schedules a fold step.
	*/
	const generatedImagesDefinition = {
		kind: GENERATED_IMAGES_KIND,
		/**
		* Claim the events that can change a Turn's picture set.
		* @param event - one session event.
		* @returns the Turn to fold into, or null to ignore the event.
		*/
		match(event) {
			const turn = numberField(event.data, "turn");
			if (event.type === "tool/ptc-dispatch") {
				const rootCallId = stringField(event.data, "rootCallId");
				if (rootCallId === void 0) return null;
				const owner = ROOT_CALL_TURNS.get(rootCallId);
				return owner === void 0 ? null : {
					id: String(owner),
					role: "update"
				};
			}
			if (turn === void 0) return null;
			if (event.type === "turn/start") {
				traceStep("match", `turn/start turn=${turn}`);
				return {
					id: String(turn),
					role: "start"
				};
			}
			if (event.type === "tool/call") {
				const callId = stringField(event.data, "callId");
				if (callId !== void 0) rememberRootCallTurn(callId, turn);
				return {
					id: String(turn),
					role: "update"
				};
			}
			if (isAppendToolResult(event)) return {
				id: String(turn),
				role: "update"
			};
			return null;
		},
		/**
		* Open a Turn's state. The registry guarantees `start` sees `turn/start`.
		* @param _context - the fold context (unused).
		* @param match - the opening match.
		* @returns the fresh Turn state.
		*/
		start(_context, match) {
			if (match.event.type !== "turn/start") throw new Error("imagegen-generated start requires turn/start");
			const turn = numberField(match.event.data, "turn") ?? 0;
			traceStep("start", `turn=${turn}`);
			return {
				turn,
				calls: [],
				callsByName: /* @__PURE__ */ new Map()
			};
		},
		/**
		* Fold one event into the Turn's state.
		* @param context - the fold context (its `state` is the previous value).
		* @param match - the matched event.
		* @returns the next state (the same object when nothing changed).
		*/
		update(context, match) {
			const state = context.state;
			if (match.event.type === "tool/ptc-dispatch") return foldPtcDispatch(state, match.event);
			if (match.event.type === "tool/call") {
				const callId = stringField(match.event.data, "callId");
				if (callId === void 0) return state;
				const callsByName = new Map(state.callsByName);
				callsByName.set(callId, {
					name: stringField(match.event.data, "name") ?? "",
					argsRaw: stringField(match.event.data, "arguments") ?? ""
				});
				return {
					...state,
					callsByName
				};
			}
			if (match.event.type !== "tool/result") return state;
			const data = match.event.data;
			const message = data?.message;
			if (message?.isError === true) return state;
			const callId = resultCallId(data);
			if (callId === void 0) return state;
			const images = picturesInContent(message?.content);
			if (images.length === 0) return state;
			const head = state.callsByName.get(callId);
			const seq = typeof match.event.seq === "number" ? match.event.seq : 0;
			traceStep("update", `settled call="${state.callsByName.get(callId)?.name ?? "?"}" images=${images.length} turn=${state.turn}`);
			return {
				...state,
				calls: [...state.calls, {
					callId,
					seq,
					prompt: promptOfArgs(head?.argsRaw),
					images
				}]
			};
		},
		/**
		* Publish the folded state as Turn data under this Definition's kind.
		*
		* DSH 0.4 requires a Conversation Definition to return its Location data
		* explicitly (a Definition's Context state is no longer published
		* automatically). Without this the Turn-tail card never sees its primary
		* `turn.data.get('imagegen-generated')` source and must read the whole
		* session log over the fallback route for every Turn.
		* @param context - the latest folded Context.
		* @param scope - Location hierarchy level being materialized.
		* @param previous - value from the preceding materialization.
		* @returns this Turn's data, the same value when unchanged, or null.
		*/
		buildLocationData(context, scope, previous) {
			const state = context.state;
			if (scope !== "turn" || state === void 0) return null;
			if (previous !== null && previous !== void 0 && previous.kind === "turn" && previous.turn === state.turn && previous.key === "imagegen-generated" && previous.value === state) return previous;
			return {
				kind: "turn",
				turn: state.turn,
				key: GENERATED_IMAGES_KIND,
				value: state
			};
		}
	};
	/**
	* The pictures one Turn produced, bounded by a sequence.
	*
	* The bound is the Turn's own end (not the closing Assistant text): a Turn
	* whose last text precedes a settlement still owns that settlement, and the
	* Turn-tail seat only exists for a completed Turn.
	* @param data - the folded Turn state.
	* @param seq - the bound sequence (settlements after it are excluded).
	* @returns the settled calls that produced pictures, in settlement order.
	*/
	function generatedCallsForClosing(data, seq) {
		if (data === void 0) return [];
		return data.calls.filter((call) => call.seq <= seq);
	}
	//#endregion
	//#region src/client/GeneratedTurnTail.tsx
	/**
	* The Turn-level generated-picture card, registered in ui-chat's
	* `conversation.chat.turnTail` list seat.
	*
	* Placement is the whole point: the default ("compact") transcript folds a
	* closed Turn's tool calls into a collapsible process group, so a picture that
	* lives only inside the `generate_image` tool card disappears from the reading
	* flow the moment the Turn ends. This seat renders BENEATH the Turn's closing
	* prose and OUTSIDE that group, so a generated picture reads as part of the
	* answer rather than as a detail of the tool call that produced it.
	*
	* The pictures come from the Turn data {@link generatedImagesDefinition}
	* folds out of the persisted session events, so the card reproduces itself on
	* Session-log replay. Bytes are read from this plugin's own route
	* ({@link generatedImageUrl}): the Turn tail is not an atomic tool view, so the
	* platform's session-authorized `loadImage` is not among its owner props.
	*/
	/**
	* Bounded runtime report for this seat. The failure mode it guards against is
	* silent: the Turn-tail seat renders every list entry for every Turn, and a
	* component that finds no folded data can only return null — indistinguishable
	* from "the entry was never registered" or "the Definition never folded".
	*
	* Reported PER TURN (capped), not once: the seat is called for every Turn in
	* the transcript, and the oldest loaded Turn often has no `turn/start` inside
	* the window, so sampling a single Turn would report `folded=none` even when
	* the fold works for the Turn that actually holds a picture.
	*/
	const seatReported = /* @__PURE__ */ new Set();
	/** Report one Turn's projection once, within a small budget. */
	function reportSeat(turn, sessionId, folded, bounded) {
		const index = turn?.turn;
		const label = typeof index === "number" ? String(index) : "unknown";
		if (seatReported.has(label) || seatReported.size >= 8) return;
		seatReported.add(label);
		console.info(`[dsh-tool-imagegen] turn-tail seat: turn=${label} session=${typeof sessionId === "string" && sessionId !== "" ? "present" : "missing"} folded=${folded === void 0 ? "none" : `${folded} call(s)`} bounded=${bounded}`);
	}
	/**
	* Contribute the Turn's generated pictures beneath its closing prose.
	*
	* Declines (returns null) for every Turn that produced no picture — the seat
	* is shared with the platform's other Turn-level artifacts, so a quiet Turn
	* must contribute nothing at all.
	* @param props - the closing Turn, the injected face, and localized copy.
	* @returns the picture rows, or null when the Turn generated none.
	*/
	function GeneratedTurnTail(props) {
		const { sessionId, turn } = props;
		const bound = (typeof turn?.end?.seq === "number" ? turn.end.seq : void 0) ?? (typeof props.seq === "number" ? props.seq : Number.POSITIVE_INFINITY);
		const data = turn?.data?.get?.(GENERATED_IMAGES_KIND);
		const folded = (0, react.useMemo)(() => generatedCallsForClosing(data, bound), [data, bound]);
		const turnIndex = turn?.turn;
		const loadTurnImages = props.loadTurnImages;
		const [remote, setRemote] = (0, react.useState)(void 0);
		(0, react.useEffect)(() => {
			if (folded.length > 0) return;
			if (typeof sessionId !== "string" || sessionId === "") return;
			if (typeof turnIndex !== "number") return;
			let alive = true;
			loadTurnImages().then((byTurn) => {
				if (alive) setRemote(byTurn[turnIndex]);
			}).catch(() => {});
			return () => {
				alive = false;
			};
		}, [
			folded.length,
			sessionId,
			turnIndex,
			loadTurnImages
		]);
		const calls = folded.length > 0 ? folded : remote ?? [];
		reportSeat(turn, sessionId, folded.length, calls.length);
		if (typeof sessionId !== "string" || sessionId === "") return null;
		if (calls.length === 0) return null;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GeneratedTurnPictures, {
			sessionId,
			calls,
			...props
		});
	}
	/**
	* Render the pictures of every settled call, with the same per-image actions
	* the tool card offers (全屏查看 / 修改 / 下载 / 本地打开).
	* @param props - the session, the Turn's settled calls, and the injected face.
	* @returns the picture rows.
	*/
	function GeneratedTurnPictures(props) {
		const { sessionId, calls, t } = props;
		const [metas, setMetas] = (0, react.useState)({});
		const [viewing, setViewing] = (0, react.useState)(void 0);
		const loadImagesMeta = props.loadImagesMeta;
		(0, react.useEffect)(() => {
			let alive = true;
			for (const call of calls) loadImagesMeta(call.callId).then((meta) => {
				if (!alive || meta === void 0) return;
				setMetas((previous) => ({
					...previous,
					[call.callId]: meta
				}));
			}).catch(() => {});
			return () => {
				alive = false;
			};
		}, [calls, loadImagesMeta]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: generate_image_view_module_css_default.turnTail,
			"data-imagegen-generated": "",
			children: [calls.map((call) => call.images.map((image) => {
				const meta = metas[call.callId];
				const record = meta?.images.find((entry) => entry.attachmentId === image.attachmentId);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ImageCard, {
					attachment: attachmentFor(image),
					record,
					prompt: meta?.prompt ?? call.prompt,
					callId: call.callId,
					loadImage: () => generatedImageUrl(sessionId, call.callId, image.index),
					openLocally: props.openLocally,
					stageEdit: props.stageEdit,
					loadEditBytes: props.loadEditBytes,
					onView: (url, name) => setViewing({
						url,
						name
					}),
					t,
					index: image.index
				}, `${call.callId}:${image.index}`);
			})), viewing !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FullscreenViewer, {
				url: viewing.url,
				name: viewing.name,
				onClose: () => setViewing(void 0)
			}) : null]
		});
	}
	/** The attachment reference one folded picture describes. */
	function attachmentFor(image) {
		return attachmentOf({
			attachmentId: image.attachmentId,
			mediaType: image.mediaType,
			bytes: image.bytes ?? 0,
			width: image.width ?? 0,
			height: image.height ?? 0,
			...image.name === void 0 ? {} : { name: image.name }
		});
	}
	//#endregion
	//#region /0cssm:src/client/uploaded-image-bubble.module.css.js
	const css = "/**\n * Faithful replica of the shipped user-message bubble chrome (captured from\n * the platform's MessageItem stylesheet), used by this plugin's shadowed\n * `user` node renderer. Registering the `user` key at a lower priority makes\n * this view render EVERY user message, so the rules must look native: same\n * row/stack/bubble tokens, same hover-revealed clock, same copy action.\n */\n\n.dsh-tig_userRow_x0891e {\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n  display: flex;\n}\n\n.dsh-tig_userStack_x0891e {\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n  min-width: 0;\n  max-width: min(525px, 82%);\n  display: flex;\n}\n\n.dsh-tig_bubble_x0891e {\n  background: var(--dsw-specific-bubble);\n  max-width: 100%;\n  color: var(--dsw-alias-label-primary);\n  border-radius: 22px;\n  padding: 10px 16px;\n  font-size: 16px;\n  line-height: 24px;\n}\n\n/* Decorated /name and @name tokens inside the bubble text. */\n.dsh-tig_refChip_x0891e {\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  vertical-align: baseline;\n  background: #6187d838;\n  border-radius: 6px;\n  margin: 0 2px;\n  padding: 0 8px;\n  font-size: 0.85em;\n  line-height: 1.6;\n  display: inline-block;\n}\n\n/* Hover actions column: clock (hover-revealed) + copy button. */\n.dsh-tig_actions_x0891e {\n  flex: none;\n  align-items: center;\n  gap: 10px;\n  height: 28px;\n  display: flex;\n}\n\n.dsh-tig_action_x0891e {\n  width: 28px;\n  height: 28px;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  background: 0 0;\n  border: none;\n  border-radius: 28px;\n  justify-content: center;\n  align-items: center;\n  padding: 6px;\n  display: inline-flex;\n}\n\n.dsh-tig_action_x0891e:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n/* Same hover-reveal as the shipped row (its selector targets its own scoped\n * classes; ours is scoped per build, so the rule is re-declared here). */\n.dsh-tig_timeStart_x0891e {\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  padding-right: 12px;\n  font-size: 14px;\n  line-height: 24px;\n  opacity: 0;\n  transition: opacity 80ms;\n}\n\n.dsh-tig_userRow_x0891e:hover .dsh-tig_timeStart_x0891e,\n.dsh-tig_userRow_x0891e:focus-within .dsh-tig_timeStart_x0891e {\n  opacity: 1;\n}\n\n/* Self-drawn reference-image strip (the attachment package's ImageGallery is\n * not exported by its client module, so images are rendered with plain <img>).\n * Aligned to the end, mirroring the shipped `align=\"end\"` gallery. */\n.dsh-tig_images_x0891e {\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 8px;\n  max-width: 100%;\n  display: flex;\n}\n\n/* One image (single): rendered large. */\n.dsh-tig_hero_x0891e {\n  cursor: zoom-in;\n  background: 0 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 16px;\n  max-width: min(340px, 100%);\n  margin: 0;\n  padding: 0;\n  display: block;\n  overflow: hidden;\n}\n\n/* Several images: rendered as 64px square tiles. */\n.dsh-tig_thumb_x0891e {\n  cursor: zoom-in;\n  background: 0 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  flex: none;\n  width: 64px;\n  height: 64px;\n  margin: 0;\n  padding: 0;\n  display: block;\n  overflow: hidden;\n}\n\n.dsh-tig_img_x0891e {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n/* Loading / failed state lines inside the image strip. */\n.dsh-tig_stateLine_x0891e {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 24px;\n}\n\n/* Fullscreen preview overlay (plugin-owned; the attachment lightbox is not\n * importable for the same reason as ImageGallery). Portaled to document.dsh-tig_body_x0891e\n * by the component, so the fixed layer is never trapped inside the\n * transcript's containing block; the z-index clears the platform's floating\n * layers (its elevation overlays sit at 1100). */\n.dsh-tig_lightbox_x0891e {\n  position: fixed;\n  z-index: 2147483000;\n  background: #000c;\n  justify-content: center;\n  align-items: center;\n  inset: 0;\n  display: flex;\n}\n\n.dsh-tig_lightboxImg_x0891e {\n  max-width: 92vw;\n  max-height: 92vh;\n  border-radius: 10px;\n  display: block;\n}\n\n.dsh-tig_lightboxClose_x0891e {\n  position: absolute;\n  top: 14px;\n  right: 18px;\n  width: 32px;\n  height: 32px;\n  color: #fffc;\n  cursor: pointer;\n  background: #0000;\n  border: none;\n  border-radius: 32px;\n  justify-content: center;\n  align-items: center;\n  font-size: 18px;\n  display: flex;\n}\n\n.dsh-tig_lightboxClose_x0891e:hover {\n  background: #ffffff26;\n}\n\n/* Fallback extra-block inspector (used only when the primitives package does\n   not ship JsonBlock in the running DSH build — see UploadedImageBubble.dsh-tig_tsx_x0891e). */\n.dsh-tig_jsonFallback_x0891e {\n  margin-top: 8px;\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dsh-tig_jsonFallback_x0891e > summary {\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n\n.dsh-tig_jsonFallbackBody_x0891e {\n  background: var(--dsw-alias-bg-layer-2);\n  max-height: 220px;\n  color: var(--dsw-alias-label-secondary);\n  border-radius: 6px;\n  margin: 6px 0 0;\n  padding: 8px 10px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 11px;\n  line-height: 16px;\n  overflow: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n";
	const tagId = "@local/dsh-tool-imagegen/src/client/uploaded-image-bubble.module.css";
	if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
		const tag = document.createElement("style");
		tag.dataset.pluginCss = tagId;
		tag.textContent = css;
		document.head.appendChild(tag);
	}
	var uploaded_image_bubble_module_css_default = {
		"userRow": "dsh-tig_userRow_x0891e",
		"userStack": "dsh-tig_userStack_x0891e",
		"bubble": "dsh-tig_bubble_x0891e",
		"refChip": "dsh-tig_refChip_x0891e",
		"actions": "dsh-tig_actions_x0891e",
		"action": "dsh-tig_action_x0891e",
		"timeStart": "dsh-tig_timeStart_x0891e",
		"images": "dsh-tig_images_x0891e",
		"hero": "dsh-tig_hero_x0891e",
		"thumb": "dsh-tig_thumb_x0891e",
		"img": "dsh-tig_img_x0891e",
		"stateLine": "dsh-tig_stateLine_x0891e",
		"body": "dsh-tig_body_x0891e",
		"lightbox": "dsh-tig_lightbox_x0891e",
		"lightboxImg": "dsh-tig_lightboxImg_x0891e",
		"lightboxClose": "dsh-tig_lightboxClose_x0891e",
		"tsx": "dsh-tig_tsx_x0891e",
		"jsonFallback": "dsh-tig_jsonFallback_x0891e",
		"jsonFallbackBody": "dsh-tig_jsonFallbackBody_x0891e"
	};
	//#endregion
	//#region src/client/UploadedImageBubble.tsx
	/**
	* The shadowed `user` node renderer, registered into `conversation.chat.node`
	* for key 'user' at priority -1 (the platform's UserMessageNodeView sits at
	* priority 0; the lowest priority wins, so every user message flows through
	* this view).
	*
	* It is a faithful replica of the shipped user bubble — same row/stack/bubble
	* chrome, same hover clock + copy actions — extended with this plugin's
	* `uploaded-image` blocks (text-model uploads): those render inline through
	* the plugin's own loopback attachment bridge (the platform's loadImage only
	* authorizes `image` blocks). The model-facing envelope text (prefixed with
	* UPLOAD_ENVELOPE_PREFIX) is filtered out of the bubble; the user sees the
	* picture and their own words.
	*
	* IMPORTANT: reference images are drawn with plain `<img>` elements resolved
	* through the load face — NOT through the attachment package's ImageGallery.
	* ImageGallery is an internal component of @deepseek-ai/dsh-client-ui-attachment
	* whose client module exports only { apply, inject }; importing it yields
	* `undefined` at runtime, which made this renderer crash with React error #130
	* on its very first message (the entry then abdicated and every user bubble
	* fell back to the shipped renderer, exposing the raw model-facing envelope).
	*
	* The same hazard applies to every primitive this file used to import by name:
	* DSH 2.0.10's @deepseek-ai/dsh-client-ui-primitives no longer exports
	* `MessageText`, so that import was `undefined` and reproduced exactly that
	* crash/abdication. All primitives now resolve through {@link primitive} with
	* inline fallbacks, and user text renders as plain text.
	*/
	/** Defensive primitive lookup: an absent export degrades to a fallback, never throws. */
	function primitive(name, fallback) {
		const value = _deepseek_ai_dsh_client_ui_primitives[name];
		return value === void 0 ? fallback : value;
	}
	/**
	* Resolve the first primitive name that this build actually ships. Icon exports
	* are renamed between releases without being part of a published contract —
	* `IconCopyOutline16` became `IconCopyOutlineRegular` — so each icon is looked
	* up under every name it has carried.
	* @param names - candidate export names, most recent first.
	* @param fallback - rendered when none of them exists.
	* @returns the first shipped component, or the fallback.
	*/
	function primitiveIcon(names, fallback) {
		for (const name of names) {
			const value = _deepseek_ai_dsh_client_ui_primitives[name];
			if (value !== void 0) return value;
		}
		return fallback;
	}
	/** Stand-in for an icon that this DSH build no longer ships. */
	function NoIcon() {
		return null;
	}
	/** Tooltip stand-in: render the labelled child unchanged. */
	function PassthroughTooltip(props) {
		return props.children ?? null;
	}
	/** Serialize one block for the fallback inspector without throwing on cycles. */
	function safeJson(value) {
		try {
			return JSON.stringify(value, null, 2) ?? "";
		} catch {
			return "[unserializable content block]";
		}
	}
	/** JsonBlock stand-in: same disclosure shape, no primitive dependency. */
	function PlainJsonBlock(props) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
			className: uploaded_image_bubble_module_css_default.jsonFallback,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: props.label }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				className: uploaded_image_bubble_module_css_default.jsonFallbackBody,
				children: safeJson(props.payload)
			})]
		});
	}
	/** Clipboard stand-in: the standard async API, reporting success like the primitive. */
	async function fallbackWriteClipboard(text) {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			return false;
		}
	}
	const IconCheckOutline16 = primitiveIcon(["IconCheckOutlineRegular", "IconCheckOutline16"], NoIcon);
	const IconCopyOutline16 = primitiveIcon(["IconCopyOutlineRegular", "IconCopyOutline16"], NoIcon);
	const Tooltip = primitive("Tooltip", PassthroughTooltip);
	const JsonBlock = primitive("JsonBlock", PlainJsonBlock);
	const writeClipboard = primitive("writeClipboard", fallbackWriteClipboard);
	/** Two-digit zero pad for the clock. */
	function pad2(n) {
		return n < 10 ? `0${n}` : String(n);
	}
	/**
	* Format a message time as a clock (same-day) or date + clock (older), with
	* the same calendar-day grouping as the shipped bubble.
	*/
	function formatClock(time, t) {
		if (time === void 0) return void 0;
		const date = new Date(time);
		if (Number.isNaN(date.getTime())) return void 0;
		const now = /* @__PURE__ */ new Date();
		const clock = `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
		if (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()) return clock;
		const params = {
			y: date.getFullYear(),
			m: date.getMonth() + 1,
			d: date.getDate()
		};
		return `${date.getFullYear() === now.getFullYear() ? t("clock.md", params) : t("clock.ymd", params)} ${clock}`;
	}
	/**
	* Display projection of reference forms in a user bubble — the shipped
	* `projectUserText` replication: plain-text `/name` / `@name` word-boundary
	* tokens decorate as chips, everything else stays plain text. Text renders as
	* plain React text (the shipped projection does the same); it must NOT depend
	* on a text primitive, whose name changed across DSH releases.
	*/
	function projectUserText(text) {
		const pattern = /(^|\s)([/@][\w-]+)(?=\s|$)/g;
		const parts = [];
		let cursor = 0;
		let match;
		while ((match = pattern.exec(text)) !== null) {
			const tokenStart = match.index + (match[1]?.length ?? 0);
			const label = match[2] ?? "";
			if (tokenStart > cursor) parts.push(text.slice(cursor, tokenStart));
			parts.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: uploaded_image_bubble_module_css_default.refChip,
				"data-ref-chip": label.startsWith("@") ? "subagent" : "skill",
				children: label
			}, tokenStart));
			cursor = tokenStart + label.length;
		}
		if (parts.length === 0) return text;
		if (cursor < text.length) parts.push(text.slice(cursor));
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: parts });
	}
	/** The hover copy action (shipped MessageIconActions replication, copy only). */
	function CopyAction({ text, t }) {
		const [copied, setCopied] = (0, react.useState)(false);
		const pending = (0, react.useRef)(false);
		const timer = (0, react.useRef)(null);
		const epoch = (0, react.useRef)(0);
		(0, react.useEffect)(() => () => {
			epoch.current += 1;
			pending.current = false;
			if (timer.current !== null) window.clearTimeout(timer.current);
		}, []);
		const onCopy = (0, react.useCallback)(() => {
			if (copied || pending.current) return;
			const generation = epoch.current;
			pending.current = true;
			writeClipboard(text).then((ok) => {
				if (generation !== epoch.current) return;
				pending.current = false;
				if (!ok) return;
				setCopied(true);
				timer.current = window.setTimeout(() => {
					timer.current = null;
					setCopied(false);
				}, 1e3);
			});
		}, [copied, text]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tooltip, {
			label: copied ? t("copied") : t("copy"),
			side: "bottom",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: uploaded_image_bubble_module_css_default.action,
				"aria-label": copied ? t("copied") : t("copy"),
				onClick: onCopy,
				children: copied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCheckOutline16, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopyOutline16, {})
			})
		});
	}
	/** Narrow one content block to a text block. */
	function isTextBlock(block) {
		return block !== null && typeof block === "object" && "type" in block && block.type === "text" && typeof block.text === "string";
	}
	/** Narrow one content block to a platform `image` block. */
	function isImageBlock(block) {
		return block !== null && typeof block === "object" && "type" in block && block.type === "image" && block.attachment !== void 0;
	}
	/** Narrow one content block to this plugin's uploaded-image block. */
	function isUploadedImageBlock(block) {
		return block !== null && typeof block === "object" && "type" in block && block.type === "uploaded-image" && block.attachment !== void 0;
	}
	/** A usable display name for one attachment (ref name or fallback). */
	function attachmentName(attachment) {
		if (typeof attachment.name === "string" && attachment.name !== "") return attachment.name;
		return typeof attachment.mediaType === "string" && attachment.mediaType === "image/gif" ? "image.gif" : "image.png";
	}
	/** Resolve one attachment and render it as an `<img>` (self-drawn gallery). */
	function BubbleImage(props) {
		const { attachment, load, tile, onView, t } = props;
		const [url, setUrl] = (0, react.useState)(void 0);
		const [failed, setFailed] = (0, react.useState)(void 0);
		(0, react.useEffect)(() => {
			let alive = true;
			load(attachment).then((resolved) => {
				if (alive) setUrl(resolved);
			}).catch((error) => {
				if (alive) setFailed(error instanceof Error ? error.message : String(error));
			});
			return () => {
				alive = false;
			};
		}, [load, attachment]);
		if (url !== void 0) {
			const name = attachmentName(attachment);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: tile ? uploaded_image_bubble_module_css_default.thumb : uploaded_image_bubble_module_css_default.hero,
				title: name,
				"aria-label": t("image.label"),
				onClick: () => onView(url, name),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					className: uploaded_image_bubble_module_css_default.img,
					src: url,
					alt: name,
					loading: "lazy"
				})
			});
		}
		if (failed !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
			className: uploaded_image_bubble_module_css_default.stateLine,
			role: "status",
			children: t("image.loadFailed")
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
			className: uploaded_image_bubble_module_css_default.stateLine,
			children: t("image.loading")
		});
	}
	/**
	* Fullscreen image overlay: dark backdrop, Esc / backdrop-click closes.
	*
	* Portaled to `document.body` for the same reason the generated-image viewer
	* is: the bubble sits inside the transcript's scroll container, where an
	* in-place `position: fixed` overlay can be trapped by an ancestor's stacking
	* or containing block and never appear above the page.
	*/
	function BubbleLightbox(props) {
		const { url, name, closeLabel, onClose } = props;
		(0, react.useEffect)(() => {
			const onKey = (event) => {
				if (event.key === "Escape") onClose();
			};
			window.addEventListener("keydown", onKey);
			const previousOverflow = document.body.style.overflow;
			document.body.style.overflow = "hidden";
			return () => {
				window.removeEventListener("keydown", onKey);
				document.body.style.overflow = previousOverflow;
			};
		}, [onClose]);
		if (typeof document === "undefined") return null;
		return (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: uploaded_image_bubble_module_css_default.lightbox,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": name,
			onClick: onClose,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: uploaded_image_bubble_module_css_default.lightboxClose,
				"aria-label": closeLabel,
				onClick: onClose,
				children: "✕"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				className: uploaded_image_bubble_module_css_default.lightboxImg,
				src: url,
				alt: name,
				onClick: (event) => event.stopPropagation()
			})]
		}), document.body);
	}
	/**
	* Render one user message: images (platform `image` + plugin `uploaded-image`)
	* above the text bubble, then the hover actions column.
	* @param props - the chat-node owner share, standard seats, and locale seat.
	* @returns the user bubble row.
	*/
	const UploadedImageBubble = (0, react.memo)(function UploadedImageBubble(props) {
		const { node, loadImage, t, sessionId } = props;
		const record = node !== null && typeof node === "object" ? node.data : void 0;
		const message = record !== null && typeof record === "object" ? record : void 0;
		const content = Array.isArray(message?.content) ? message.content : [];
		const time = message?.time;
		const [viewing, setViewing] = (0, react.useState)(void 0);
		const texts = [];
		const images = [];
		const rest = [];
		for (const block of content) {
			if (isTextBlock(block)) {
				if (block.text.startsWith("【dsh-imagegen】")) {
					const request = envelopeRequestText(block.text);
					if (request !== void 0) texts.push(request);
					continue;
				}
				texts.push(block.text);
				continue;
			}
			if (isImageBlock(block)) {
				images.push(block.attachment);
				continue;
			}
			if (isUploadedImageBlock(block)) {
				images.push(block.attachment);
				continue;
			}
			rest.push(block);
		}
		const text = texts.join("");
		const showBubble = text !== "" || rest.length > 0;
		const load = (0, react.useCallback)((attachment) => Promise.resolve(loadImage(attachment)).then((url) => {
			if (typeof url !== "string" || url === "") throw new Error("图片地址不可用（会话未授权该附件）");
			return url;
		}), [loadImage]);
		const clock = (0, react.useMemo)(() => formatClock(time, t), [time, t]);
		const truncated = (0, react.useCallback)((total) => t("json.truncated", { total }), [t]);
		const tile = images.length > 1;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: uploaded_image_bubble_module_css_default.userRow,
			"data-time-hover-root": true,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: uploaded_image_bubble_module_css_default.userStack,
					children: [images.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: uploaded_image_bubble_module_css_default.images,
						children: images.map((attachment, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BubbleImage, {
							attachment,
							load,
							tile,
							onView: (url, name) => setViewing({
								url,
								name
							}),
							t
						}, `${String(attachment.attachmentId)}:${index}`))
					}) : null, showBubble && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: uploaded_image_bubble_module_css_default.bubble,
						children: [projectUserText(text), rest.map((block, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(JsonBlock, {
							label: t("message.extraBlock"),
							payload: block,
							truncatedLabel: truncated
						}, index))]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: uploaded_image_bubble_module_css_default.actions,
					children: [clock !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: uploaded_image_bubble_module_css_default.timeStart,
						children: clock
					}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CopyAction, {
						text,
						t
					})]
				}),
				viewing !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BubbleLightbox, {
					url: viewing.url,
					name: viewing.name,
					closeLabel: t("image.closePreview"),
					onClose: () => setViewing(void 0)
				}) : null
			]
		});
	});
	//#endregion
	//#region src/client/pending-upload.ts
	const drafts = /* @__PURE__ */ new Map();
	const failures = /* @__PURE__ */ new Map();
	const draftListeners = /* @__PURE__ */ new Map();
	const failureListeners = /* @__PURE__ */ new Map();
	function notify(listeners, sessionId) {
		const set = listeners.get(sessionId);
		if (set === void 0) return;
		for (const listener of [...set]) listener();
	}
	/** The pending upload for one session, or undefined when none is held. */
	function getPending(sessionId) {
		return drafts.get(sessionId);
	}
	/** Replace (or clear, when undefined) the pending upload for one session. */
	function setPending(sessionId, draft) {
		if (draft === void 0) drafts.delete(sessionId);
		else drafts.set(sessionId, draft);
		notify(draftListeners, sessionId);
	}
	/** Record (or clear, when undefined) the send-time upload failure for one session. */
	function setPendingFailure(sessionId, message) {
		if (message === void 0) failures.delete(sessionId);
		else failures.set(sessionId, message);
		notify(failureListeners, sessionId);
	}
	//#endregion
	//#region src/client/index.ts
	/** Per-image byte cap for staging an edit reference (host maxImageBytes). */
	const MAX_EDIT_BYTES = 5242880;
	/** Locale namespace this plugin owns. */
	const NS = "dsh-imagegen";
	/**
	* Read one call's generated-images manifest from the plugin's loopback route.
	* A non-OK response degrades to an empty object so callers treat a missing
	* manifest as "no extra metadata" rather than an error.
	*/
	async function readManifest(fetchFn, sessionId, callId) {
		try {
			const response = await fetchFn(`${IMAGEGEN_IMAGES_API.path}?session=${encodeURIComponent(sessionId)}&call=${encodeURIComponent(callId)}`);
			if (response.ok !== true) return {};
			const body = await response.json();
			return body !== null && typeof body === "object" ? body : {};
		} catch {
			return {};
		}
	}
	/**
	* The plugin's profile entry id in the host composition. In the current DSH a
	* configurable entry is addressed by its loader entry id, so this is also the
	* settings namespace the card edits and the key it registers under.
	* Spelled here rather than imported: a client package must not import a host
	* package.
	*/
	const ENTRY_ID = "dsh-imagegen";
	/**
	* Required services (fiber inject waiting — the runtime must be up first).
	*
	* `uiConversation` is deliberately NOT listed: the Turn-level card's
	* registration is the only thing that needs it, and gating the WHOLE client
	* half on a service that may mount later would silently switch off the
	* settings card and the toolview too. It is acquired with a scoped
	* `ctx.inject(...)` below instead, so a late-arriving registry costs only the
	* Turn-level card.
	*/
	const inject = [
		"slots",
		"locale",
		"connection",
		"conversation",
		"configForms"
	];
	/**
	* Build marker, logged once at apply. It is the only way to tell from the
	* outside which client bundle a running page actually loaded: DSH can serve a
	* module bundle out of the browser's cache, so "the file on disk is new" does
	* not prove "the page is running it".
	*/
	const CLIENT_BUILD = "imagegen-client/2026-09-30-turn-tail";
	/**
	* Mount the settings card and the inline generated-image view.
	* @param ctx - client root context (services: slots, locale, connection,
	*   conversation, configForms).
	*/
	function apply(ctx) {
		ctx.effect(() => ctx.locale.register(NS, {
			zh,
			en
		}), "dsh-tool-imagegen: dictionaries");
		ctx.locale.bind(NS);
		const bridgeFetch = ctx.get("connection")?.isLoopback === true ? (input, init) => fetch(input, init) : () => {
			throw new Error("plugin bridge is loopback-only");
		};
		const forms = ctx.get("configForms");
		const scope = forms === void 0 ? unavailableScope() : bindImageGenScope(forms, ENTRY_ID);
		ctx.effect(() => {
			const disposers = [ctx.on("connection/reset", () => {
				scope.load();
			})];
			return () => {
				for (const dispose of disposers) dispose();
				scope.dispose();
			};
		}, "dsh-tool-imagegen: settings scope invalidation");
		try {
			const settingsCard = new ImageGenSettingsCardController(scope);
			ctx.effect(() => forms === void 0 ? () => {} : forms.whileServed([ENTRY_ID], () => ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
				name: "plugins.bundle.config",
				key: "@local/dsh-tool-imagegen",
				locale: NS,
				inject: () => ({
					...settingsCard.inject(),
					maintenance: { fetchFn: bridgeFetch }
				})
			}, ImageGenSettingsCard))), "dsh-tool-imagegen: settings page");
		} catch (error) {
			console.warn("[dsh-tool-imagegen] settings card registration failed:", error);
		}
		const makeFace = (sessionId) => ({
			openLocally: (attachment) => bridgeFetch(OPEN_API.path, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					sessionId,
					attachmentId: attachment.attachmentId
				})
			}).then(async (response) => {
				const body = await response.json();
				if (body.ok !== true) throw new Error(body.message !== void 0 && body.message !== "" ? body.message : "open failed");
			}),
			stageEdit: async (image) => {
				if (typeof image.data !== "string" || image.data === "") throw new Error("无法读取图片：缺少图片数据");
				if ((typeof image.bytes === "number" ? image.bytes : Number.POSITIVE_INFINITY) > MAX_EDIT_BYTES) throw new Error("图片超过 5MB 上限，无法作为修改参考");
				setPending(sessionId, {
					mediaType: typeof image.mediaType === "string" && image.mediaType !== "" ? image.mediaType : "image/png",
					data: image.data,
					name: typeof image.name === "string" && image.name !== "" ? image.name : "generated-image.png"
				});
				setPendingFailure(sessionId, void 0);
			},
			loadImagesMeta: async (callId) => {
				return generatedImagesMeta(await readManifest(bridgeFetch, sessionId, callId));
			},
			loadTurnImages: async () => {
				const response = await bridgeFetch(generatedTurnsUrl(sessionId));
				if (response.ok !== true) return {};
				const body = await response.json();
				if (!Array.isArray(body.turns)) return {};
				const byTurn = {};
				for (const entry of body.turns) {
					if (entry === null || typeof entry !== "object") continue;
					const record = entry;
					if (typeof record.turn !== "number" || !Array.isArray(record.calls)) continue;
					byTurn[record.turn] = record.calls;
				}
				return byTurn;
			},
			loadEditBytes: async (attachmentId, callId) => {
				const images = (await readManifest(bridgeFetch, sessionId, callId)).images;
				if (!Array.isArray(images)) return void 0;
				for (const entry of images) {
					if (entry === null || typeof entry !== "object") continue;
					const record = entry;
					if (record.attachmentId !== attachmentId) continue;
					if (typeof record.data === "string" && record.data !== "") return record.data;
				}
			}
		});
		try {
			ctx.slots.inject("tool.call.toolview", () => ctx.slots.register({
				name: "tool.call.toolview",
				key: "generate_image",
				locale: NS,
				inject: makeFace
			}, GenerateImageView));
		} catch (error) {
			console.warn("[dsh-tool-imagegen] toolview registration failed:", error);
		}
		const registerTurnCard = (registry) => {
			if (typeof registry.events?.register !== "function") throw new Error("uiConversation exposes no events.register");
			registry.events.register(generatedImagesDefinition);
			ctx.slots.inject("conversation.chat.turnTail", () => ctx.slots.register({
				name: "conversation.chat.turnTail",
				id: GENERATED_IMAGES_KIND,
				order: 30,
				locale: NS,
				inject: (sessionId) => makeFace(sessionId)
			}, GeneratedTurnTail));
		};
		try {
			const conversationService = ctx.get("uiConversation");
			if (conversationService !== void 0 && typeof conversationService.events?.register === "function") {
				registerTurnCard(conversationService);
				console.info(`[dsh-tool-imagegen] ${CLIENT_BUILD}: Turn-level card registered (registry already available)`);
			} else {
				const scopedInject = ctx.inject;
				if (typeof scopedInject === "function") {
					scopedInject.call(ctx, ["uiConversation"], (scoped) => {
						try {
							const late = scoped.get("uiConversation");
							registerTurnCard(late ?? {});
							console.info(`[dsh-tool-imagegen] ${CLIENT_BUILD}: Turn-level card registered (registry arrived late)`);
						} catch (error) {
							console.warn("[dsh-tool-imagegen] Turn-tail card registration failed:", error);
						}
					});
					console.info(`[dsh-tool-imagegen] ${CLIENT_BUILD}: waiting for the conversation event registry`);
				} else console.warn(`[dsh-tool-imagegen] ${CLIENT_BUILD}: no uiConversation service and no scoped inject; Turn-level card not registered`);
			}
		} catch (error) {
			console.warn("[dsh-tool-imagegen] Turn-tail card registration failed:", error);
		}
		console.info(`[dsh-tool-imagegen] ${CLIENT_BUILD}: apply complete`);
		try {
			const conversation = ctx.get("conversation");
			if (conversation !== void 0 && typeof conversation.sendSession === "function") {
				const originalSend = conversation.sendSession.bind(conversation);
				conversation.sendSession = (async (session, text, attachmentIds, mode, signal, accept) => {
					const sessionId = session?.sessionId;
					const draft = typeof sessionId === "string" && sessionId !== "" ? getPending(sessionId) : void 0;
					if (draft === void 0) return originalSend(session, text, attachmentIds, mode, signal, accept);
					let response;
					try {
						response = await bridgeFetch(UPLOAD_API.path, {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify({
								sessionId,
								mediaType: draft.mediaType,
								data: draft.data,
								name: draft.name,
								text
							}),
							...signal === void 0 ? {} : { signal }
						});
					} catch (error) {
						setPendingFailure(sessionId, error instanceof Error && error.message !== "" ? error.message : "upload bridge unreachable");
						throw error;
					}
					const body = await response.json();
					if (body.ok !== true) {
						const message = body.message !== void 0 && body.message !== "" ? body.message : "upload failed";
						setPendingFailure(sessionId, message);
						throw new Error(message);
					}
					setPending(sessionId, void 0);
					setPendingFailure(sessionId, void 0);
					accept?.();
					return { kind: "success" };
				});
			}
		} catch (error) {
			console.warn("[dsh-tool-imagegen] sendSession wrapper failed:", error);
		}
		try {
			ctx.slots.inject("conversation.chat.node", () => ctx.slots.register({
				name: "conversation.chat.node",
				key: "user",
				priority: -1,
				locale: NS
			}, UploadedImageBubble));
		} catch (error) {
			console.warn("[dsh-tool-imagegen] user bubble registration failed:", error);
		}
	}
	//#endregion
	exports.apply = apply;
	exports.inject = inject;
	
		return module.exports;
	}
});
