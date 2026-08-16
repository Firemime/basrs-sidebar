// ============================================================================
// Basic Right Sidebar（dsh-basic-right-sidebar）· 浏览器端（Client）
// ----------------------------------------------------------------------------
// 本文件是插件的浏览器半，通过 UMD 包装注册到 DSH 的 clientModules。
// 文件结构（自上而下）：
//   1. __bsrLoadTrajectoryModule()  内嵌的 DSH 官方轨迹视图（vendored 构建产物，
//      懒加载；与原生界面完全一致，无需改动系统源码）。二次开发一般不需要碰它。
//   2. createIconLibrary(React)     通用图标库（icons-lib）：原生图标优先，
//      无原生对应时注册自定义图标。新增图标见该函数头部的注释。
//   3. componentLibrary             可复用组件库（components-lib）：分区卡片、
//      下拉菜单、状态标签、任务列表、时间格式化等，供本插件各面板复用。
//   4. module.exports.apply(ctx)    插件主体：注册右侧边栏（details 槽）、
//      侧栏开关（header.utilities 槽）与设置卡片（settings.plugin.item 槽）；
//      内置 zh/en 双语字典。
//
// 顶栏工作区/会话面包屑由子插件 dsh-better-session-title 提供（本 bundle 的
// cordis.patch.yml 插入其插件行，package.json 声明依赖）。本插件不再注册
// conversation.session.header.actions 槽；「启用会话顶栏面包屑」设置通过
// window.__BASRS_SETTINGS__ + 'basrs:settings' 事件桥接给子插件（见
// bsrApplySettings）。顶栏「隐藏重复元素」的 CSS 对 .bst-crumbs 同样豁免。
//
// 设置持久化：官方设置线对命名空间有白名单，第三方命名空间不可用，因此本插件
// 通过宿主 HTTP 端点 GET/POST /bsrs-settings 读写 settings.json（见 index.js）。
//
// 扩展指南：新增面板 → 在 apply 的 panels 列表加一项并写对应渲染组件；
// 新增文案 → 在 BSR_ZH / BSR_EN 字典加 key（语言切换自动生效）；
// 新增图标 → 按 createIconLibrary 头部规则注册。
// ============================================================================
window.__ModuleLoader__.load({
	id: "dsh-basic-right-sidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let React = require("react");// ============ vendored ui-trajectory 原生构建产物（内嵌，懒加载；与 DSH 原生轨迹界面一致，零源码补丁） ============
var __bsrTrajectoryModule = null;
var __bsrTrajectoryLoaded = false;
function __bsrLoadTrajectoryModule() {
  if (__bsrTrajectoryLoaded) return __bsrTrajectoryModule;
  __bsrTrajectoryLoaded = true;
  try {
    __bsrTrajectoryModule = (function (require) {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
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
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
		let react = require("react");
		react = __toESM(react, 1);
		let react_dom = require("react-dom");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/duration-store.ts
		/**
		* Create the browser-wide trajectory duration preference source.
		* @returns a persisted source shared by every session view in one plugin lifecycle.
		*/
		function createTrajectoryDurationStore() {
			return (0, _deepseek_ai_dsh_client_runtime_client.createSnapshotStore)(false, { persist: { name: "dsh.trajectory.duration" } });
		}
		//#endregion
		//#region src/client/locales.ts
		/** `trajectory` namespace dictionaries (view tab label + toolbar strings). */
		/** Dictionary namespace owned by this plugin. */
		const NS = "trajectory";
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"view.trajectory": "轨迹",
			"toolbar.aria": "轨迹工具栏",
			"toolbar.duration": "Duration",
			"toolbar.useActualDuration": "Use actual duration",
			"toolbar.useEqualWidth": "Use equal-width operations",
			"toolbar.actualTime": "实际时间",
			"toolbar.turns": "Turns",
			"toolbar.expandTurns": "Expand turns",
			"toolbar.collapseTurns": "Collapse turns",
			"toolbar.calls": "Calls",
			"toolbar.expandCalls": "Expand calls",
			"toolbar.collapseCalls": "Collapse calls",
			"toolbar.search": "搜索轨迹",
			"toolbar.searchPlaceholder": "搜索"
		};
		/** English dictionary. */
		const en = {
			"view.trajectory": "Trajectory",
			"toolbar.aria": "Trajectory toolbar",
			"toolbar.duration": "Duration",
			"toolbar.useActualDuration": "Use actual duration",
			"toolbar.useEqualWidth": "Use equal-width operations",
			"toolbar.actualTime": "Actual time",
			"toolbar.turns": "Turns",
			"toolbar.expandTurns": "Expand turns",
			"toolbar.collapseTurns": "Collapse turns",
			"toolbar.calls": "Calls",
			"toolbar.expandCalls": "Expand calls",
			"toolbar.collapseCalls": "Collapse calls",
			"toolbar.search": "Search trajectory",
			"toolbar.searchPlaceholder": "Search"
		};
		//#endregion
		//#region src/client/trajectory-definition-common.ts
		/**
		* Wrap one contribution in the Engine-owned target envelope.
		*
		* @param context - Context that owns the contribution identity.
		* @param anchorSeq - Sequence used to order the contribution.
		* @param data - Trajectory-specific contribution payload.
		* @returns The contribution wrapped as a Trajectory view node.
		*/
		function trajectoryNode(context, anchorSeq, data) {
			return {
				key: context.key,
				kind: context.kind,
				id: context.id,
				target: "trajectory",
				anchorSeq,
				location: context.start?.location ?? { kind: "unresolved" },
				data
			};
		}
		//#endregion
		//#region src/client/trajectory-assistant-definition.ts
		function initialState(turn, step, startSeq, startTime, started) {
			return {
				turn,
				step,
				startSeq,
				startTime,
				started,
				sawChunk: false,
				blocks: [],
				firstVisibleSeq: void 0,
				firstVisibleTime: void 0,
				firstTokenTime: void 0,
				final: void 0,
				usage: void 0,
				retry: void 0,
				stepEnd: void 0
			};
		}
		function compactBlocks(blocks) {
			return blocks.filter((block) => block !== void 0);
		}
		function hasVisibleContent(blocks) {
			return blocks.some((block) => {
				if (block.kind === "tool-call") return false;
				if (block.kind === "text" || block.kind === "reasoning") return block.text.trim() !== "";
				return true;
			});
		}
		function hasInterruptionEvidence(blocks) {
			return blocks.some((block) => {
				if (block.kind === "text" || block.kind === "reasoning") return block.text.trim() !== "";
				return true;
			});
		}
		function addUsage$1(current, next) {
			return {
				inputTokens: (current?.inputTokens ?? 0) + next.inputTokens,
				outputTokens: (current?.outputTokens ?? 0) + next.outputTokens,
				...current?.cacheReadTokens === void 0 && next.cacheReadTokens === void 0 ? {} : { cacheReadTokens: (current?.cacheReadTokens ?? 0) + (next.cacheReadTokens ?? 0) },
				...current?.cacheWriteTokens === void 0 && next.cacheWriteTokens === void 0 ? {} : { cacheWriteTokens: (current?.cacheWriteTokens ?? 0) + (next.cacheWriteTokens ?? 0) },
				...current?.reasoningTokens === void 0 && next.reasoningTokens === void 0 ? {} : { reasoningTokens: (current?.reasoningTokens ?? 0) + (next.reasoningTokens ?? 0) }
			};
		}
		function updateChunk(state, match) {
			if (match.event.type !== "assistant/chunk") return state;
			const chunk = match.event.data.chunk;
			if (chunk.type === "usage") return {
				...state,
				sawChunk: true,
				usage: addUsage$1(state.usage, chunk.usage)
			};
			const blocks = [...state.blocks];
			switch (chunk.type) {
				case "block-start":
					blocks[chunk.index] = (0, _deepseek_ai_dsh_client_runtime_client.emptyAssistantBlock)(chunk.blockType);
					break;
				case "text-delta": {
					const previous = blocks[chunk.index];
					blocks[chunk.index] = {
						kind: "text",
						text: (previous?.kind === "text" ? previous.text : "") + chunk.text
					};
					break;
				}
				case "reasoning-delta": {
					const previous = blocks[chunk.index];
					blocks[chunk.index] = {
						kind: "reasoning",
						text: (previous?.kind === "reasoning" ? previous.text : "") + chunk.text
					};
					break;
				}
				case "tool-call-delta": {
					const previous = blocks[chunk.index];
					const base = previous?.kind === "tool-call" ? previous : {
						kind: "tool-call",
						callId: "",
						name: "",
						argsRaw: ""
					};
					blocks[chunk.index] = {
						kind: "tool-call",
						callId: base.callId || String(chunk.id),
						name: chunk.name ?? base.name,
						argsRaw: base.argsRaw + chunk.argumentsDelta
					};
					break;
				}
				case "block-end":
					blocks[chunk.index] = (0, _deepseek_ai_dsh_client_runtime_client.toAssistantBlock)(chunk.block);
					break;
				default: return {
					...state,
					sawChunk: true
				};
			}
			const visible = hasVisibleContent(compactBlocks(blocks));
			return {
				...state,
				sawChunk: true,
				blocks,
				...visible && state.firstVisibleSeq === void 0 ? {
					firstVisibleSeq: match.event.seq,
					firstVisibleTime: match.event.time
				} : {},
				...(0, _deepseek_ai_dsh_client_runtime_client.isTokenDelta)(chunk) && state.firstTokenTime === void 0 ? { firstTokenTime: match.event.time } : {}
			};
		}
		function closedBoundary(context) {
			if (context.state?.stepEnd?.event.type === "step/end") return context.state.stepEnd.event;
			const location = context.start?.location ?? context.matches.at(-1)?.location;
			if (location?.kind === "step" && location.step.status === "closed") return location.step.end;
			if ((location?.kind === "step" || location?.kind === "turn") && location.turn.status === "closed") return location.turn.end;
		}
		function fallbackState$1(context) {
			let state;
			for (const match of context.matches) {
				const event = match.event;
				if (event.type === "assistant/chunk") {
					state ??= initialState(event.data.turn, event.data.step, event.seq, event.time, false);
					state = updateChunk(state, match);
				} else if (event.type === "assistant/message") {
					state ??= initialState(event.data.turn, event.data.step, event.seq, event.time, false);
					state = {
						...state,
						blocks: (0, _deepseek_ai_dsh_client_runtime_client.toAssistantBlocks)(event.data.message.content),
						final: match,
						usage: state.usage ?? event.data.usage
					};
				} else if (event.type === "step/end" && state !== void 0) state = {
					...state,
					stepEnd: match
				};
			}
			return state;
		}
		function finalNode(state, context) {
			const final = state.final;
			if (final?.event.type === "assistant/message") {
				const event = final.event;
				return {
					kind: "assistant",
					seq: event.seq,
					messageId: event.data.message.id,
					time: event.time,
					turn: state.turn,
					step: state.step,
					blocks: (0, _deepseek_ai_dsh_client_runtime_client.toAssistantBlocks)(event.data.message.content),
					usage: event.data.usage,
					provenance: {
						provider: event.data.message.source.provider,
						model: event.data.message.source.model
					},
					timing: {
						stepStartTime: state.started ? state.startTime : null,
						firstTokenTime: state.firstTokenTime ?? null,
						completedTime: event.time
					}
				};
			}
			const boundary = closedBoundary(context);
			const blocks = compactBlocks(state.blocks);
			if (boundary === void 0 || !hasInterruptionEvidence(blocks)) return void 0;
			return {
				kind: "assistant",
				seq: boundary.seq - .9,
				time: boundary.time,
				turn: state.turn,
				step: state.step,
				blocks,
				interrupted: true
			};
		}
		function assistantRequest(state, node, boundary) {
			if (!state.started) return void 0;
			const status = node !== void 0 && node.interrupted !== true ? "complete" : state.retry !== void 0 || boundary !== void 0 ? "error" : "running";
			return {
				purpose: "assistant",
				startSeq: state.startSeq,
				turn: state.turn,
				step: state.step,
				startedAt: state.startTime,
				completedAt: node?.time ?? boundary?.time ?? null,
				status,
				...state.retry === void 0 ? {} : {
					error: state.retry.message,
					retry: state.retry.retry,
					...state.retry.maxRetries === void 0 ? {} : { maxRetries: state.retry.maxRetries },
					retryDelayMs: state.retry.delayMs
				},
				...node === void 0 || node.interrupted === true ? {} : {
					resultSeq: node.seq,
					...node.provenance === void 0 ? {} : { provenance: node.provenance }
				},
				...state.usage === void 0 ? {} : { usage: state.usage }
			};
		}
		/** Trajectory-owned Assistant streaming, settlement, and request lifecycle. */
		const trajectoryAssistantDefinition = {
			kind: "trajectory-assistant-step",
			target: "trajectory",
			match: (event) => {
				if (event.type === "step/start") return {
					id: `${event.data.turn}:${event.data.step}`,
					role: "start"
				};
				if (event.type === "assistant/chunk" || event.type === "assistant/message" || event.type === "llm/retry" || event.type === "step/end") return {
					id: `${event.data.turn}:${event.data.step}`,
					role: "update"
				};
				return null;
			},
			start: (_context, match) => {
				if (match.event.type !== "step/start") throw new Error("trajectory-assistant-step start requires step/start");
				return initialState(match.event.data.turn, match.event.data.step, match.event.seq, match.event.time, true);
			},
			update: (context, match) => {
				if (match.event.type === "assistant/chunk") return updateChunk(context.state, match);
				if (match.event.type === "assistant/message") return {
					...context.state,
					blocks: (0, _deepseek_ai_dsh_client_runtime_client.toAssistantBlocks)(match.event.data.message.content),
					final: match,
					usage: context.state.usage ?? match.event.data.usage
				};
				if (match.event.type === "step/end") return {
					...context.state,
					stepEnd: match
				};
				if (match.event.type !== "llm/retry") return context.state;
				const data = match.event.data;
				return {
					...initialState(context.state.turn, context.state.step, context.state.startSeq, context.state.startTime, true),
					firstTokenTime: context.state.firstTokenTime,
					usage: context.state.usage,
					retry: {
						message: (0, _deepseek_ai_dsh_client_runtime_client.displayFailureMessage)(data.failure),
						retry: data.retry,
						...data.mode === "normal" ? { maxRetries: data.maxRetries } : {},
						delayMs: data.delayMs
					}
				};
			},
			publication: (match) => {
				if (match.event.type === "step/start") return "none";
				if (match.event.type !== "assistant/chunk") return "immediate";
				const type = match.event.data.chunk.type;
				return type === "usage" || type === "finish" ? "none" : "animation-frame";
			},
			buildViewNode: (context) => {
				const state = context.state ?? fallbackState$1(context);
				if (state === void 0) return null;
				const node = finalNode(state, context);
				const boundary = closedBoundary(context);
				const partial = node === void 0 && boundary === void 0 && state.sawChunk ? {
					turn: state.turn,
					step: state.step,
					blocks: compactBlocks(state.blocks)
				} : null;
				const request = assistantRequest(state, node, boundary);
				if (node === void 0 && partial === null && request === void 0) return null;
				return trajectoryNode(context, state.startSeq, {
					kind: "assistant",
					...node === void 0 ? {} : { node },
					partial,
					...request === void 0 ? {} : { request }
				});
			}
		};
		const trajectoryTurnEndDefinition = {
			kind: "trajectory-turn-end",
			target: "trajectory",
			match: (event) => event.type === "turn/end" ? {
				id: String(event.seq),
				role: "start"
			} : null,
			start: (_context, match) => {
				if (match.event.type !== "turn/end") throw new Error("trajectory-turn-end start requires turn/end");
				const reason = match.event.data.reason;
				return {
					turn: match.event.data.turn,
					seq: match.event.seq,
					time: match.event.time,
					...reason.kind === "error" ? { error: (0, _deepseek_ai_dsh_client_runtime_client.displayFailureMessage)(reason.error) } : {}
				};
			},
			update: (context) => context.state,
			buildViewNode: (context) => context.state === void 0 ? null : trajectoryNode(context, context.state.seq, {
				kind: "turn-end",
				turn: context.state.turn,
				time: context.state.time,
				...context.state.error === void 0 ? {} : { error: context.state.error }
			})
		};
		/**
		* Register the Trajectory Assistant lifecycle.
		*
		* @param ctx - Plugin context receiving the Definitions.
		*/
		function registerTrajectoryAssistantDefinition(ctx) {
			ctx.conversationEvents.register(trajectoryAssistantDefinition);
			ctx.conversationEvents.register(trajectoryTurnEndDefinition);
		}
		//#endregion
		//#region src/client/trajectory-compaction-definition.ts
		function checkpointId(event) {
			if (event.type !== "user/message") return void 0;
			const source = event.data.source;
			return source.kind === "plugin" && source.plugin === "compact" && typeof source.compactionId === "string" && source.compactionId !== "" ? source.compactionId : void 0;
		}
		function eventCompactionId(event) {
			if (event.type !== "compaction/start" && event.type !== "compaction/summary" && event.type !== "compaction/end") return void 0;
			const value = event.data.compactionId;
			return typeof value === "string" && value !== "" ? value : void 0;
		}
		function requestFromState(state) {
			const start = state.start.event;
			if (start.type !== "compaction/start") return void 0;
			const summary = state.summary?.event;
			const end = state.end?.event;
			const checkpoint = state.checkpoint?.event;
			return {
				purpose: "compaction",
				startSeq: start.seq,
				turn: start.data.turn,
				step: 0,
				startedAt: start.time,
				completedAt: end?.type === "compaction/end" ? end.time : null,
				status: end?.type !== "compaction/end" ? "running" : end.data.error === void 0 ? "complete" : "error",
				...end?.type === "compaction/end" && end.data.error !== void 0 ? { error: end.data.error } : {},
				...summary?.type !== "compaction/summary" ? {} : {
					resultSeq: summary.seq,
					summary: summary.data.summary,
					...summary.data.rawOutput === void 0 ? {} : { rawOutput: summary.data.rawOutput },
					provenance: {
						provider: summary.data.provider,
						model: summary.data.model
					},
					requestConfig: {
						provider: summary.data.provider,
						model: summary.data.model,
						purpose: "compaction",
						...summary.data.maxTokens === void 0 ? {} : { maxTokens: summary.data.maxTokens }
					},
					...summary.data.usage === void 0 ? {} : { usage: summary.data.usage }
				},
				...checkpoint?.type === "user/message" ? { replacementSeq: checkpoint.seq } : {}
			};
		}
		const trajectoryCompactionDefinition = {
			kind: "trajectory-compaction",
			target: "trajectory",
			match: (event) => {
				const compactId = eventCompactionId(event);
				if (compactId !== void 0) return {
					id: compactId,
					role: event.type === "compaction/start" ? "start" : "update"
				};
				const checkpoint = checkpointId(event);
				return checkpoint === void 0 ? null : {
					id: checkpoint,
					role: "update"
				};
			},
			start: (_context, match) => {
				if (match.event.type !== "compaction/start") throw new Error("trajectory-compaction start requires compaction/start");
				return { start: match };
			},
			update: (context, match) => {
				if (match.event.type === "compaction/summary") return {
					...context.state,
					summary: match
				};
				if (match.event.type === "compaction/end") return {
					...context.state,
					end: match
				};
				return checkpointId(match.event) === void 0 ? context.state : {
					...context.state,
					checkpoint: match
				};
			},
			buildViewNode: (context) => {
				if (context.state === void 0) return null;
				const request = requestFromState(context.state);
				return request === void 0 ? null : trajectoryNode(context, request.startSeq, {
					kind: "compaction",
					request
				});
			}
		};
		const trajectorySessionEndDefinition = {
			kind: "trajectory-session-end",
			target: "trajectory",
			match: (event) => event.type === "session/end-seed" ? {
				id: String(event.seq),
				role: "start"
			} : null,
			start: (_context, match) => ({
				seq: match.event.seq,
				time: match.event.time
			}),
			update: (context) => context.state,
			buildViewNode: (context) => context.state === void 0 ? null : trajectoryNode(context, context.state.seq, {
				kind: "session-end",
				seq: context.state.seq,
				time: context.state.time
			})
		};
		/**
		* Register Trajectory compaction requests and session boundaries.
		*
		* @param ctx - Plugin context receiving the Definitions.
		*/
		function registerTrajectoryCompactionDefinitions(ctx) {
			ctx.conversationEvents.register(trajectoryCompactionDefinition);
			ctx.conversationEvents.register(trajectorySessionEndDefinition);
		}
		//#endregion
		//#region src/client/trajectory-message-definitions.ts
		function applySplice(previous, splice) {
			const pending = [...previous?.state.pending ?? []];
			const claimed = new Set(previous?.state.claimed ?? []);
			const removed = pending.splice(splice.start, splice.removedCount ?? 0, ...splice.inserted);
			for (const identity of splice.inserted) claimed.delete(identity.id);
			if (splice.outcome !== "canceled") for (const identity of removed) claimed.add(identity.id);
			return {
				pending,
				claimed
			};
		}
		const trajectoryInboxDefinition = {
			kind: "trajectory-inbox-next-step",
			match: (event) => event.type === "agent/inbox/spliced" && event.data.target === "next-step" ? {
				id: String(event.seq),
				role: "start"
			} : null,
			start: (_context, match, reader) => {
				if (match.event.type !== "agent/inbox/spliced") throw new Error("trajectory-inbox-next-step start requires agent/inbox/spliced");
				return applySplice(reader.previous("trajectory-inbox-next-step"), match.event.data);
			},
			update: (context) => context.state,
			publication: () => "none"
		};
		const trajectoryMessageDefinition = {
			kind: "trajectory-input-message",
			target: "trajectory",
			match: (event) => event.type === "user/message" ? {
				id: String(event.seq),
				role: "start"
			} : null,
			start: (_context, match, reader) => {
				if (match.event.type !== "user/message") throw new Error("trajectory-input-message start requires user/message");
				const event = match.event;
				if (event.data.source.kind !== "user") return {
					kind: "context",
					seq: event.seq,
					time: event.time,
					content: event.data.content,
					source: event.data.source,
					provenance: (0, _deepseek_ai_dsh_client_runtime_client.contextProvenance)(event.data.source),
					form: (0, _deepseek_ai_dsh_client_runtime_client.contextForm)(event.data.source)
				};
				return reader.previous("trajectory-inbox-next-step")?.state.claimed.has(String(event.data.id)) === true ? {
					kind: "steering",
					messageId: event.data.id,
					seq: event.seq,
					time: event.time,
					content: event.data.content,
					source: event.data.source
				} : {
					kind: "user",
					seq: event.seq,
					time: event.time,
					content: event.data.content,
					source: event.data.source
				};
			},
			update: (context) => context.state,
			buildViewNode: (context) => context.state === void 0 ? null : trajectoryNode(context, context.state.seq, {
				kind: "node",
				node: context.state
			})
		};
		/**
		* Register Trajectory-owned inbox classification and message records.
		*
		* @param ctx - Plugin context receiving the Definitions.
		*/
		function registerTrajectoryMessageDefinitions(ctx) {
			ctx.conversationEvents.register(trajectoryInboxDefinition);
			ctx.conversationEvents.register(trajectoryMessageDefinition);
		}
		//#endregion
		//#region src/client/trajectory-request-header-definition.ts
		function requestPrompt(match) {
			if (match.event.type !== "request/header") throw new Error("trajectory-request-header start requires request/header");
			const header = match.event.data.header;
			const tools = header.tools;
			return {
				config: header.config,
				system: header.system ?? "",
				tools: Array.isArray(tools) ? tools : []
			};
		}
		function promptChange(previous, prompt, match) {
			if (match.event.type !== "request/header") return void 0;
			if (previous === void 0 && match.event.data.reason !== "initial") return void 0;
			const systemChanged = previous !== void 0 && previous.system !== prompt.system;
			const toolsChanged = previous !== void 0 && JSON.stringify(previous.tools) !== JSON.stringify(prompt.tools);
			if (previous !== void 0 && !systemChanged && !toolsChanged) return void 0;
			return {
				seq: match.event.seq,
				time: match.event.time,
				kind: previous === void 0 ? "initial" : systemChanged && toolsChanged ? "system-and-tools" : systemChanged ? "system" : "tools",
				...previous === void 0 ? {} : { previous }
			};
		}
		const trajectoryRequestHeaderDefinition = {
			kind: "trajectory-request-header",
			target: "trajectory",
			match: (event) => event.type === "request/header" ? {
				id: String(event.seq),
				role: "start"
			} : null,
			start: (_context, match, reader) => {
				const prompt = requestPrompt(match);
				const previous = reader.previous("trajectory-request-header")?.state.prompt;
				const change = promptChange(previous, prompt, match);
				return {
					seq: match.event.seq,
					time: match.event.time,
					prompt,
					location: match.location,
					...change === void 0 ? {} : { change }
				};
			},
			update: (context) => context.state,
			buildViewNode: (context) => context.state === void 0 ? null : trajectoryNode(context, context.state.seq, {
				kind: "request-header",
				header: context.state
			})
		};
		/**
		* Register Trajectory request-header facts.
		*
		* @param ctx - Plugin context receiving the Definition.
		*/
		function registerTrajectoryRequestHeaderDefinition(ctx) {
			ctx.conversationEvents.register(trajectoryRequestHeaderDefinition);
		}
		//#endregion
		//#region src/client/trajectory-snapshot-builder.ts
		const EMPTY_LIST = [];
		/** Stable empty target used until a Session has assembled Trajectory records. */
		const EMPTY_TRAJECTORY_SNAPSHOT = {
			eventNodes: EMPTY_LIST,
			eventLocations: /* @__PURE__ */ new Map(),
			requests: EMPTY_LIST,
			callSchemas: /* @__PURE__ */ new Map(),
			partial: null,
			runningCalls: EMPTY_LIST
		};
		function stepKey(turn, step) {
			return `${turn}\u0000${step}`;
		}
		function headerStepKey(header) {
			const location = header.location;
			return location.kind === "step" ? stepKey(location.turn.turn, location.step.step) : void 0;
		}
		function headerFor(request, headersByStep, previous) {
			return headersByStep.get(stepKey(request.turn, request.step)) ?? (previous !== void 0 && previous.seq < request.startSeq ? previous : void 0);
		}
		function applyHeader(request, header, includeChange) {
			return header === void 0 ? request : {
				...request,
				prompt: header.prompt,
				requestConfig: header.prompt.config,
				...includeChange && header.change !== void 0 ? { promptChange: header.change } : {}
			};
		}
		function withRequestConfig(node, prompt) {
			return prompt === void 0 ? node : {
				...node,
				requestConfig: prompt.config
			};
		}
		function captureSchemas(block, toolsByName, output) {
			const name = "kind" in block ? block.call?.name : block.name;
			const schema = name === void 0 ? void 0 : toolsByName.get(name);
			if (schema !== void 0) output.set(block.callId, schema);
			for (const child of block.subCalls) captureSchemas(child, toolsByName, output);
		}
		function indexTools(tools) {
			return new Map(tools.map((tool) => [tool.name, tool]));
		}
		function interruptCompactions(requests, boundaries) {
			let nextRequest = 0;
			const runningCompactions = [];
			for (const boundary of boundaries) {
				while (nextRequest < requests.length) {
					const request = requests[nextRequest];
					if (request === void 0 || request.startSeq >= boundary.seq) break;
					if (request.purpose === "compaction" && request.status === "running") runningCompactions.push(nextRequest);
					nextRequest++;
				}
				let index = runningCompactions.pop();
				while (index !== void 0 && requests[index]?.status !== "running") index = runningCompactions.pop();
				if (index === void 0) continue;
				const request = requests[index];
				if (request?.purpose !== "compaction") continue;
				requests[index] = {
					...request,
					completedAt: boundary.time,
					status: "error",
					error: "Compaction was interrupted before completion."
				};
			}
		}
		function applyTurnErrors(requests, endings) {
			const lastAssistantByTurn = /* @__PURE__ */ new Map();
			for (const [index, request] of requests.entries()) if (request.purpose === "assistant") lastAssistantByTurn.set(request.turn, index);
			for (const ending of endings) {
				if (ending.error === void 0) continue;
				const index = lastAssistantByTurn.get(ending.turn);
				if (index === void 0) continue;
				const request = requests[index];
				if (request?.purpose !== "assistant") continue;
				requests[index] = {
					...request,
					completedAt: request.completedAt ?? ending.time,
					status: "error",
					error: ending.error
				};
			}
		}
		/** Simple keyed adapter retaining the old Trajectory snapshot and stage layout. */
		var TrajectorySnapshotBuilder = class {
			nodes = /* @__PURE__ */ new Map();
			positions = /* @__PURE__ */ new Map();
			contributions = [];
			empty = EMPTY_TRAJECTORY_SNAPSHOT;
			replace(input) {
				this.nodes.clear();
				for (const node of input.nodes) this.nodes.set(node.key, node);
				this.rebuildContributions();
				return this.snapshot();
			}
			apply(input) {
				let structural = false;
				for (const node of input.upserts) {
					const previous = this.nodes.get(node.key);
					this.nodes.set(node.key, node);
					if (previous === void 0 || previous.anchorSeq !== node.anchorSeq) {
						structural = true;
						continue;
					}
					const position = this.positions.get(node.key);
					if (position === void 0) structural = true;
					else this.contributions[position] = node;
				}
				if (structural) this.rebuildContributions();
				return this.snapshot();
			}
			snapshot() {
				const headersByStep = /* @__PURE__ */ new Map();
				for (const contribution of this.contributions) {
					if (contribution.data.kind !== "request-header") continue;
					const key = headerStepKey(contribution.data.header);
					if (key !== void 0) headersByStep.set(key, contribution.data.header);
				}
				const finalized = [];
				const eventLocations = /* @__PURE__ */ new Map();
				const requests = [];
				const boundaries = [];
				const turnEndings = [];
				const callSchemas = /* @__PURE__ */ new Map();
				const consumedPromptChanges = /* @__PURE__ */ new Set();
				let previousHeader;
				let previousTools = /* @__PURE__ */ new Map();
				let partial = null;
				const runningCalls = [];
				for (const contribution of this.contributions) {
					const data = contribution.data;
					if (data.kind === "request-header") {
						previousHeader = data.header;
						previousTools = indexTools(data.header.prompt.tools);
						continue;
					}
					if (data.kind === "node") {
						finalized.push(data.node);
						eventLocations.set(data.node.seq, contribution.location);
						continue;
					}
					if (data.kind === "assistant") {
						const header = data.request === void 0 ? void 0 : headerFor(data.request, headersByStep, previousHeader);
						if (data.node !== void 0) finalized.push(withRequestConfig(data.node, header?.prompt));
						if (data.partial !== null) partial = data.partial;
						if (data.request !== void 0) {
							const includeChange = header?.change !== void 0 && !consumedPromptChanges.has(header.seq);
							requests.push(applyHeader(data.request, header, includeChange));
							if (includeChange) consumedPromptChanges.add(header.seq);
						}
						continue;
					}
					if (data.kind === "tool") {
						if ("kind" in data.root) finalized.push(data.root);
						else runningCalls.push(data.root);
						if (previousHeader !== void 0 && previousHeader.seq < contribution.anchorSeq) captureSchemas(data.root, previousTools, callSchemas);
						continue;
					}
					if (data.kind === "compaction") {
						requests.push(data.request);
						continue;
					}
					if (data.kind === "session-end") {
						boundaries.push({
							seq: data.seq,
							time: data.time
						});
						continue;
					}
					turnEndings.push({
						turn: data.turn,
						time: data.time,
						...data.error === void 0 ? {} : { error: data.error }
					});
				}
				requests.sort((left, right) => left.startSeq - right.startSeq);
				interruptCompactions(requests, boundaries);
				applyTurnErrors(requests, turnEndings);
				finalized.sort((left, right) => left.seq - right.seq);
				return {
					eventNodes: finalized,
					eventLocations,
					requests,
					callSchemas,
					partial,
					runningCalls
				};
			}
			rebuildContributions() {
				this.contributions = [...this.nodes.values()].sort((left, right) => left.anchorSeq - right.anchorSeq || left.key.localeCompare(right.key));
				this.positions.clear();
				for (const [index, contribution] of this.contributions.entries()) this.positions.set(contribution.key, index);
			}
		};
		/** Trajectory target factory preserving the existing stage-oriented view model. */
		const trajectoryViewDefinition = {
			target: "trajectory",
			create: () => new TrajectorySnapshotBuilder()
		};
		/**
		* Register the stage-oriented Trajectory target builder.
		*
		* @param ctx - Plugin context receiving the view Definition.
		*/
		function registerTrajectoryConversationView(ctx) {
			ctx.conversationViews.register(trajectoryViewDefinition);
		}
		//#endregion
		//#region src/client/trajectory-tool-definition.ts
		const MAX_DEPTH = 256;
		function rootCall(match) {
			if (match.event.type !== "tool/call") throw new Error("trajectory-tool-call start requires tool/call");
			return {
				callId: String(match.event.data.callId),
				name: match.event.data.name,
				argsRaw: match.event.data.arguments,
				turn: match.event.data.turn,
				step: match.event.data.step,
				time: match.event.time,
				callView: match.view?.for === "call" ? match.view.view : null,
				subCalls: []
			};
		}
		function rootResult(match, previous) {
			if (match.event.type !== "tool/result") return void 0;
			const result = match.event.data.message.content[0];
			return {
				kind: "tool-result",
				seq: match.event.seq,
				time: match.event.time,
				callId: String(match.event.data.message.source.callId),
				call: previous === void 0 ? null : {
					name: previous.name,
					argsRaw: previous.argsRaw
				},
				callTime: previous?.time ?? null,
				content: result.content,
				isError: result.isError === true,
				...match.event.data.error === void 0 ? {} : { error: match.event.data.error },
				meta: match.event.data.meta,
				callView: previous?.callView ?? null,
				resultView: match.view?.for === "result" ? match.view.view : null,
				subCalls: []
			};
		}
		function locationTurn(match) {
			return match.location.kind === "step" || match.location.kind === "turn" ? match.location.turn.turn : 0;
		}
		function locationStep(match) {
			return match.location.kind === "step" ? match.location.step.step : 0;
		}
		function childCall(match, data) {
			return {
				callId: data.subCallId,
				name: data.name,
				argsRaw: JSON.stringify(data.arguments),
				turn: locationTurn(match),
				step: locationStep(match),
				time: match.event.time,
				callView: null,
				subCalls: []
			};
		}
		function childResult(match, data, previous) {
			return {
				kind: "tool-result",
				seq: match.event.seq,
				time: match.event.time,
				callId: data.subCallId,
				call: {
					name: data.name,
					argsRaw: JSON.stringify(data.arguments)
				},
				callTime: previous === void 0 || "kind" in previous ? null : previous.time,
				content: data.content ?? [],
				isError: data.isError === true,
				callView: null,
				resultView: null,
				subCalls: []
			};
		}
		function acceptsEdge(state, parent, child) {
			if (parent === child || state.parents.has(child)) return false;
			let cursor = parent;
			let parentDepth = 0;
			const ancestors = /* @__PURE__ */ new Set();
			while (cursor !== void 0) {
				if (cursor === child || ancestors.has(cursor)) return false;
				ancestors.add(cursor);
				parentDepth++;
				cursor = state.parents.get(cursor);
			}
			const pending = [{
				callId: child,
				depth: 1
			}];
			const descendants = /* @__PURE__ */ new Set();
			let subtreeDepth = 0;
			for (const candidate of pending) {
				if (descendants.has(candidate.callId)) return false;
				descendants.add(candidate.callId);
				subtreeDepth = Math.max(subtreeDepth, candidate.depth);
				for (const nested of state.children.get(candidate.callId) ?? []) pending.push({
					callId: nested,
					depth: candidate.depth + 1
				});
			}
			return parentDepth + subtreeDepth <= MAX_DEPTH;
		}
		function updateDispatch(state, match) {
			const event = match.event;
			if (event.type !== "tool/code-dispatch-start" && event.type !== "tool/code-dispatch") return state;
			const data = event.data;
			const parentId = String(data.parentCallId);
			const childId = String(data.subCallId);
			const siblings = state.children.get(parentId) ?? [];
			const index = siblings.indexOf(childId);
			if (index < 0 && !acceptsEdge(state, parentId, childId)) return state;
			if (event.type === "tool/code-dispatch-start" && index >= 0) return state;
			const calls = new Map(state.calls);
			calls.set(childId, event.type === "tool/code-dispatch-start" ? childCall(match, data) : childResult(match, data, calls.get(childId)));
			if (index >= 0) return {
				...state,
				calls
			};
			const children = new Map(state.children);
			children.set(parentId, [...siblings, childId]);
			const parents = new Map(state.parents);
			parents.set(childId, parentId);
			return {
				...state,
				calls,
				children,
				parents
			};
		}
		function interruption(context) {
			const location = context.start?.location;
			if (location?.kind === "step" && location.step.status === "closed") return location.step.end;
			if ((location?.kind === "step" || location?.kind === "turn") && location.turn.status === "closed") return location.turn.end;
		}
		function projectCall(state, callId, interruptedAt, visited = /* @__PURE__ */ new Set(), depth = 1) {
			const block = state.calls.get(callId);
			if (block === void 0) return void 0;
			if (visited.has(callId) || depth > MAX_DEPTH) return {
				...block,
				subCalls: []
			};
			const nextVisited = new Set(visited);
			nextVisited.add(callId);
			const subCalls = (state.children.get(callId) ?? []).flatMap((childId) => {
				const child = projectCall(state, childId, interruptedAt, nextVisited, depth + 1);
				return child === void 0 ? [] : [child];
			});
			if ("kind" in block || interruptedAt === void 0) return {
				...block,
				subCalls
			};
			return {
				kind: "tool-result",
				seq: interruptedAt.seq - .8,
				time: interruptedAt.time,
				callId: block.callId,
				call: {
					name: block.name,
					argsRaw: block.argsRaw
				},
				callTime: block.time,
				content: [],
				isError: true,
				error: {
					name: "Interrupted",
					code: "interrupted"
				},
				callView: block.callView,
				resultView: null,
				subCalls
			};
		}
		function fallbackState(context) {
			const resultMatch = context.matches.find((match) => match.event.type === "tool/result");
			const root = resultMatch === void 0 ? void 0 : rootResult(resultMatch);
			if (root === void 0) return void 0;
			let state = {
				rootId: root.callId,
				calls: new Map([[root.callId, root]]),
				children: /* @__PURE__ */ new Map(),
				parents: /* @__PURE__ */ new Map()
			};
			for (const match of context.matches) state = updateDispatch(state, match);
			return state;
		}
		/** Trajectory-owned root Tool lifecycle with nested Code Dispatch calls. */
		const trajectoryToolDefinition = {
			kind: "trajectory-tool-call",
			target: "trajectory",
			match: (event) => {
				if (event.type === "tool/call") return {
					id: String(event.data.callId),
					role: "start"
				};
				if (event.type === "tool/result") return {
					id: String(event.data.message.source.callId),
					role: "update"
				};
				if (event.type === "tool/code-dispatch-start" || event.type === "tool/code-dispatch") {
					const rootCallId = event.data.rootCallId;
					return typeof rootCallId === "string" && rootCallId !== "" ? {
						id: rootCallId,
						role: "update"
					} : null;
				}
				return null;
			},
			start: (_context, match) => {
				const root = rootCall(match);
				return {
					rootId: root.callId,
					calls: new Map([[root.callId, root]]),
					children: /* @__PURE__ */ new Map(),
					parents: /* @__PURE__ */ new Map()
				};
			},
			update: (context, match) => {
				if (match.event.type !== "tool/result") return updateDispatch(context.state, match);
				const previous = context.state.calls.get(context.state.rootId);
				const result = rootResult(match, previous !== void 0 && !("kind" in previous) ? previous : void 0);
				if (result === void 0) return context.state;
				const calls = new Map(context.state.calls);
				calls.set(context.state.rootId, result);
				return {
					...context.state,
					calls
				};
			},
			buildViewNode: (context) => {
				const state = context.state ?? fallbackState(context);
				if (state === void 0) return null;
				const root = projectCall(state, state.rootId, interruption(context));
				if (root === void 0) return null;
				return trajectoryNode(context, context.start?.event.seq ?? ("kind" in root ? root.seq : context.matches[0]?.event.seq ?? 0), {
					kind: "tool",
					root
				});
			}
		};
		/**
		* Register the Trajectory Tool lifecycle.
		*
		* @param ctx - Plugin context receiving the Definition.
		*/
		function registerTrajectoryToolDefinition(ctx) {
			ctx.conversationEvents.register(trajectoryToolDefinition);
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/@tanstack+virtual-core@3.17.7/node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
		function createLazyMeasurementsView(count, flat, getItemKey) {
			const cache = new Array(count);
			return new Proxy(cache, { get(target, prop, receiver) {
				if (typeof prop === "string") {
					const c = prop.charCodeAt(0);
					if (c >= 48 && c <= 57) {
						const i = +prop;
						if (Number.isInteger(i) && i >= 0 && i < count) {
							let v = target[i];
							if (!v) {
								const s = flat[i * 2];
								v = target[i] = {
									index: i,
									key: getItemKey(i),
									start: s,
									size: flat[i * 2 + 1],
									end: s + flat[i * 2 + 1],
									lane: 0
								};
							}
							return v;
						}
					}
					if (prop === "length") return count;
				}
				return Reflect.get(target, prop, receiver);
			} });
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/@tanstack+virtual-core@3.17.7/node_modules/@tanstack/virtual-core/dist/esm/utils.js
		function memo$1(getDeps, fn, opts) {
			let deps = opts.initialDeps ?? [];
			let result;
			let isInitial = true;
			function memoizedFunction() {
				const newDeps = getDeps();
				if (!(newDeps.length !== deps.length || newDeps.some((dep, index) => deps[index] !== dep))) return result;
				deps = newDeps;
				result = fn(...newDeps);
				if ((opts == null ? void 0 : opts.onChange) && !(isInitial && opts.skipInitialOnChange)) opts.onChange(result);
				isInitial = false;
				return result;
			}
			memoizedFunction.updateDeps = (newDeps) => {
				deps = newDeps;
			};
			return memoizedFunction;
		}
		function notUndefined(value, msg) {
			if (value === void 0) throw new Error(`Unexpected undefined${msg ? `: ${msg}` : ""}`);
			else return value;
		}
		const approxEqual = (a, b) => Math.abs(a - b) < 1.01;
		const debounce = (targetWindow, fn, ms) => {
			let timeoutId;
			return function(...args) {
				targetWindow.clearTimeout(timeoutId);
				timeoutId = targetWindow.setTimeout(() => fn.apply(this, args), ms);
			};
		};
		//#endregion
		//#region ../../../node_modules/.pnpm/@tanstack+virtual-core@3.17.7/node_modules/@tanstack/virtual-core/dist/esm/index.js
		let _isIOSResult;
		const isIOSWebKit = () => {
			if (_isIOSResult !== void 0) return _isIOSResult;
			if (typeof navigator === "undefined") return _isIOSResult = false;
			if (/iP(hone|od|ad)/.test(navigator.userAgent)) return _isIOSResult = true;
			const mtp = navigator.maxTouchPoints;
			return _isIOSResult = navigator.platform === "MacIntel" && mtp !== void 0 && mtp > 0;
		};
		const getRect = (element) => {
			const { offsetWidth, offsetHeight } = element;
			return {
				width: offsetWidth,
				height: offsetHeight
			};
		};
		const defaultKeyExtractor = (index) => index;
		const defaultRangeExtractor = (range) => {
			const start = Math.max(range.startIndex - range.overscan, 0);
			const len = Math.min(range.endIndex + range.overscan, range.count - 1) - start + 1;
			const arr = new Array(len);
			for (let i = 0; i < len; i++) arr[i] = start + i;
			return arr;
		};
		const observeElementRect = (instance, cb) => {
			const element = instance.scrollElement;
			if (!element) return;
			const targetWindow = instance.targetWindow;
			if (!targetWindow) return;
			const handler = (rect) => {
				const { width, height } = rect;
				cb({
					width: Math.round(width),
					height: Math.round(height)
				});
			};
			handler(getRect(element));
			if (!targetWindow.ResizeObserver) return () => {};
			const observer = new targetWindow.ResizeObserver((entries) => {
				const run = () => {
					const entry = entries[0];
					if (entry == null ? void 0 : entry.borderBoxSize) {
						const box = entry.borderBoxSize[0];
						if (box) {
							handler({
								width: box.inlineSize,
								height: box.blockSize
							});
							return;
						}
					}
					handler(getRect(element));
				};
				instance.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run) : run();
			});
			observer.observe(element, { box: "border-box" });
			return () => {
				observer.unobserve(element);
			};
		};
		const addEventListenerOptions = { passive: true };
		const supportsScrollend = typeof window == "undefined" ? true : "onscrollend" in window;
		const observeOffset = (instance, cb, readOffset) => {
			const element = instance.scrollElement;
			if (!element) return;
			const targetWindow = instance.targetWindow;
			if (!targetWindow) return;
			const registerScrollendEvent = instance.options.useScrollendEvent && supportsScrollend;
			let offset = 0;
			const fallback = registerScrollendEvent ? null : debounce(targetWindow, () => cb(offset, false), instance.options.isScrollingResetDelay);
			const createHandler = (isScrolling) => () => {
				offset = readOffset(element);
				fallback?.();
				cb(offset, isScrolling);
			};
			const handler = createHandler(true);
			const endHandler = createHandler(false);
			element.addEventListener("scroll", handler, addEventListenerOptions);
			if (registerScrollendEvent) element.addEventListener("scrollend", endHandler, addEventListenerOptions);
			return () => {
				element.removeEventListener("scroll", handler);
				if (registerScrollendEvent) element.removeEventListener("scrollend", endHandler);
			};
		};
		const observeElementOffset = (instance, cb) => observeOffset(instance, cb, (el) => {
			const { horizontal, isRtl } = instance.options;
			return horizontal ? el.scrollLeft * (isRtl && -1 || 1) : el.scrollTop;
		});
		const measureElement = (element, entry, instance) => {
			if (instance.options.useCachedMeasurements) {
				const index = instance.indexFromElement(element);
				const key = instance.options.getItemKey(index);
				return instance.itemSizeCache.get(key) ?? instance.options.estimateSize(index);
			}
			if (entry == null ? void 0 : entry.borderBoxSize) {
				const box = entry.borderBoxSize[0];
				if (box) return Math.round(box[instance.options.horizontal ? "inlineSize" : "blockSize"]);
			}
			if (!entry) {
				const index = instance.indexFromElement(element);
				const key = instance.options.getItemKey(index);
				const cachedSize = instance.itemSizeCache.get(key);
				if (cachedSize !== void 0) return cachedSize;
			}
			return element[instance.options.horizontal ? "offsetWidth" : "offsetHeight"];
		};
		const scrollWithAdjustments = (offset, { adjustments = 0, behavior }, instance) => {
			var _a, _b;
			(_b = (_a = instance.scrollElement) == null ? void 0 : _a.scrollTo) == null || _b.call(_a, {
				[instance.options.horizontal ? "left" : "top"]: offset + adjustments,
				behavior
			});
		};
		const elementScroll = scrollWithAdjustments;
		var Virtualizer = class {
			constructor(opts) {
				this.unsubs = [];
				this.scrollElement = null;
				this.targetWindow = null;
				this.isScrolling = false;
				this.scrollState = null;
				this.measurementsCache = [];
				this._flatMeasurements = null;
				this.itemSizeCache = /* @__PURE__ */ new Map();
				this.itemSizeCacheVersion = 0;
				this.laneAssignments = /* @__PURE__ */ new Map();
				this.pendingMin = null;
				this.prevLanes = void 0;
				this.lanesChangedFlag = false;
				this.lanesSettling = false;
				this.pendingScrollAnchor = null;
				this.scrollRect = null;
				this.scrollOffset = null;
				this.scrollDirection = null;
				this.scrollAdjustments = 0;
				this._iosDeferredAdjustment = 0;
				this._iosTouching = false;
				this._iosJustTouchEnded = false;
				this._iosTouchEndTimerId = null;
				this._intendedScrollOffset = null;
				this.elementsCache = /* @__PURE__ */ new Map();
				this.now = () => {
					var _a, _b, _c;
					return ((_c = (_b = (_a = this.targetWindow) == null ? void 0 : _a.performance) == null ? void 0 : _b.now) == null ? void 0 : _c.call(_b)) ?? Date.now();
				};
				this.observer = /* @__PURE__ */ (() => {
					let _ro = null;
					const get = () => {
						if (_ro) return _ro;
						if (!this.targetWindow || !this.targetWindow.ResizeObserver) return null;
						return _ro = new this.targetWindow.ResizeObserver((entries) => {
							entries.forEach((entry) => {
								const run = () => {
									const node = entry.target;
									const index = this.indexFromElement(node);
									if (!node.isConnected) {
										this.observer.unobserve(node);
										for (const [cacheKey, cachedNode] of this.elementsCache) if (cachedNode === node) {
											this.elementsCache.delete(cacheKey);
											break;
										}
										return;
									}
									if (this.shouldMeasureDuringScroll(index)) this.resizeItem(index, this.options.measureElement(node, entry, this));
								};
								this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run) : run();
							});
						});
					};
					return {
						disconnect: () => {
							var _a;
							(_a = get()) == null || _a.disconnect();
							_ro = null;
						},
						observe: (target) => {
							var _a;
							return (_a = get()) == null ? void 0 : _a.observe(target, { box: "border-box" });
						},
						unobserve: (target) => {
							var _a;
							return (_a = get()) == null ? void 0 : _a.unobserve(target);
						}
					};
				})();
				this.range = null;
				this.setOptions = (opts2) => {
					var _a, _b;
					const merged = {
						debug: false,
						initialOffset: 0,
						overscan: 1,
						paddingStart: 0,
						paddingEnd: 0,
						scrollPaddingStart: 0,
						scrollPaddingEnd: 0,
						horizontal: false,
						getItemKey: defaultKeyExtractor,
						rangeExtractor: defaultRangeExtractor,
						onChange: () => {},
						measureElement,
						initialRect: {
							width: 0,
							height: 0
						},
						scrollMargin: 0,
						gap: 0,
						indexAttribute: "data-index",
						initialMeasurementsCache: [],
						lanes: 1,
						anchorTo: "start",
						followOnAppend: false,
						scrollEndThreshold: 1,
						isScrollingResetDelay: 150,
						enabled: true,
						isRtl: false,
						useScrollendEvent: false,
						useAnimationFrameWithResizeObserver: false,
						laneAssignmentMode: "estimate",
						useCachedMeasurements: false
					};
					for (const key in opts2) {
						const v = opts2[key];
						if (v !== void 0) merged[key] = v;
					}
					const prevOptions = this.options;
					let anchor = null;
					let followOnAppend = null;
					let edgeKeysChanged = false;
					if (prevOptions !== void 0 && prevOptions.enabled && merged.enabled && merged.anchorTo === "end" && this.scrollElement !== null) {
						const prevCount = prevOptions.count;
						const nextCount = merged.count;
						const measurements = this.getMeasurements();
						const prevFirstKey = prevCount > 0 ? ((_a = measurements[0]) == null ? void 0 : _a.key) ?? prevOptions.getItemKey(0) : null;
						const prevLastKey = prevCount > 0 ? ((_b = measurements[prevCount - 1]) == null ? void 0 : _b.key) ?? prevOptions.getItemKey(prevCount - 1) : null;
						if (nextCount !== prevCount || prevCount > 0 && nextCount > 0 && (merged.getItemKey(0) !== prevFirstKey || merged.getItemKey(nextCount - 1) !== prevLastKey)) {
							edgeKeysChanged = true;
							const item = prevCount > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? measurements[0] : null;
							if (item) anchor = [item.key, this.getScrollOffset() - item.start];
							const behavior = merged.followOnAppend === true ? "auto" : merged.followOnAppend || null;
							if (behavior && nextCount > prevCount && this.isAtEnd(prevOptions.scrollEndThreshold) && (prevCount === 0 || merged.getItemKey(nextCount - 1) !== prevLastKey)) followOnAppend = behavior;
						}
					}
					this.options = merged;
					if (edgeKeysChanged) {
						this.pendingMin = 0;
						this.itemSizeCacheVersion++;
					}
					let anchorResolved = false;
					let anchorDelta = 0;
					if (anchor && this.scrollOffset !== null) {
						const [anchorKey, anchorOffset] = anchor;
						const newMeasurements = this.getMeasurements();
						const { count, getItemKey } = this.options;
						let idx = 0;
						while (idx < count && getItemKey(idx) !== anchorKey) idx++;
						if (idx < count) {
							const anchorItem = newMeasurements[idx];
							if (anchorItem) {
								const newOffset = Math.max(0, anchorItem.start + anchorOffset);
								if (newOffset !== this.scrollOffset) {
									anchorDelta = newOffset - this.scrollOffset;
									this.scrollOffset = newOffset;
									anchorResolved = true;
								}
							}
						}
					}
					if (anchorResolved || followOnAppend) this.pendingScrollAnchor = [
						anchorResolved ? anchor[0] : null,
						anchorResolved ? anchor[1] : 0,
						followOnAppend,
						anchorDelta
					];
				};
				this.notify = (sync) => {
					var _a, _b;
					(_b = (_a = this.options).onChange) == null || _b.call(_a, this, sync);
				};
				this.maybeNotify = memo$1(() => {
					this.calculateRange();
					return [
						this.isScrolling,
						this.range ? this.range.startIndex : null,
						this.range ? this.range.endIndex : null
					];
				}, (isScrolling) => {
					this.notify(isScrolling);
				}, {
					key: false,
					debug: () => this.options.debug,
					initialDeps: [
						this.isScrolling,
						this.range ? this.range.startIndex : null,
						this.range ? this.range.endIndex : null
					]
				});
				this.cleanup = () => {
					this.unsubs.filter(Boolean).forEach((d) => d());
					this.unsubs = [];
					this.observer.disconnect();
					if (this.rafId != null && this.targetWindow) {
						this.targetWindow.cancelAnimationFrame(this.rafId);
						this.rafId = null;
					}
					this.scrollState = null;
					this._iosDeferredAdjustment = 0;
					this._iosTouching = false;
					this._iosJustTouchEnded = false;
					this.scrollElement = null;
					this.targetWindow = null;
				};
				this._didMount = () => {
					return () => {
						this.cleanup();
					};
				};
				this._willUpdate = () => {
					var _a;
					const scrollElement = this.options.enabled ? this.options.getScrollElement() : null;
					if (this.scrollElement !== scrollElement) {
						this.cleanup();
						if (!scrollElement) {
							this.maybeNotify();
							return;
						}
						this.scrollElement = scrollElement;
						if (this.scrollElement && "ownerDocument" in this.scrollElement) this.targetWindow = this.scrollElement.ownerDocument.defaultView;
						else this.targetWindow = ((_a = this.scrollElement) == null ? void 0 : _a.window) ?? null;
						this.elementsCache.forEach((cached) => {
							this.observer.observe(cached);
						});
						this.unsubs.push(this.options.observeElementRect(this, (rect) => {
							this.scrollRect = rect;
							this.maybeNotify();
						}));
						this.unsubs.push(this.options.observeElementOffset(this, (offset, isScrolling) => {
							if (isScrolling && this._intendedScrollOffset === null && offset === this.scrollOffset) return;
							if (this._intendedScrollOffset !== null && Math.abs(offset - this._intendedScrollOffset) < 1.5) offset = this._intendedScrollOffset;
							this._intendedScrollOffset = null;
							this.scrollAdjustments = 0;
							const prevOffset = this.getScrollOffset();
							this.scrollDirection = isScrolling ? prevOffset === offset ? this.scrollDirection : prevOffset < offset ? "forward" : "backward" : null;
							this.scrollOffset = offset;
							this.isScrolling = isScrolling;
							this._flushIosDeferredIfReady();
							if (this.scrollState) this.scheduleScrollReconcile();
							this.maybeNotify();
						}));
						if ("addEventListener" in this.scrollElement) {
							const scrollEl = this.scrollElement;
							const onTouchStart = () => {
								this._iosTouching = true;
								this._iosJustTouchEnded = false;
								if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
									this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
									this._iosTouchEndTimerId = null;
								}
							};
							const onTouchEnd = () => {
								this._iosTouching = false;
								if (!isIOSWebKit() || this.targetWindow == null) return;
								this._iosJustTouchEnded = true;
								this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
									this._iosJustTouchEnded = false;
									this._iosTouchEndTimerId = null;
									this._flushIosDeferredIfReady();
								}, 150);
							};
							scrollEl.addEventListener("touchstart", onTouchStart, addEventListenerOptions);
							scrollEl.addEventListener("touchend", onTouchEnd, addEventListenerOptions);
							this.unsubs.push(() => {
								scrollEl.removeEventListener("touchstart", onTouchStart);
								scrollEl.removeEventListener("touchend", onTouchEnd);
								if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
									this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
									this._iosTouchEndTimerId = null;
								}
							});
						}
						this._scrollToOffset(this.getScrollOffset(), {
							adjustments: void 0,
							behavior: void 0
						});
					}
					const anchor = this.pendingScrollAnchor;
					this.pendingScrollAnchor = null;
					if (anchor && this.scrollElement && this.options.enabled) {
						const [key, _offset, followOnAppend, anchorDelta] = anchor;
						if (key !== null && !followOnAppend) if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) {
							if (anchorDelta !== 0) this._iosDeferredAdjustment += anchorDelta;
						} else this._scrollToOffset(this.getScrollOffset(), {
							adjustments: void 0,
							behavior: void 0
						});
						if (followOnAppend) this.scrollToEnd({ behavior: followOnAppend });
					}
				};
				this._flushIosDeferredIfReady = () => {
					if (this._iosDeferredAdjustment === 0) return;
					if (this.isScrolling) return;
					if (this._iosTouching) return;
					if (this._iosJustTouchEnded) return;
					const cur = this.getScrollOffset();
					const max = this.getMaxScrollOffset();
					if (cur < 0 || cur > max) return;
					if (this._iosDeferredAdjustment < 0 && cur >= max - 1) {
						this._iosDeferredAdjustment = 0;
						return;
					}
					const delta = this._iosDeferredAdjustment;
					this._iosDeferredAdjustment = 0;
					this._scrollToOffset(cur, {
						adjustments: this.scrollAdjustments += delta,
						behavior: void 0
					});
				};
				this.rafId = null;
				this.getSize = () => {
					if (!this.options.enabled) {
						this.scrollRect = null;
						return 0;
					}
					this.scrollRect = this.scrollRect ?? this.options.initialRect;
					return this.scrollRect[this.options.horizontal ? "width" : "height"];
				};
				this.getScrollOffset = () => {
					if (!this.options.enabled) {
						this.scrollOffset = null;
						return 0;
					}
					this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset === "function" ? this.options.initialOffset() : this.options.initialOffset);
					return this.scrollOffset;
				};
				this.getMeasurementOptions = memo$1(() => [
					this.options.count,
					this.options.paddingStart,
					this.options.scrollMargin,
					this.options.getItemKey,
					this.options.enabled,
					this.options.lanes,
					this.options.laneAssignmentMode,
					this.options.gap
				], (count, paddingStart, scrollMargin, getItemKey, enabled, lanes, laneAssignmentMode, gap) => {
					if (this.prevLanes !== void 0 && this.prevLanes !== lanes) this.lanesChangedFlag = true;
					this.prevLanes = lanes;
					this.pendingMin = null;
					return {
						count,
						paddingStart,
						scrollMargin,
						getItemKey,
						enabled,
						lanes,
						laneAssignmentMode,
						gap
					};
				}, { key: false });
				this.getMeasurements = memo$1(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count, paddingStart, scrollMargin, getItemKey, enabled, lanes, laneAssignmentMode, gap }, _itemSizeCacheVersion) => {
					const itemSizeCache = this.itemSizeCache;
					if (!enabled) {
						this.measurementsCache = [];
						this.itemSizeCache.clear();
						this.laneAssignments.clear();
						return [];
					}
					if (this.laneAssignments.size > count) {
						for (const index of this.laneAssignments.keys()) if (index >= count) this.laneAssignments.delete(index);
					}
					if (this.lanesChangedFlag) {
						this.lanesChangedFlag = false;
						this.lanesSettling = true;
						this.measurementsCache = [];
						this.itemSizeCache.clear();
						this.laneAssignments.clear();
						this.pendingMin = null;
					}
					if (this.measurementsCache.length === 0 && !this.lanesSettling) {
						this.measurementsCache = this.options.initialMeasurementsCache;
						this.measurementsCache.forEach((item) => {
							this.itemSizeCache.set(item.key, item.size);
						});
					}
					const min = this.lanesSettling ? 0 : this.pendingMin ?? 0;
					this.pendingMin = null;
					if (this.lanesSettling && this.measurementsCache.length === count) this.lanesSettling = false;
					if (lanes === 1) {
						const need = count * 2;
						let flat = this._flatMeasurements;
						if (!flat || flat.length < need) {
							const next = new Float64Array(need);
							if (flat && min > 0) next.set(flat.subarray(0, min * 2));
							flat = next;
							this._flatMeasurements = flat;
						}
						let runningStart;
						if (min === 0) runningStart = paddingStart + scrollMargin;
						else {
							const prevIdx = min - 1;
							runningStart = flat[prevIdx * 2] + flat[prevIdx * 2 + 1] + gap;
						}
						for (let i = min; i < count; i++) {
							const key = getItemKey(i);
							const measuredSize = itemSizeCache.get(key);
							const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
							flat[i * 2] = runningStart;
							flat[i * 2 + 1] = size;
							runningStart += size + gap;
						}
						const view = createLazyMeasurementsView(count, flat, getItemKey);
						this.measurementsCache = view;
						return view;
					}
					const measurements = this.measurementsCache.slice(0, min);
					const laneLastIndex = new Array(lanes).fill(void 0);
					const laneEnds = new Float64Array(lanes);
					let filledLanes = 0;
					for (let m = 0; m < min; m++) {
						const item = measurements[m];
						if (item) {
							if (laneLastIndex[item.lane] === void 0) filledLanes++;
							laneLastIndex[item.lane] = m;
							laneEnds[item.lane] = item.end;
						}
					}
					for (let i = min; i < count; i++) {
						const key = getItemKey(i);
						const cachedLane = this.laneAssignments.get(i);
						let lane;
						let start;
						const shouldCacheLane = laneAssignmentMode === "estimate" || itemSizeCache.has(key);
						if (cachedLane !== void 0 && this.options.lanes > 1) {
							lane = cachedLane;
							const prevIndex = laneLastIndex[lane];
							const prevInLane = prevIndex !== void 0 ? measurements[prevIndex] : void 0;
							start = prevInLane ? prevInLane.end + gap : paddingStart + scrollMargin;
						} else if (filledLanes === lanes) {
							let bestLane = 0;
							let bestEnd = laneEnds[0];
							let bestIdx = laneLastIndex[0];
							for (let l = 1; l < lanes; l++) {
								const e = laneEnds[l];
								if (e < bestEnd || e === bestEnd && laneLastIndex[l] < bestIdx) {
									bestLane = l;
									bestEnd = e;
									bestIdx = laneLastIndex[l];
								}
							}
							lane = bestLane;
							start = bestEnd + gap;
							if (shouldCacheLane) this.laneAssignments.set(i, lane);
						} else {
							lane = i % this.options.lanes;
							start = paddingStart + scrollMargin;
							if (shouldCacheLane) this.laneAssignments.set(i, lane);
						}
						const measuredSize = itemSizeCache.get(key);
						const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
						const end = start + size;
						measurements[i] = {
							index: i,
							start,
							size,
							end,
							key,
							lane
						};
						if (laneLastIndex[lane] === void 0) filledLanes++;
						laneLastIndex[lane] = i;
						laneEnds[lane] = end;
					}
					this.measurementsCache = measurements;
					return measurements;
				}, {
					key: false,
					debug: () => this.options.debug
				});
				this.calculateRange = memo$1(() => [
					this.getMeasurements(),
					this.getSize(),
					this.getScrollOffset(),
					this.options.lanes
				], (measurements, outerSize, scrollOffset, lanes) => {
					if (measurements.length === 0 || outerSize === 0) {
						this.range = null;
						return null;
					}
					this.range = calculateRangeImpl(measurements, outerSize, scrollOffset, lanes, lanes === 1 && this._flatMeasurements != null ? this._flatMeasurements : null);
					return this.range;
				}, {
					key: false,
					debug: () => this.options.debug
				});
				this.getVirtualIndexes = memo$1(() => {
					let startIndex = null;
					let endIndex = null;
					const range = this.calculateRange();
					if (range) {
						startIndex = range.startIndex;
						endIndex = range.endIndex;
					}
					this.maybeNotify.updateDeps([
						this.isScrolling,
						startIndex,
						endIndex
					]);
					return [
						this.options.rangeExtractor,
						this.options.overscan,
						this.options.count,
						startIndex,
						endIndex
					];
				}, (rangeExtractor, overscan, count, startIndex, endIndex) => {
					return startIndex === null || endIndex === null ? [] : rangeExtractor({
						startIndex,
						endIndex,
						overscan,
						count
					});
				}, {
					key: false,
					debug: () => this.options.debug
				});
				this.indexFromElement = (node) => {
					const attributeName = this.options.indexAttribute;
					const indexStr = node.getAttribute(attributeName);
					if (!indexStr) {
						console.warn(`Missing attribute name '${attributeName}={index}' on measured element.`);
						return -1;
					}
					return parseInt(indexStr, 10);
				};
				this.shouldMeasureDuringScroll = (index) => {
					var _a;
					if (!this.scrollState || this.scrollState.behavior !== "smooth") return true;
					const scrollIndex = this.scrollState.index ?? ((_a = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : _a.index);
					if (scrollIndex !== void 0 && this.range) {
						const bufferSize = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2));
						const minIndex = Math.max(0, scrollIndex - bufferSize);
						const maxIndex = Math.min(this.options.count - 1, scrollIndex + bufferSize);
						return index >= minIndex && index <= maxIndex;
					}
					return true;
				};
				this.measureElement = (node) => {
					if (!node) {
						this.elementsCache.forEach((cached, key2) => {
							if (!cached.isConnected) {
								this.observer.unobserve(cached);
								this.elementsCache.delete(key2);
							}
						});
						return;
					}
					const index = this.indexFromElement(node);
					const key = this.options.getItemKey(index);
					const prevNode = this.elementsCache.get(key);
					if (prevNode !== node) {
						if (prevNode) this.observer.unobserve(prevNode);
						this.observer.observe(node);
						this.elementsCache.set(key, node);
					}
					if ((!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(index)) this.resizeItem(index, this.options.measureElement(node, void 0, this));
				};
				this.resizeItem = (index, size) => {
					var _a, _b;
					if (index < 0 || index >= this.options.count) return;
					let cachedSize;
					let itemStart;
					let key;
					const flat = this._flatMeasurements;
					if (this.options.lanes === 1 && flat !== null) {
						key = this.options.getItemKey(index);
						itemStart = flat[index * 2];
						cachedSize = flat[index * 2 + 1];
					} else {
						const item = this.measurementsCache[index];
						if (!item) return;
						key = item.key;
						itemStart = item.start;
						cachedSize = item.size;
					}
					const itemSize = this.itemSizeCache.get(key) ?? cachedSize;
					const delta = size - itemSize;
					if (delta !== 0) {
						const wasAtEnd = this.options.anchorTo === "end" && ((_a = this.scrollState) == null ? void 0 : _a.behavior) !== "smooth" && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold;
						const prevTotalSize = wasAtEnd ? this.getTotalSize() : 0;
						const scrollOffsetWithAdj = this.getScrollOffset() + this.scrollAdjustments;
						const defaultShouldAdjust = !this.itemSizeCache.has(key) ? itemStart < scrollOffsetWithAdj : itemStart + itemSize <= scrollOffsetWithAdj && this.scrollDirection !== "backward";
						const shouldAdjustScroll = ((_b = this.scrollState) == null ? void 0 : _b.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[index] ?? {
							index,
							key,
							start: itemStart,
							size: cachedSize,
							end: itemStart + cachedSize,
							lane: 0
						}, delta, this) : defaultShouldAdjust);
						if (this.pendingMin === null || index < this.pendingMin) this.pendingMin = index;
						this.itemSizeCache.set(key, size);
						this.itemSizeCacheVersion++;
						let adjustedSync = false;
						if (wasAtEnd) adjustedSync = this.applyScrollAdjustment(this.getTotalSize() - prevTotalSize);
						else if (shouldAdjustScroll) adjustedSync = this.applyScrollAdjustment(delta);
						this.notify(adjustedSync);
					}
				};
				this.getVirtualItems = memo$1(() => [this.getVirtualIndexes(), this.getMeasurements()], (indexes, measurements) => {
					const virtualItems = [];
					for (let k = 0, len = indexes.length; k < len; k++) {
						const measurement = measurements[indexes[k]];
						virtualItems.push(measurement);
					}
					return virtualItems;
				}, {
					key: false,
					debug: () => this.options.debug
				});
				this.getVirtualItemForOffset = (offset) => {
					const measurements = this.getMeasurements();
					if (measurements.length === 0) return;
					const flat = this._flatMeasurements;
					const useFlat = this.options.lanes === 1 && flat != null;
					return notUndefined(measurements[findNearestBinarySearch(0, measurements.length - 1, useFlat ? (i) => flat[i * 2] : (i) => notUndefined(measurements[i]).start, offset)]);
				};
				this.getMaxScrollOffset = () => {
					if (!this.scrollElement) return 0;
					if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
					else {
						const doc = this.scrollElement.document.documentElement;
						return this.options.horizontal ? doc.scrollWidth - this.scrollElement.innerWidth : doc.scrollHeight - this.scrollElement.innerHeight;
					}
				};
				this.getVirtualDistanceFromEnd = () => {
					return Math.max(this.getTotalSize() - this.getSize() - this.getScrollOffset(), 0);
				};
				this.getDistanceFromEnd = () => {
					return Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0);
				};
				this.isAtEnd = (threshold = this.options.scrollEndThreshold) => {
					return this.getDistanceFromEnd() <= threshold;
				};
				this.getOffsetForAlignment = (toOffset, align, itemSize = 0) => {
					if (!this.scrollElement) return 0;
					const size = this.getSize();
					const scrollOffset = this.getScrollOffset();
					if (align === "auto") align = toOffset >= scrollOffset + size ? "end" : "start";
					if (align === "center") toOffset += (itemSize - size) / 2;
					else if (align === "end") toOffset -= size;
					const maxOffset = this.getMaxScrollOffset();
					return Math.max(Math.min(maxOffset, toOffset), 0);
				};
				this.getOffsetForIndex = (index, align = "auto") => {
					index = Math.max(0, Math.min(index, this.options.count - 1));
					const size = this.getSize();
					const scrollOffset = this.getScrollOffset();
					const item = this.measurementsCache[index];
					if (!item) return;
					if (align === "auto") if (item.end >= scrollOffset + size - this.options.scrollPaddingEnd) align = "end";
					else if (item.start <= scrollOffset + this.options.scrollPaddingStart) align = "start";
					else return [scrollOffset, align];
					if (align === "end" && index === this.options.count - 1) return [this.getMaxScrollOffset(), align];
					const toOffset = align === "end" ? item.end + this.options.scrollPaddingEnd : item.start - this.options.scrollPaddingStart;
					return [this.getOffsetForAlignment(toOffset, align, item.size), align];
				};
				this.scrollToOffset = (toOffset, { align = "start", behavior = "auto" } = {}) => {
					this._iosDeferredAdjustment = 0;
					const offset = this.getOffsetForAlignment(toOffset, align);
					const now = this.now();
					this.scrollState = {
						index: null,
						align,
						behavior,
						startedAt: now,
						lastTargetOffset: offset,
						stableFrames: 0
					};
					this._scrollToOffset(offset, {
						adjustments: void 0,
						behavior
					});
					this.scheduleScrollReconcile();
				};
				this.scrollToIndex = (index, { align: initialAlign = "auto", behavior = "auto" } = {}) => {
					this._iosDeferredAdjustment = 0;
					index = Math.max(0, Math.min(index, this.options.count - 1));
					const offsetInfo = this.getOffsetForIndex(index, initialAlign);
					if (!offsetInfo) return;
					const [offset, align] = offsetInfo;
					const now = this.now();
					this.scrollState = {
						index,
						align,
						behavior,
						startedAt: now,
						lastTargetOffset: offset,
						stableFrames: 0
					};
					this._scrollToOffset(offset, {
						adjustments: void 0,
						behavior
					});
					this.scheduleScrollReconcile();
				};
				this.scrollBy = (delta, { behavior = "auto" } = {}) => {
					const offset = this.getScrollOffset() + delta;
					const now = this.now();
					this.scrollState = {
						index: null,
						align: "start",
						behavior,
						startedAt: now,
						lastTargetOffset: offset,
						stableFrames: 0
					};
					this._scrollToOffset(offset, {
						adjustments: void 0,
						behavior
					});
					this.scheduleScrollReconcile();
				};
				this.scrollToEnd = ({ behavior = "auto" } = {}) => {
					if (this.options.count > 0) {
						this.scrollToIndex(this.options.count - 1, {
							align: "end",
							behavior
						});
						return;
					}
					this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior });
				};
				this.getTotalSize = () => {
					var _a;
					const measurements = this.getMeasurements();
					let end;
					if (measurements.length === 0) end = this.options.paddingStart;
					else if (this.options.lanes === 1) {
						const lastIdx = measurements.length - 1;
						const flat = this._flatMeasurements;
						if (flat != null) end = flat[lastIdx * 2] + flat[lastIdx * 2 + 1];
						else end = ((_a = measurements[lastIdx]) == null ? void 0 : _a.end) ?? 0;
					} else {
						const endByLane = Array(this.options.lanes).fill(null);
						let endIndex = measurements.length - 1;
						while (endIndex >= 0 && endByLane.some((val) => val === null)) {
							const item = measurements[endIndex];
							if (endByLane[item.lane] === null) endByLane[item.lane] = item.end;
							endIndex--;
						}
						end = Math.max(...endByLane.filter((val) => val !== null));
					}
					return Math.max(end - this.options.scrollMargin + this.options.paddingEnd, 0);
				};
				this.takeSnapshot = () => {
					const snapshot = [];
					if (this.itemSizeCache.size === 0) return snapshot;
					const m = this.getMeasurements();
					for (const item of m) if (item && this.itemSizeCache.has(item.key)) snapshot.push({
						index: item.index,
						key: item.key,
						start: item.start,
						size: item.size,
						end: item.end,
						lane: item.lane
					});
					return snapshot;
				};
				this._scrollToOffset = (offset, { adjustments, behavior }) => {
					this._intendedScrollOffset = offset + (adjustments ?? 0);
					this.options.scrollToFn(offset, {
						behavior,
						adjustments
					}, this);
				};
				this.measure = () => {
					this.pendingMin = null;
					this.itemSizeCache.clear();
					this.laneAssignments.clear();
					this.itemSizeCacheVersion++;
					this.notify(false);
				};
				this.setOptions(opts);
			}
			applyScrollAdjustment(delta, behavior) {
				if (delta === 0) return false;
				if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) {
					this._iosDeferredAdjustment += delta;
					return false;
				} else {
					this._scrollToOffset(this.getScrollOffset(), {
						adjustments: this.scrollAdjustments += delta,
						behavior
					});
					if (this.scrollOffset !== null) {
						this.scrollOffset += this.scrollAdjustments;
						if (this.scrollOffset < 0) this.scrollOffset = 0;
						this.scrollAdjustments = 0;
					}
					return true;
				}
			}
			scheduleScrollReconcile() {
				if (!this.targetWindow) {
					this.scrollState = null;
					return;
				}
				if (this.rafId != null) return;
				this.rafId = this.targetWindow.requestAnimationFrame(() => {
					this.rafId = null;
					this.reconcileScroll();
				});
			}
			reconcileScroll() {
				if (!this.scrollState) return;
				if (!this.scrollElement) return;
				if (this.now() - this.scrollState.startedAt > 5e3) {
					this.scrollState = null;
					return;
				}
				const offsetInfo = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0;
				const targetOffset = offsetInfo ? offsetInfo[0] : this.scrollState.lastTargetOffset;
				const STABLE_FRAMES = 1;
				const targetChanged = targetOffset !== this.scrollState.lastTargetOffset;
				if (!targetChanged && approxEqual(targetOffset, this.getScrollOffset())) {
					this.scrollState.stableFrames++;
					if (this.scrollState.stableFrames >= STABLE_FRAMES) {
						if (this.getScrollOffset() !== targetOffset) this._scrollToOffset(targetOffset, {
							adjustments: void 0,
							behavior: "auto"
						});
						this.scrollState = null;
						return;
					}
				} else {
					this.scrollState.stableFrames = 0;
					if (targetChanged) {
						const viewport = this.getSize() || 600;
						const distance = Math.abs(targetOffset - this.getScrollOffset());
						const keepSmooth = this.scrollState.behavior === "smooth" && distance > viewport;
						this.scrollState.lastTargetOffset = targetOffset;
						if (!keepSmooth) this.scrollState.behavior = "auto";
						this._scrollToOffset(targetOffset, {
							adjustments: void 0,
							behavior: keepSmooth ? "smooth" : "auto"
						});
					}
				}
				this.scheduleScrollReconcile();
			}
		};
		const findNearestBinarySearch = (low, high, getCurrentValue, value) => {
			while (low <= high) {
				const middle = (low + high) / 2 | 0;
				const currentValue = getCurrentValue(middle);
				if (currentValue < value) low = middle + 1;
				else if (currentValue > value) high = middle - 1;
				else return middle;
			}
			if (low > 0) return low - 1;
			else return 0;
		};
		function findNearestBinarySearchFlat(flat, high, value) {
			let low = 0;
			while (low <= high) {
				const middle = (low + high) / 2 | 0;
				const currentValue = flat[middle * 2];
				if (currentValue < value) low = middle + 1;
				else if (currentValue > value) high = middle - 1;
				else return middle;
			}
			return low > 0 ? low - 1 : 0;
		}
		function calculateRangeImpl(measurements, outerSize, scrollOffset, lanes, flat) {
			const lastIndex = measurements.length - 1;
			if (measurements.length <= lanes) return {
				startIndex: 0,
				endIndex: lastIndex
			};
			if (lanes === 1 && flat !== null) {
				const startIndex2 = findNearestBinarySearchFlat(flat, lastIndex, scrollOffset);
				let endIndex2 = startIndex2;
				const limit = scrollOffset + outerSize;
				while (endIndex2 < lastIndex && flat[endIndex2 * 2] + flat[endIndex2 * 2 + 1] < limit) endIndex2++;
				return {
					startIndex: startIndex2,
					endIndex: endIndex2
				};
			}
			const getStart = (index) => measurements[index].start;
			let startIndex = findNearestBinarySearch(0, lastIndex, getStart, scrollOffset);
			let endIndex = startIndex;
			if (lanes === 1) while (endIndex < lastIndex && measurements[endIndex].end < scrollOffset + outerSize) endIndex++;
			else if (lanes > 1) {
				const endPerLane = Array(lanes).fill(0);
				while (endIndex < lastIndex && endPerLane.some((pos) => pos < scrollOffset + outerSize)) {
					const item = measurements[endIndex];
					endPerLane[item.lane] = item.end;
					endIndex++;
				}
				const startPerLane = Array(lanes).fill(scrollOffset + outerSize);
				while (startIndex >= 0 && startPerLane.some((pos) => pos >= scrollOffset)) {
					const item = measurements[startIndex];
					startPerLane[item.lane] = item.start;
					startIndex--;
				}
				startIndex = Math.max(0, startIndex - startIndex % lanes);
				endIndex = Math.min(lastIndex, endIndex + (lanes - 1 - endIndex % lanes));
			}
			return {
				startIndex,
				endIndex
			};
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/@tanstack+react-virtual@3.14.9_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@tanstack/react-virtual/dist/esm/index.js
		const useIsomorphicLayoutEffect = typeof document !== "undefined" ? react.useLayoutEffect : react.useEffect;
		function useVirtualizerBase({ useFlushSync = true, directDomUpdates = false, directDomUpdatesMode = "transform", ...options }) {
			const rerender = react.useReducer((x) => x + 1, 0)[1];
			const directRef = react.useRef({
				enabled: directDomUpdates,
				mode: directDomUpdatesMode,
				container: null,
				lastSize: null,
				lastPositions: /* @__PURE__ */ new WeakMap(),
				prevRange: null
			});
			directRef.current.enabled = directDomUpdates;
			directRef.current.mode = directDomUpdatesMode;
			const applyContainerSize = (instance2) => {
				const state = directRef.current;
				if (!state.enabled || !state.container) return;
				const totalSize = instance2.getTotalSize();
				if (totalSize !== state.lastSize) {
					state.lastSize = totalSize;
					const sizeAxis = instance2.options.horizontal ? "width" : "height";
					state.container.style[sizeAxis] = `${totalSize}px`;
				}
			};
			const applyDirectStyles = (instance2) => {
				const state = directRef.current;
				if (!state.enabled || !state.container) return;
				applyContainerSize(instance2);
				const horizontal = !!instance2.options.horizontal;
				const useTransform = state.mode === "transform";
				const posAxis = horizontal ? "left" : "top";
				const scrollMargin = instance2.options.scrollMargin;
				const items = instance2.getVirtualItems();
				for (const item of items) {
					const next = item.start - scrollMargin;
					const el = instance2.elementsCache.get(item.key);
					if (!el) continue;
					if (state.lastPositions.get(el) === next) continue;
					state.lastPositions.set(el, next);
					if (useTransform) el.style.transform = horizontal ? `translate3d(${next}px, 0, 0)` : `translate3d(0, ${next}px, 0)`;
					else el.style[posAxis] = `${next}px`;
				}
			};
			const resolvedOptions = {
				...options,
				onChange: (instance2, sync) => {
					var _a;
					const state = directRef.current;
					let shouldRerender = true;
					if (state.enabled) {
						applyDirectStyles(instance2);
						const range = instance2.range;
						const prev = state.prevRange;
						shouldRerender = !prev || prev.isScrolling !== instance2.isScrolling || prev.startIndex !== (range == null ? void 0 : range.startIndex) || prev.endIndex !== (range == null ? void 0 : range.endIndex);
						if (shouldRerender) state.prevRange = range ? {
							startIndex: range.startIndex,
							endIndex: range.endIndex,
							isScrolling: instance2.isScrolling
						} : null;
					}
					if (shouldRerender) if (useFlushSync && sync) (0, react_dom.flushSync)(rerender);
					else rerender();
					(_a = options.onChange) == null || _a.call(options, instance2, sync);
				}
			};
			const [instance] = react.useState(() => {
				const v = new Virtualizer(resolvedOptions);
				return Object.assign(v, { containerRef: (node) => {
					const state = directRef.current;
					state.container = node;
					state.lastSize = null;
					if (node && state.enabled) {
						const total = v.getTotalSize();
						state.lastSize = total;
						const axis = v.options.horizontal ? "width" : "height";
						node.style[axis] = `${total}px`;
					}
				} });
			});
			instance.setOptions(resolvedOptions);
			useIsomorphicLayoutEffect(() => {
				return instance._didMount();
			}, []);
			useIsomorphicLayoutEffect(() => {
				applyContainerSize(instance);
				return instance._willUpdate();
			});
			useIsomorphicLayoutEffect(() => {
				applyDirectStyles(instance);
			});
			return instance;
		}
		function useVirtualizer(options) {
			return useVirtualizerBase({
				observeElementRect,
				observeElementOffset,
				scrollToFn: elementScroll,
				...options
			});
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/base.js
		var Diff = class {
			diff(oldStr, newStr, options = {}) {
				let callback;
				if (typeof options === "function") {
					callback = options;
					options = {};
				} else if ("callback" in options) callback = options.callback;
				const oldString = this.castInput(oldStr, options);
				const newString = this.castInput(newStr, options);
				const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
				const newTokens = this.removeEmpty(this.tokenize(newString, options));
				return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
			}
			diffWithOptionsObj(oldTokens, newTokens, options, callback) {
				var _a;
				const done = (value) => {
					value = this.postProcess(value, options);
					if (callback) {
						setTimeout(function() {
							callback(value);
						}, 0);
						return;
					} else return value;
				};
				const newLen = newTokens.length, oldLen = oldTokens.length;
				let editLength = 1;
				let maxEditLength = newLen + oldLen;
				if (options.maxEditLength != null) maxEditLength = Math.min(maxEditLength, options.maxEditLength);
				const maxExecutionTime = (_a = options.timeout) !== null && _a !== void 0 ? _a : Infinity;
				const abortAfterTimestamp = Date.now() + maxExecutionTime;
				const bestPath = [{
					oldPos: -1,
					lastComponent: void 0
				}];
				let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
				if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
				let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
				const execEditLength = () => {
					for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
						let basePath;
						const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
						if (removePath) bestPath[diagonalPath - 1] = void 0;
						let canAdd = false;
						if (addPath) {
							const addPathNewPos = addPath.oldPos - diagonalPath;
							canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
						}
						const canRemove = removePath && removePath.oldPos + 1 < oldLen;
						if (!canAdd && !canRemove) {
							bestPath[diagonalPath] = void 0;
							continue;
						}
						if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) basePath = this.addToPath(addPath, true, false, 0, options);
						else basePath = this.addToPath(removePath, false, true, 1, options);
						newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
						if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
						else {
							bestPath[diagonalPath] = basePath;
							if (basePath.oldPos + 1 >= oldLen) maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
							if (newPos + 1 >= newLen) minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
						}
					}
					editLength++;
				};
				if (callback) (function exec() {
					setTimeout(function() {
						if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) return callback(void 0);
						if (!execEditLength()) exec();
					}, 0);
				})();
				else while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
					const ret = execEditLength();
					if (ret) return ret;
				}
			}
			addToPath(path, added, removed, oldPosInc, options) {
				const last = path.lastComponent;
				if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) return {
					oldPos: path.oldPos + oldPosInc,
					lastComponent: {
						count: last.count + 1,
						added,
						removed,
						previousComponent: last.previousComponent
					}
				};
				else return {
					oldPos: path.oldPos + oldPosInc,
					lastComponent: {
						count: 1,
						added,
						removed,
						previousComponent: last
					}
				};
			}
			extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
				const newLen = newTokens.length, oldLen = oldTokens.length;
				let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
				while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
					newPos++;
					oldPos++;
					commonCount++;
					if (options.oneChangePerToken) basePath.lastComponent = {
						count: 1,
						previousComponent: basePath.lastComponent,
						added: false,
						removed: false
					};
				}
				if (commonCount && !options.oneChangePerToken) basePath.lastComponent = {
					count: commonCount,
					previousComponent: basePath.lastComponent,
					added: false,
					removed: false
				};
				basePath.oldPos = oldPos;
				return newPos;
			}
			equals(left, right, options) {
				if (options.comparator) return options.comparator(left, right);
				else return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
			}
			removeEmpty(array) {
				const ret = [];
				for (let i = 0; i < array.length; i++) if (array[i]) ret.push(array[i]);
				return ret;
			}
			castInput(value, options) {
				return value;
			}
			tokenize(value, options) {
				return Array.from(value);
			}
			join(chars) {
				return chars.join("");
			}
			postProcess(changeObjects, options) {
				return changeObjects;
			}
			get useLongestToken() {
				return false;
			}
			buildValues(lastComponent, newTokens, oldTokens) {
				const components = [];
				let nextComponent;
				while (lastComponent) {
					components.push(lastComponent);
					nextComponent = lastComponent.previousComponent;
					delete lastComponent.previousComponent;
					lastComponent = nextComponent;
				}
				components.reverse();
				const componentLen = components.length;
				let componentPos = 0, newPos = 0, oldPos = 0;
				for (; componentPos < componentLen; componentPos++) {
					const component = components[componentPos];
					if (!component.removed) {
						if (!component.added && this.useLongestToken) {
							let value = newTokens.slice(newPos, newPos + component.count);
							value = value.map(function(value, i) {
								const oldValue = oldTokens[oldPos + i];
								return oldValue.length > value.length ? oldValue : value;
							});
							component.value = this.join(value);
						} else component.value = this.join(newTokens.slice(newPos, newPos + component.count));
						newPos += component.count;
						if (!component.added) oldPos += component.count;
					} else {
						component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
						oldPos += component.count;
					}
				}
				return components;
			}
		};
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/character.js
		var CharacterDiff = class extends Diff {};
		new CharacterDiff();
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/util/string.js
		function longestCommonPrefix(str1, str2) {
			let i;
			for (i = 0; i < str1.length && i < str2.length; i++) if (str1[i] != str2[i]) return str1.slice(0, i);
			return str1.slice(0, i);
		}
		function longestCommonSuffix(str1, str2) {
			let i;
			if (!str1 || !str2 || str1[str1.length - 1] != str2[str2.length - 1]) return "";
			for (i = 0; i < str1.length && i < str2.length; i++) if (str1[str1.length - (i + 1)] != str2[str2.length - (i + 1)]) return str1.slice(-i);
			return str1.slice(-i);
		}
		function replacePrefix(string, oldPrefix, newPrefix) {
			if (string.slice(0, oldPrefix.length) != oldPrefix) throw Error(`string ${JSON.stringify(string)} doesn't start with prefix ${JSON.stringify(oldPrefix)}; this is a bug`);
			return newPrefix + string.slice(oldPrefix.length);
		}
		function replaceSuffix(string, oldSuffix, newSuffix) {
			if (!oldSuffix) return string + newSuffix;
			if (string.slice(-oldSuffix.length) != oldSuffix) throw Error(`string ${JSON.stringify(string)} doesn't end with suffix ${JSON.stringify(oldSuffix)}; this is a bug`);
			return string.slice(0, -oldSuffix.length) + newSuffix;
		}
		function removePrefix(string, oldPrefix) {
			return replacePrefix(string, oldPrefix, "");
		}
		function removeSuffix(string, oldSuffix) {
			return replaceSuffix(string, oldSuffix, "");
		}
		function maximumOverlap(string1, string2) {
			return string2.slice(0, overlapCount(string1, string2));
		}
		function overlapCount(a, b) {
			let startA = 0;
			if (a.length > b.length) startA = a.length - b.length;
			let endB = b.length;
			if (a.length < b.length) endB = a.length;
			const map = Array(endB);
			let k = 0;
			map[0] = 0;
			for (let j = 1; j < endB; j++) {
				if (b[j] == b[k]) map[j] = map[k];
				else map[j] = k;
				while (k > 0 && b[j] != b[k]) k = map[k];
				if (b[j] == b[k]) k++;
			}
			k = 0;
			for (let i = startA; i < a.length; i++) {
				while (k > 0 && a[i] != b[k]) k = map[k];
				if (a[i] == b[k]) k++;
			}
			return k;
		}
		/**
		* Split a string into segments using a word segmenter, merging consecutive
		* segments if they are both whitespace segments. Whitespace segments can
		* appear adjacent to one another for two reasons:
		* - newlines always get their own segment
		* - where a diacritic is attached to a whitespace character in the text, the
		*   segment ends after the diacritic, so e.g. " \u0300 " becomes two segments.
		* This function therefore runs the segmenter's .segment() method and then
		* merges consecutive segments of whitespace into a single part.
		*/
		function segment(string, segmenter) {
			const parts = [];
			for (const segmentObj of Array.from(segmenter.segment(string))) {
				const segment = segmentObj.segment;
				if (parts.length && /\s/.test(parts[parts.length - 1]) && /\s/.test(segment)) parts[parts.length - 1] += segment;
				else parts.push(segment);
			}
			return parts;
		}
		function trailingWs(string, segmenter) {
			if (segmenter) return leadingAndTrailingWs(string, segmenter)[1];
			let i;
			for (i = string.length - 1; i >= 0; i--) if (!string[i].match(/\s/)) break;
			return string.substring(i + 1);
		}
		function leadingWs(string, segmenter) {
			if (segmenter) return leadingAndTrailingWs(string, segmenter)[0];
			const match = string.match(/^\s*/);
			return match ? match[0] : "";
		}
		function leadingAndTrailingWs(string, segmenter) {
			if (!segmenter) return [leadingWs(string), trailingWs(string)];
			if (segmenter.resolvedOptions().granularity != "word") throw new Error("The segmenter passed must have a granularity of \"word\"");
			const segments = segment(string, segmenter);
			const firstSeg = segments[0];
			const lastSeg = segments[segments.length - 1];
			return [/\s/.test(firstSeg) ? firstSeg : "", /\s/.test(lastSeg) ? lastSeg : ""];
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/word.js
		const extendedWordChars = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
		const tokenizeIncludingWhitespace = new RegExp(`[${extendedWordChars}]+|\\s+|[^${extendedWordChars}]`, "ug");
		var WordDiff = class extends Diff {
			equals(left, right, options) {
				if (options.ignoreCase) {
					left = left.toLowerCase();
					right = right.toLowerCase();
				}
				return left.trim() === right.trim();
			}
			tokenize(value, options = {}) {
				let parts;
				if (options.intlSegmenter) {
					const segmenter = options.intlSegmenter;
					if (segmenter.resolvedOptions().granularity != "word") throw new Error("The segmenter passed must have a granularity of \"word\"");
					parts = segment(value, segmenter);
				} else parts = value.match(tokenizeIncludingWhitespace) || [];
				const tokens = [];
				let prevPart = null;
				parts.forEach((part) => {
					if (/\s/.test(part)) if (prevPart == null) tokens.push(part);
					else tokens.push(tokens.pop() + part);
					else if (prevPart != null && /\s/.test(prevPart)) if (tokens[tokens.length - 1] == prevPart) tokens.push(tokens.pop() + part);
					else tokens.push(prevPart + part);
					else tokens.push(part);
					prevPart = part;
				});
				return tokens;
			}
			join(tokens) {
				return tokens.map((token, i) => {
					if (i == 0) return token;
					else return token.replace(/^\s+/, "");
				}).join("");
			}
			postProcess(changes, options) {
				if (!changes || options.oneChangePerToken) return changes;
				let lastKeep = null;
				let insertion = null;
				let deletion = null;
				changes.forEach((change) => {
					if (change.added) insertion = change;
					else if (change.removed) deletion = change;
					else {
						if (insertion || deletion) dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, change, options.intlSegmenter);
						lastKeep = change;
						insertion = null;
						deletion = null;
					}
				});
				if (insertion || deletion) dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, null, options.intlSegmenter);
				return changes;
			}
		};
		new WordDiff();
		function dedupeWhitespaceInChangeObjects(startKeep, deletion, insertion, endKeep, segmenter) {
			if (deletion && insertion) {
				const [oldWsPrefix, oldWsSuffix] = leadingAndTrailingWs(deletion.value, segmenter);
				const [newWsPrefix, newWsSuffix] = leadingAndTrailingWs(insertion.value, segmenter);
				if (startKeep) {
					const commonWsPrefix = longestCommonPrefix(oldWsPrefix, newWsPrefix);
					startKeep.value = replaceSuffix(startKeep.value, newWsPrefix, commonWsPrefix);
					deletion.value = removePrefix(deletion.value, commonWsPrefix);
					insertion.value = removePrefix(insertion.value, commonWsPrefix);
				}
				if (endKeep) {
					const commonWsSuffix = longestCommonSuffix(oldWsSuffix, newWsSuffix);
					endKeep.value = replacePrefix(endKeep.value, newWsSuffix, commonWsSuffix);
					deletion.value = removeSuffix(deletion.value, commonWsSuffix);
					insertion.value = removeSuffix(insertion.value, commonWsSuffix);
				}
			} else if (insertion) {
				if (startKeep) {
					const ws = leadingWs(insertion.value, segmenter);
					insertion.value = insertion.value.substring(ws.length);
				}
				if (endKeep) {
					const ws = leadingWs(endKeep.value, segmenter);
					endKeep.value = endKeep.value.substring(ws.length);
				}
			} else if (startKeep && endKeep) {
				const newWsFull = leadingWs(endKeep.value, segmenter), [delWsStart, delWsEnd] = leadingAndTrailingWs(deletion.value, segmenter);
				const newWsStart = longestCommonPrefix(newWsFull, delWsStart);
				deletion.value = removePrefix(deletion.value, newWsStart);
				const newWsEnd = longestCommonSuffix(removePrefix(newWsFull, newWsStart), delWsEnd);
				deletion.value = removeSuffix(deletion.value, newWsEnd);
				endKeep.value = replacePrefix(endKeep.value, newWsFull, newWsEnd);
				startKeep.value = replaceSuffix(startKeep.value, newWsFull, newWsFull.slice(0, newWsFull.length - newWsEnd.length));
			} else if (endKeep) {
				const endKeepWsPrefix = leadingWs(endKeep.value, segmenter);
				const overlap = maximumOverlap(trailingWs(deletion.value, segmenter), endKeepWsPrefix);
				deletion.value = removeSuffix(deletion.value, overlap);
			} else if (startKeep) {
				const overlap = maximumOverlap(trailingWs(startKeep.value, segmenter), leadingWs(deletion.value, segmenter));
				deletion.value = removePrefix(deletion.value, overlap);
			}
		}
		var WordsWithSpaceDiff = class extends Diff {
			tokenize(value) {
				const regex = new RegExp(`(\\r?\\n)|[${extendedWordChars}]+|[^\\S\\n\\r]+|[^${extendedWordChars}]`, "ug");
				return value.match(regex) || [];
			}
		};
		new WordsWithSpaceDiff();
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/line.js
		var LineDiff = class extends Diff {
			constructor() {
				super(...arguments);
				this.tokenize = tokenize;
			}
			equals(left, right, options) {
				if (options.ignoreWhitespace) {
					if (!options.newlineIsToken || !left.includes("\n")) left = left.trim();
					if (!options.newlineIsToken || !right.includes("\n")) right = right.trim();
				} else if (options.ignoreNewlineAtEof && !options.newlineIsToken) {
					if (left.endsWith("\n")) left = left.slice(0, -1);
					if (right.endsWith("\n")) right = right.slice(0, -1);
				}
				return super.equals(left, right, options);
			}
		};
		const lineDiff = new LineDiff();
		function diffLines(oldStr, newStr, options) {
			return lineDiff.diff(oldStr, newStr, options);
		}
		function tokenize(value, options) {
			if (options.stripTrailingCr) value = value.replace(/\r\n/g, "\n");
			const retLines = [], linesAndNewlines = value.split(/(\n|\r\n)/);
			if (!linesAndNewlines[linesAndNewlines.length - 1]) linesAndNewlines.pop();
			for (let i = 0; i < linesAndNewlines.length; i++) {
				const line = linesAndNewlines[i];
				if (i % 2 && !options.newlineIsToken) retLines[retLines.length - 1] += line;
				else retLines.push(line);
			}
			return retLines;
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/sentence.js
		function isSentenceEndPunct(char) {
			return char == "." || char == "!" || char == "?";
		}
		var SentenceDiff = class extends Diff {
			tokenize(value) {
				var _a;
				const result = [];
				let tokenStartI = 0;
				for (let i = 0; i < value.length; i++) {
					if (i == value.length - 1) {
						result.push(value.slice(tokenStartI));
						break;
					}
					if (isSentenceEndPunct(value[i]) && value[i + 1].match(/\s/)) {
						result.push(value.slice(tokenStartI, i + 1));
						i = tokenStartI = i + 1;
						while ((_a = value[i + 1]) === null || _a === void 0 ? void 0 : _a.match(/\s/)) i++;
						result.push(value.slice(tokenStartI, i + 1));
						tokenStartI = i + 1;
					}
				}
				return result;
			}
		};
		new SentenceDiff();
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/css.js
		var CssDiff = class extends Diff {
			tokenize(value) {
				return value.split(/([{}:;,]|\s+)/);
			}
		};
		new CssDiff();
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/json.js
		var JsonDiff = class extends Diff {
			constructor() {
				super(...arguments);
				this.tokenize = tokenize;
			}
			get useLongestToken() {
				return true;
			}
			castInput(value, options) {
				const { undefinedReplacement, stringifyReplacer = (k, v) => typeof v === "undefined" ? undefinedReplacement : v } = options;
				return typeof value === "string" ? value : JSON.stringify(canonicalize(value, null, null, stringifyReplacer), null, "  ");
			}
			equals(left, right, options) {
				return super.equals(left.replace(/,([\r\n])/g, "$1"), right.replace(/,([\r\n])/g, "$1"), options);
			}
		};
		new JsonDiff();
		function canonicalize(obj, stack, replacementStack, replacer, key) {
			stack = stack || [];
			replacementStack = replacementStack || [];
			if (replacer) obj = replacer(key === void 0 ? "" : key, obj);
			let i;
			for (i = 0; i < stack.length; i += 1) if (stack[i] === obj) return replacementStack[i];
			let canonicalizedObj;
			if ("[object Array]" === Object.prototype.toString.call(obj)) {
				stack.push(obj);
				canonicalizedObj = new Array(obj.length);
				replacementStack.push(canonicalizedObj);
				for (i = 0; i < obj.length; i += 1) canonicalizedObj[i] = canonicalize(obj[i], stack, replacementStack, replacer, String(i));
				stack.pop();
				replacementStack.pop();
				return canonicalizedObj;
			}
			if (obj && obj.toJSON) obj = obj.toJSON();
			if (typeof obj === "object" && obj !== null) {
				stack.push(obj);
				canonicalizedObj = {};
				replacementStack.push(canonicalizedObj);
				const sortedKeys = [];
				let key;
				for (key in obj)
 /* istanbul ignore else */
				if (Object.prototype.hasOwnProperty.call(obj, key)) sortedKeys.push(key);
				sortedKeys.sort();
				for (i = 0; i < sortedKeys.length; i += 1) {
					key = sortedKeys[i];
					canonicalizedObj[key] = canonicalize(obj[key], stack, replacementStack, replacer, key);
				}
				stack.pop();
				replacementStack.pop();
			} else canonicalizedObj = obj;
			return canonicalizedObj;
		}
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/diff/array.js
		var ArrayDiff = class extends Diff {
			tokenize(value) {
				return value.slice();
			}
			join(value) {
				return value;
			}
			removeEmpty(value) {
				return value;
			}
		};
		new ArrayDiff();
		//#endregion
		//#region ../../../node_modules/.pnpm/diff@9.0.0/node_modules/diff/libesm/patch/create.js
		function structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
			let optionsObj;
			if (!options) optionsObj = {};
			else if (typeof options === "function") optionsObj = { callback: options };
			else optionsObj = options;
			if (typeof optionsObj.context === "undefined") optionsObj.context = 4;
			const context = optionsObj.context;
			if (optionsObj.newlineIsToken) throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
			if (!optionsObj.callback) return diffLinesResultToPatch(diffLines(oldStr, newStr, optionsObj));
			else {
				const { callback } = optionsObj;
				diffLines(oldStr, newStr, Object.assign(Object.assign({}, optionsObj), { callback: (diff) => {
					callback(diffLinesResultToPatch(diff));
				} }));
			}
			function diffLinesResultToPatch(diff) {
				if (!diff) return;
				diff.push({
					value: "",
					lines: []
				});
				function contextLines(lines) {
					return lines.map(function(entry) {
						return " " + entry;
					});
				}
				const hunks = [];
				let oldRangeStart = 0, newRangeStart = 0, curRange = [], oldLine = 1, newLine = 1;
				for (let i = 0; i < diff.length; i++) {
					const current = diff[i], lines = current.lines || splitLines(current.value);
					current.lines = lines;
					if (current.added || current.removed) {
						if (!oldRangeStart) {
							const prev = diff[i - 1];
							oldRangeStart = oldLine;
							newRangeStart = newLine;
							if (prev) {
								curRange = context > 0 ? contextLines(prev.lines.slice(-context)) : [];
								oldRangeStart -= curRange.length;
								newRangeStart -= curRange.length;
							}
						}
						for (const line of lines) curRange.push((current.added ? "+" : "-") + line);
						if (current.added) newLine += lines.length;
						else oldLine += lines.length;
					} else {
						if (oldRangeStart) if (lines.length <= context * 2 && i < diff.length - 2) for (const line of contextLines(lines)) curRange.push(line);
						else {
							const contextSize = Math.min(lines.length, context);
							for (const line of contextLines(lines.slice(0, contextSize))) curRange.push(line);
							const hunk = {
								oldStart: oldRangeStart,
								oldLines: oldLine - oldRangeStart + contextSize,
								newStart: newRangeStart,
								newLines: newLine - newRangeStart + contextSize,
								lines: curRange
							};
							hunks.push(hunk);
							oldRangeStart = 0;
							newRangeStart = 0;
							curRange = [];
						}
						oldLine += lines.length;
						newLine += lines.length;
					}
				}
				for (const hunk of hunks) for (let i = 0; i < hunk.lines.length; i++) if (hunk.lines[i].endsWith("\n")) hunk.lines[i] = hunk.lines[i].slice(0, -1);
				else {
					hunk.lines.splice(i + 1, 0, "\\ No newline at end of file");
					i++;
				}
				return {
					oldFileName,
					newFileName,
					oldHeader,
					newHeader,
					hunks
				};
			}
		}
		/**
		* Split `text` into an array of lines, including the trailing newline character (where present)
		*/
		function splitLines(text) {
			const hasTrailingNl = text.endsWith("\n");
			const result = text.split("\n").map((line) => line + "\n");
			if (hasTrailingNl) result.pop();
			else result.push(result.pop().slice(0, -1));
			return result;
		}
		//#endregion
		//#region src/client/trajectory-record.ts
		/**
		* Resolve the identity that survives prepending older projected records.
		* @param cell - Projected trajectory record.
		* @returns Stable identity from the owning event or tool call, with a fixture fallback.
		*/
		function trajectoryRecordId(cell) {
			if (cell.recordId !== void 0) return cell.recordId;
			if (cell.callId !== void 0) return `${cell.kind}\u0000call\u0000${cell.callId}`;
			if (cell.sourceSeq !== void 0) return `${cell.kind}\u0000seq\u0000${cell.sourceSeq}`;
			return `${cell.kind}\u0000index\u0000${cell.index}`;
		}
		/**
		* Format a duration in milliseconds with thousands separators.
		* @param milliseconds - Duration in milliseconds, or `null` when absent.
		* @returns `—` when unknown, otherwise an integer-millisecond label.
		*/
		function formatDurationMillis(milliseconds) {
			if (milliseconds === null || !Number.isFinite(milliseconds)) return "—";
			return `${String(Math.round(milliseconds)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} ms`;
		}
		/**
		* Format an elapsed duration given in seconds as a millisecond label.
		* @param seconds - Duration seconds, or `null` when absent.
		* @returns `—` when unknown, otherwise an integer-millisecond label.
		*/
		function formatElapsedSeconds(seconds) {
			return formatDurationMillis(seconds === null ? null : seconds * 1e3);
		}
		//#endregion
		//#region src/client/trajectory-virtual-rows.ts
		const CONTENT_ROW_HEIGHT = 30;
		const COLLAPSED_SUMMARY_HEIGHT = 20;
		const TERMINAL_BOUNDARY_HEIGHT = 9;
		/**
		* Derive the DOM-safe row identity shared by React, the virtualizer, and
		* browser scroll contracts.
		* @param record - Display record whose identity is required.
		* @returns Stable record identity with a suffix for synthetic fold summaries.
		*/
		function trajectoryVirtualRecordKey(record) {
			const identity = encodeURIComponent(trajectoryRecordId(record.cell));
			return record.collapsedSummaryKind === void 0 ? identity : `${identity}\u0000summary\u0000${record.collapsedSummaryKind}`;
		}
		/**
		* Attach separator-only records to the next content row so the virtualizer
		* never owns a zero-height item. A terminal separator retains its CSS-owned
		* lower-marker clearance as a standalone item.
		* @param records - Final search/fold projection in ledger order.
		* @returns Measurable virtual rows with original logical positions retained.
		*/
		function groupTrajectoryVirtualRows(records) {
			const rows = [];
			let pending = [];
			for (const [logicalIndex, record] of records.entries()) {
				const entry = {
					logicalIndex,
					record
				};
				if (record.cell.requestOnly === true) {
					pending.push(entry);
					continue;
				}
				const entries = [...pending, entry];
				pending = [];
				rows.push({
					entries,
					height: record.collapsedSummaryKind === void 0 ? CONTENT_ROW_HEIGHT : COLLAPSED_SUMMARY_HEIGHT,
					key: trajectoryVirtualRecordKey(record)
				});
			}
			if (pending.length > 0) rows.push({
				entries: pending,
				height: TERMINAL_BOUNDARY_HEIGHT,
				key: pending.map((candidate) => trajectoryVirtualRecordKey(candidate.record)).join("|")
			});
			return rows;
		}
		//#endregion
		//#region src/client/trajectory-preview.ts
		/** Bounded Markdown-to-text projection shared by trajectory consumers. */
		const PREVIEW_SOURCE_CHARACTERS = 2048;
		const PREVIEW_OUTPUT_CHARACTERS = 512;
		/**
		* Build a bounded one-line preview without parsing the complete Markdown document.
		* @param text - Untrusted message, reasoning, payload, or result text.
		* @returns A compact preview capped independently from the retained source.
		*/
		function trajectoryPreviewText(text) {
			const source = text.slice(0, PREVIEW_SOURCE_CHARACTERS);
			const compact = (0, _deepseek_ai_dsh_client_ui_primitives.extractMarkdownPlainText)(source).replace(/\s+/g, " ").trim();
			const preview = compact.slice(0, PREVIEW_OUTPUT_CHARACTERS).trimEnd();
			return source.length < text.length || preview.length < compact.length ? `${preview}…` : preview;
		}
		//#endregion
		//#region \0dsh-css:E:\FXS\APP\DSH\packages\client\ui-trajectory\src\client\TrajectoryTable.module.css.mjs
		const css$3 = ".afkSkq_split{--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);background:var(--dsw-alias-bg-layer-1);flex:1;width:100%;min-height:0;display:flex;position:relative;overflow:hidden;container-type:inline-size}.afkSkq_tablePane{min-width:0;padding-bottom:var(--dsh-trajectory-bottom-clearance,0px);flex:1;position:relative;overflow:hidden auto;container:afkSkq_trajectory-table/inline-size}.afkSkq_historyLoading{z-index:5;pointer-events:none;height:0;position:sticky;top:0;overflow:visible}.afkSkq_historyLoadingBar{box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);width:100%;height:30px;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);justify-content:center;align-items:center;gap:6px;display:flex}.afkSkq_historyLoadingSpinner{box-sizing:border-box;border:1.5px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-state-business-primary);border-radius:50%;width:10px;height:10px;animation:.7s linear infinite afkSkq_history-loading-spin}.afkSkq_table tbody .afkSkq_historyLoadRow td{height:30px;padding:0}.afkSkq_table tbody .afkSkq_historyLoadRow+tr[data-turn-start=true] td:before{content:none}.afkSkq_historyLoadButton{background:var(--dsw-alias-bg-layer-1);width:100%;height:29px;color:var(--dsw-alias-label-secondary);cursor:pointer;font:var(--dsw-font-xxs-12);border:0;justify-content:center;align-items:center;gap:6px;display:flex}.afkSkq_historyLoadButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.afkSkq_historyLoadButton:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px}.afkSkq_historyLoadButton:disabled{cursor:default}.afkSkq_visuallyHidden{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.afkSkq_table:not([data-scroll-ready=true]){visibility:hidden}@keyframes afkSkq_history-loading-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.afkSkq_historyLoadingSpinner{animation:none}}.afkSkq_table{--trajectory-turn-accent:color-mix(in srgb, var(--dsw-static-blue-500) 22%, var(--dsw-alias-bg-layer-1));border-spacing:0;table-layout:fixed;width:100%;min-width:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);font:var(--dsw-font-xxs-12)}.afkSkq_eventColumn{width:122px}.afkSkq_contentColumn{width:auto}.afkSkq_table th{z-index:3;box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l2);height:30px;color:var(--dsw-alias-label-tertiary);background:var(--dsw-specific-sidebar-fill);font:var(--dsw-font-xxs-12);text-align:left;text-overflow:ellipsis;user-select:none;white-space:nowrap;padding:0 8px;font-weight:500;position:sticky;top:0;overflow:hidden}.afkSkq_eventHeader{text-align:right!important;padding-right:4px!important}.afkSkq_table td{box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l1);text-overflow:ellipsis;white-space:nowrap;height:30px;padding:0 8px;overflow:hidden}.afkSkq_table tbody .afkSkq_virtualSpacer{pointer-events:none}.afkSkq_table tbody .afkSkq_virtualSpacer td{height:var(--trajectory-virtual-spacer-height);border:0;padding:0}.afkSkq_table tbody tr:not([data-collapsed-summary]):not([data-virtual-spacer]):not([data-history-load]){cursor:default;transition:background-color .12s var(--ds-ease-in-out), opacity .12s var(--ds-ease-in-out);outline:none}.afkSkq_table tbody tr[data-timeline-focus=outside]{opacity:.24}.afkSkq_table tbody tr:not([data-collapsed-summary]):not([data-virtual-spacer]):not([data-history-load]):not([data-selected=true]):hover{background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_table tbody tr[data-request-only=true]:hover{background:0 0}.afkSkq_table tbody tr[data-request-only=true] td{border-bottom:0;height:0;padding-top:0;padding-bottom:0}.afkSkq_table tbody tr[data-terminal-request-boundary=true] td{height:9px}.afkSkq_table tbody tr[data-request-only=true] .afkSkq_turnRail{top:-15px;bottom:0}.afkSkq_table tbody tr:not([data-collapsed-summary]):focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-state-business-primary)}.afkSkq_table tbody tr[data-selected=true]{background:var(--dsw-alias-interactive-bg-active)}.afkSkq_requestBoundaryControl{--request-boundary-base-left:12px;z-index:6;top:-8px;left:calc(var(--request-boundary-base-left) + var(--request-boundary-offset,0px));cursor:pointer;background:0 0;border:0;width:16px;height:16px;padding:0;position:absolute}.afkSkq_requestBoundaryControl:before{background:var(--dsw-alias-label-caption);width:5px;height:5px;box-shadow:0 0 0 2px var(--dsw-alias-bg-layer-1), 0 0 0 3px transparent;content:\"\";transition:background .12s var(--ds-ease-in-out), box-shadow .12s var(--ds-ease-in-out);border-radius:50%;position:absolute;top:5.5px;left:5.5px}.afkSkq_requestBoundaryControl:after{border:1px solid var(--dsw-alias-border-l1);width:max-content;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);content:attr(data-label);font:9px/12px var(--ds-font-family-code);opacity:0;pointer-events:none;transition:opacity .12s var(--ds-ease-in-out), transform .12s var(--ds-ease-in-out);user-select:none;white-space:nowrap;border-radius:2px;padding:0 4px;position:absolute;top:2px;left:17px;transform:translate(-2px);box-shadow:0 2px 6px #0000001f}.afkSkq_requestBoundaryControl:hover:before,.afkSkq_requestBoundaryControl:focus-visible:before{background:var(--dsw-alias-brand-primary-new-colorprimary-new-color)}.afkSkq_requestBoundaryControlActive:before,.afkSkq_requestBoundaryControlActive:hover:before,.afkSkq_requestBoundaryControlActive:focus-visible:before{background:color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color) 18%, var(--dsw-alias-bg-layer-1));box-shadow:0 0 0 1.5px var(--dsw-alias-brand-primary-new-colorprimary-new-color)}.afkSkq_requestBoundaryControl[data-request-status=error]:before,.afkSkq_requestBoundaryControl[data-request-status=error]:hover:before,.afkSkq_requestBoundaryControl[data-request-status=error]:focus-visible:before{background:var(--dsw-alias-state-error-primary)}.afkSkq_requestBoundaryControl:hover:after,.afkSkq_requestBoundaryControl:focus-visible:after{opacity:1;transform:translate(0)}.afkSkq_requestBoundaryControl:focus-visible{outline:none}.afkSkq_table tbody tr:has(.afkSkq_requestBoundaryControl:hover):not([data-selected=true]){background:0 0}.afkSkq_event{position:relative}.afkSkq_turnRail,.afkSkq_selectionRail{background:var(--dsw-alias-brand-primary-new-colorprimary-new-color);pointer-events:none;position:absolute;left:0}.afkSkq_turnRail{z-index:4;background:var(--trajectory-turn-accent);width:2px;top:-1px;bottom:-1px}.afkSkq_table tbody tr[data-turn-end=true] .afkSkq_turnRail{bottom:0}.afkSkq_selectionRail{z-index:5;width:3px;top:0;bottom:0}.afkSkq_table tbody tr[data-error=true] .afkSkq_turnRail{background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 22%, var(--dsw-alias-bg-layer-1))}.afkSkq_table tbody tr[data-error=true] .afkSkq_selectionRail{background:var(--dsw-alias-state-error-primary)}.afkSkq_table tbody tr[data-turn-start=true] td{position:relative;overflow:visible}.afkSkq_table tbody tr[data-turn-start=true]:not(:first-child) td:before{z-index:1;background:var(--dsw-alias-border-l1);content:\"\";pointer-events:none;height:2px;position:absolute;top:0;left:0;right:0;transform:translateY(-50%)}.afkSkq_event{padding-left:36px!important;padding-right:4px!important;overflow:visible!important}.afkSkq_turnLabel{z-index:3;box-sizing:border-box;width:max-content;color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-module-platform);font:8px/10px var(--ds-font-family-code);font-variant-numeric:tabular-nums;user-select:none;white-space:nowrap;border-radius:0 0 2px;flex:none;align-items:center;padding:1px 5px;display:inline-grid;position:absolute;top:0;left:0}.afkSkq_turnLabelFull,.afkSkq_turnLabelCompact{opacity:1;white-space:nowrap;grid-area:1/1;max-width:64px;overflow:hidden}.afkSkq_turnLabelCompact{opacity:0;max-width:0}.afkSkq_turnLabelActive{color:color-mix(in srgb, var(--dsw-static-blue-500) 55%, var(--dsw-alias-label-tertiary));background:var(--trajectory-turn-accent)}.afkSkq_eventInner{justify-content:flex-start;align-items:center;min-width:0;height:100%;display:flex}.afkSkq_kindSlot{flex:none;justify-content:flex-end;align-items:flex-end;width:76px;display:flex}.afkSkq_kindSlot [role=tooltip]{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);box-shadow:var(--dsw-shadow-lv2);color:var(--dsw-alias-label-primary)}.afkSkq_content{color:var(--dsw-alias-label-primary);padding-left:4px!important}.afkSkq_kindTag{box-sizing:border-box;letter-spacing:.035em;user-select:none;border:1px solid #0000;border-radius:4px;flex:none;align-items:center;height:19px;padding:0 5px;font-size:10px;font-weight:650;line-height:16px;display:inline-flex}.afkSkq_kindTagIcon{opacity:0;flex:none;justify-content:center;align-items:center;width:0;height:13px;display:inline-flex;overflow:hidden;transform:scale(.8)}.afkSkq_kindTagLabel{opacity:1;white-space:nowrap;max-width:72px;display:inline-block;overflow:hidden}.afkSkq_table .afkSkq_kindSlot .afkSkq_message{justify-content:center;width:100%}@container afkSkq_trajectory-table (width<=620px){.afkSkq_eventColumn{width:50px}.afkSkq_event{padding-left:28px!important;padding-right:3px!important}.afkSkq_requestBoundaryControl{--request-boundary-base-left:6px}.afkSkq_kindSlot{width:19px}.afkSkq_kindTag,.afkSkq_table .afkSkq_kindSlot .afkSkq_message{justify-content:center;width:19px;padding-left:0;padding-right:0}.afkSkq_kindTagIcon{opacity:1;width:13px;transform:scale(1)}.afkSkq_kindTagLabel,.afkSkq_turnLabelFull{opacity:0;max-width:0}.afkSkq_turnLabelCompact{opacity:1;max-width:64px}}@media (prefers-reduced-motion:no-preference){.afkSkq_eventColumn,.afkSkq_event,.afkSkq_requestBoundaryControl,.afkSkq_kindSlot,.afkSkq_kindTag,.afkSkq_kindTagIcon,.afkSkq_kindTagLabel,.afkSkq_turnLabelFull,.afkSkq_turnLabelCompact{transition-duration:.18s;transition-timing-function:var(--ds-ease-in-out)}.afkSkq_eventColumn,.afkSkq_kindSlot{transition-property:width}.afkSkq_event{transition-property:padding-right,padding-left}.afkSkq_requestBoundaryControl{transition-property:left}.afkSkq_kindTag{transition-property:padding-right,padding-left}.afkSkq_kindTagIcon{transition-property:width,opacity,transform}.afkSkq_kindTagLabel,.afkSkq_turnLabelFull,.afkSkq_turnLabelCompact{transition-property:max-width,opacity}}.afkSkq_user{color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-state-business-tertiary)}.afkSkq_systemNeutral{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-module-platform)}.afkSkq_contextGreen{color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 68%, var(--dsw-alias-label-secondary));background:var(--dsw-alias-state-success-tertiary)}.afkSkq_compacted{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-module-platform)}.afkSkq_compactedSummary{font:var(--dsw-font-xs-13);margin-top:12px;padding:0 0 14px}.afkSkq_promptDiffSections{flex-direction:column;gap:14px;max-height:100%;padding:10px 14px 14px;display:flex;overflow:auto}.afkSkq_promptDiffSection{min-width:0}.afkSkq_promptDiffTitle{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-strong-13);user-select:none;margin:0 0 6px}.afkSkq_promptDiff{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);font:11px/17px var(--ds-font-family-code);white-space:pre;margin:0;overflow:auto}.afkSkq_promptDiff span{min-width:max-content;padding:0 6px;display:block}.afkSkq_promptDiffLinemeta{color:var(--dsw-alias-label-caption);background:var(--dsw-alias-bg-module-platform);user-select:none}.afkSkq_promptDiffLinecontext{color:var(--dsw-alias-label-secondary)}.afkSkq_promptDiffLineadded{color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 72%, var(--dsw-alias-label-primary));background:var(--dsw-alias-state-success-tertiary)}.afkSkq_promptDiffLineremoved{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-layer-1))}.afkSkq_assistantVioletBright{color:color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color) 60%, var(--dsw-alias-state-error-secondary));background:color-mix(in srgb, color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color) 55%, var(--dsw-alias-state-error-secondary)) 15%, var(--dsw-alias-bg-layer-1))}.afkSkq_toolAmber{color:var(--dsw-alias-state-warn-label);background:var(--dsw-alias-state-warn-tertiary)}.afkSkq_subtoolAmber{color:color-mix(in srgb, var(--dsw-alias-state-warn-label) 62%, var(--dsw-alias-label-tertiary));background:color-mix(in srgb, var(--dsw-alias-state-warn-tertiary) 58%, var(--dsw-alias-bg-layer-1))}.afkSkq_contentText{text-overflow:ellipsis;white-space:nowrap;min-width:0;display:block;overflow:hidden}.afkSkq_toolCallOnly{color:var(--dsw-alias-label-tertiary)}.afkSkq_table tbody tr[data-collapsed-summary=turn] td,.afkSkq_table tbody tr[data-collapsed-summary=assistant] td{height:20px}.afkSkq_table tbody tr[data-collapsed-summary]{cursor:pointer;transition:background-color .12s var(--ds-ease-in-out);outline:none}.afkSkq_table tbody tr[data-collapsed-summary]:hover{background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_table tbody tr[data-collapsed-summary]:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-state-business-primary)}.afkSkq_collapsedTurnContent{min-width:0;color:var(--dsw-alias-label-secondary);align-items:center;font-size:12px;line-height:16px;display:flex}.afkSkq_collapsedTurnEllipsis{color:var(--dsw-alias-label-tertiary);user-select:none;flex:none;margin-right:6px;font-weight:600}.afkSkq_collapsedTurnText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.afkSkq_resultPreview{grid-template-columns:clamp(180px, var(--trajectory-tool-request-width,calc(36cqw - 56px)), 480px) minmax(0, 1fr);align-items:center;gap:8px;min-width:0;display:grid}.afkSkq_resultRequest,.afkSkq_inlineResultText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.afkSkq_toolCallNameTypeface{color:var(--dsw-alias-label-primary);font:400 12px/18px Menlo,Consolas,Liberation Mono,PingFang SC,Microsoft YaHei}.afkSkq_toolCallPayload{color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--ds-font-family-code);margin-left:7px}.afkSkq_table tbody tr[data-kind=tool] .afkSkq_contentText,.afkSkq_table tbody tr[data-kind=subtool] .afkSkq_contentText,.afkSkq_table tbody tr[data-kind=tool] .afkSkq_resultPreview,.afkSkq_table tbody tr[data-kind=subtool] .afkSkq_resultPreview{font-family:var(--ds-font-family-code);font-size:12px}.afkSkq_table tbody tr[data-kind=subtool] .afkSkq_content{padding-left:26px}.afkSkq_inlineResult{min-width:0;color:var(--dsw-alias-label-secondary);align-items:center;display:flex}.afkSkq_noOutputText{color:var(--dsw-alias-label-caption)}.afkSkq_arrow{color:var(--dsw-alias-label-caption);flex:none;margin-right:8px}.afkSkq_error,.afkSkq_overview dd.afkSkq_error,.afkSkq_details .afkSkq_errorPayload{color:var(--dsw-alias-state-error-primary)}.afkSkq_details .afkSkq_errorPayload .afkSkq_resultBlockText{color:inherit}.afkSkq_details .afkSkq_jsonPayload.afkSkq_errorPayload,.afkSkq_details .afkSkq_jsonPreview.afkSkq_errorPayload{--json-tree-property:var(--dsw-alias-state-error-primary);--json-tree-string:var(--dsw-alias-state-error-primary);--json-tree-number:var(--dsw-alias-state-error-primary);--json-tree-keyword:var(--dsw-alias-state-error-primary);--json-tree-punctuation:var(--dsw-alias-state-error-primary);--json-tree-icon:var(--dsw-alias-state-error-primary)}.afkSkq_details{border-left:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);flex-direction:column;flex:none;width:clamp(320px,38%,440px);min-width:0;max-width:calc(100% - 280px);min-height:0;display:flex;position:relative}.afkSkq_detailsResizeHandle{z-index:6;cursor:col-resize;touch-action:none;user-select:none;background:0 0;border:0;width:8px;padding:0;position:absolute;top:0;bottom:0;left:-4px}.afkSkq_detailsResizeHandle:focus-visible{outline:none}.afkSkq_detailsHeader{box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l2);flex:none;justify-content:space-between;align-items:center;height:42px;padding:0 8px 0 12px;display:flex}.afkSkq_detailsTitle{min-width:0;color:var(--dsw-alias-label-primary);align-items:center;gap:8px;display:flex}.afkSkq_requestDetailsDot{background:var(--dsw-alias-label-secondary);border-radius:50%;flex:none;width:5px;height:5px}.afkSkq_requestDetailsName{font:500 12px/16px var(--ds-font-family-code);flex:none}.afkSkq_detailsLocation{min-width:0;color:var(--dsw-alias-label-tertiary);font:11px/16px var(--ds-font-family-code);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.afkSkq_close{width:28px;height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:0;border-radius:6px;flex:none;justify-content:center;align-items:center;padding:0;font-size:18px;line-height:18px;display:inline-flex}.afkSkq_close:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_detailTabs{box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l2);overscroll-behavior-x:contain;scrollbar-width:none;white-space:nowrap;flex:none;gap:1px;width:100%;min-width:0;max-width:100%;height:34px;padding:0 8px;display:flex;overflow:auto hidden}.afkSkq_detailTabs::-webkit-scrollbar{display:none}.afkSkq_detailTab{color:var(--dsw-alias-label-tertiary);cursor:pointer;font:var(--dsw-font-xs-13);background:0 0;border:0;flex:none;padding:0 9px;position:relative}.afkSkq_detailTab:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_detailTabActive{color:var(--dsw-alias-state-business-primary)}.afkSkq_detailTabActive:after{background:var(--dsw-alias-state-business-primary);content:\"\";border-radius:1px 1px 0 0;height:2px;position:absolute;bottom:0;left:9px;right:9px}.afkSkq_close:focus-visible,.afkSkq_detailTab:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:-1px}.afkSkq_detailBody{min-height:0;padding-bottom:var(--dsh-trajectory-bottom-clearance,0px);scrollbar-gutter:stable;flex:1;overflow:hidden auto}.afkSkq_detailBodySummary{box-sizing:border-box;padding-bottom:calc(12px + var(--dsh-trajectory-bottom-clearance,0px));flex-direction:column;display:flex;overflow:hidden}.afkSkq_detailBodySummary>.afkSkq_overview{overscroll-behavior:contain;flex:0 auto;min-height:0;overflow:auto}.afkSkq_detailBodySummary>.afkSkq_compactedSummary{flex:1;min-height:0;overflow:auto}.afkSkq_summaryScrollRegion{--dsh-scrollbar-thumb:transparent;--dsh-scrollbar-thumb-hover:transparent}.afkSkq_summaryScrollRegion:hover,.afkSkq_summaryScrollRegion:focus-within{--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}.afkSkq_compactedSummary .afkSkq_markdownPayload{padding-right:18px}.afkSkq_overview{font:var(--dsw-font-xs-13);margin:0;padding:8px 0}.afkSkq_overviewParentLinks{gap:14px;display:flex}.afkSkq_overviewHierarchyNavLink{all:unset;color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;opacity:1;align-items:center;gap:1px;display:inline-flex}.afkSkq_overviewHierarchyNavLink:hover{color:var(--dsw-alias-label-primary)}.afkSkq_overviewHierarchyJumpIconTight{color:var(--dsw-alias-label-caption);flex:none}.afkSkq_overviewHierarchyNavLink:hover .afkSkq_overviewHierarchyJumpIconTight,.afkSkq_overviewHierarchyNavLink:focus-visible .afkSkq_overviewHierarchyJumpIconTight{color:var(--dsw-alias-label-primary)}.afkSkq_overviewHierarchyNavLink:focus-visible{color:var(--dsw-alias-label-primary);outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:2px}.afkSkq_overview>div{grid-template-columns:94px minmax(0,1fr);align-items:center;min-height:22px;padding:0 14px;display:grid}.afkSkq_overview>.afkSkq_requestTokenDetail dt{padding-left:12px}.afkSkq_usagePanel{padding:4px 0 10px}.afkSkq_usageGroup+.afkSkq_usageGroup{margin-top:8px}.afkSkq_usageHeading{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-strong-13);user-select:none;margin:0;padding:4px 14px 1px}.afkSkq_usageGroup .afkSkq_overview{padding:0}.afkSkq_overview dt{color:var(--dsw-alias-label-tertiary)}.afkSkq_overview dd{min-width:0;color:var(--dsw-alias-label-primary);text-overflow:ellipsis;white-space:nowrap;margin:0;overflow:hidden}.afkSkq_timestampToggle{all:unset;color:inherit;cursor:pointer;font:inherit;user-select:text}.afkSkq_timestampToggle:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:2px}.afkSkq_overviewSections{border-top:0;flex-direction:column;flex:1;min-height:min-content;display:flex;overflow:hidden}.afkSkq_overviewSection{flex-direction:column;flex:1 1 0;min-height:28px;max-height:max-content;display:flex;overflow:hidden}.afkSkq_overviewSection+.afkSkq_overviewSection{padding-top:8px}.afkSkq_overviewHeading{box-sizing:border-box;width:100%;height:28px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);font:var(--dsw-font-xs-strong-13);user-select:none;flex:none;align-items:flex-end;margin:0;padding:0 0 3px 14px;display:flex}.afkSkq_overviewTitle{width:max-content;height:auto;color:inherit;cursor:pointer;font:inherit;user-select:none;background:0 0;border:0;flex:none;align-items:center;gap:3px;padding:0;line-height:1;display:inline-flex}.afkSkq_overviewTitleIcon{color:var(--dsw-alias-label-caption);flex:none}.afkSkq_overviewTitle:hover .afkSkq_overviewTitleIcon{color:var(--dsw-alias-label-primary)}.afkSkq_overviewTitle:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:2px}.afkSkq_overviewTitle:focus-visible .afkSkq_overviewTitleIcon{color:var(--dsw-alias-state-business-primary)}.afkSkq_overviewPreview{overscroll-behavior:contain;background:var(--dsw-alias-bg-layer-1);flex:1;min-height:0;overflow:auto}.afkSkq_overviewPreview>:last-child{margin-bottom:0;padding-bottom:0}.afkSkq_overviewPreview .afkSkq_jsonPreview>:first-child,.afkSkq_overviewPreview .afkSkq_schemaTree>:first-child{padding-bottom:0}.afkSkq_overviewPreview .afkSkq_schemaTree{margin-bottom:0}.afkSkq_overviewPreview .afkSkq_overview{padding:2px 0 0}.afkSkq_overviewPreview .afkSkq_overview>div{min-height:22px}.afkSkq_markdownPreview,.afkSkq_markdownPayload{color:var(--dsw-alias-label-primary)}.afkSkq_markdownPreview>div,.afkSkq_markdownPayload>div{font:var(--dsw-font-xs-13);gap:8px}.afkSkq_markdownPreview>div h1,.afkSkq_markdownPayload>div h1{font:600 16px/22px var(--dsw-font-family)}.afkSkq_markdownPreview>div h2,.afkSkq_markdownPayload>div h2{font:600 15px/22px var(--dsw-font-family)}.afkSkq_markdownPreview>div :where(h3,h4,h5,h6),.afkSkq_markdownPayload>div :where(h3,h4,h5,h6){font:600 14px/20px var(--dsw-font-family)}.afkSkq_markdownPreview>div :not(pre)>code,.afkSkq_markdownPayload>div :not(pre)>code{font:12px/18px var(--ds-font-family-code)}.afkSkq_markdownPreview>div table,.afkSkq_markdownPayload>div table{font:var(--dsw-font-xs-13)}.afkSkq_markdownPreview>div>:first-child{margin-top:0}.afkSkq_markdownPreview>div>:last-child{margin-bottom:0}.afkSkq_markdownPreview>div :where(h1,h2,h3){margin:12px 0 6px}.afkSkq_markdownPreview>div :where(h4,h5,h6){margin:10px 0 5px}.afkSkq_markdownPreview>div :where(p,ul,ol){margin:8px 0}.afkSkq_markdownPreview>div li:not(:first-child){margin-top:3px}.afkSkq_markdownPreview>div blockquote{margin-top:8px}.afkSkq_markdownPreview>div hr{margin:14px 0}.afkSkq_markdownPreview>div>.md-code-block{margin:10px 0}.afkSkq_assistantContent .afkSkq_markdownPayload,.afkSkq_assistantContent .afkSkq_payload{min-height:0}.afkSkq_thinkingQuote{border-left:2px solid var(--dsw-alias-markdown-citation);color:var(--dsw-alias-label-secondary);background:0 0;margin:6px 14px 0 12px;padding-left:6px}.afkSkq_thinkingQuoteOnlyPreview{margin-bottom:8px}.afkSkq_detailBody>.afkSkq_assistantContentRendered .afkSkq_thinkingQuote{margin-top:14px}.afkSkq_thinkingToggle{width:max-content;height:18px;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:600 12px/18px var(--dsw-font-family);user-select:none;background:0 0;border:0;align-items:center;gap:2px;padding:0;display:flex}.afkSkq_thinkingChevron{transition:transform .12s var(--ds-ease-in-out);flex:none}.afkSkq_thinkingToggle[aria-expanded=true] .afkSkq_thinkingChevron{transform:rotate(90deg)}.afkSkq_thinkingToggle:hover{color:var(--dsw-alias-label-secondary)}.afkSkq_thinkingToggle:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:2px}.afkSkq_thinkingQuote .afkSkq_markdownPreview,.afkSkq_thinkingQuote .afkSkq_markdownPayload,.afkSkq_thinkingQuote .afkSkq_payload{min-height:0;color:var(--dsw-alias-label-secondary);background:0 0;padding:2px 0}.afkSkq_assistantOutput{background:var(--dsw-alias-bg-layer-1)}.afkSkq_markdownPreview{padding:6px 14px 8px}.afkSkq_markdownPayload{min-height:100%;padding:14px}.afkSkq_jsonPayload{min-height:100%}.afkSkq_jsonPreview{min-height:0}.afkSkq_schema{background:var(--dsw-alias-bg-layer-1);min-height:100%}.afkSkq_schemaPreview{min-height:0}.afkSkq_schemaIntro{padding:12px 14px 6px}.afkSkq_schemaPreview .afkSkq_schemaIntro{padding-top:6px}.afkSkq_schemaName{color:var(--dsw-alias-label-primary);font:600 12px/18px var(--ds-font-family-code);margin:0}.afkSkq_schemaDescription{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-13);white-space:pre-wrap;margin:2px 0 0}.afkSkq_schemaParameters{min-width:0}.afkSkq_schemaParametersTitle{color:var(--dsw-alias-label-tertiary);font:600 11px/16px var(--dsw-font-family);user-select:none;margin:0;padding:4px 14px 2px}.afkSkq_schemaTree{margin:0 6px 8px 0}.afkSkq_payload{box-sizing:border-box;overflow-wrap:anywhere;min-height:100%;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-markdown-code-block);font:12px/19px var(--ds-font-family-code);tab-size:2;white-space:pre-wrap;margin:0;padding:14px}.afkSkq_payloadPreview{min-height:0;padding:6px 14px 8px}.afkSkq_sourceBlocks{box-sizing:border-box;min-height:100%;padding:12px 14px}.afkSkq_sourceBlock+.afkSkq_sourceBlock{margin-top:14px}.afkSkq_sourceBlockHeader,.afkSkq_sourceBlockJumpTarget{user-select:none;align-items:center;gap:3px;width:max-content;margin-bottom:3px;display:flex}.afkSkq_sourceBlockJumpTarget{all:unset;cursor:pointer;user-select:none;align-items:center;gap:3px;width:max-content;margin-bottom:3px;display:flex}.afkSkq_sourceBlockLabel{color:var(--dsw-alias-label-tertiary);font:11px/16px var(--ds-font-family-code)}.afkSkq_sourceBlockJumpIcon{color:var(--dsw-alias-label-caption);flex:none}.afkSkq_sourceBlockJumpTarget:hover .afkSkq_sourceBlockJumpIcon{color:var(--dsw-alias-label-primary)}.afkSkq_sourceBlockJumpTarget:focus-visible{outline:none}.afkSkq_sourceBlockJumpTarget:focus-visible .afkSkq_sourceBlockJumpIcon{color:var(--dsw-alias-state-business-primary)}.afkSkq_sourceBlockContent{overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);font:12px/19px var(--ds-font-family-code);tab-size:2;white-space:pre-wrap;background:0 0;margin:0}.afkSkq_panelImageLink{cursor:zoom-in;border-radius:4px;width:auto;max-width:100%;display:block;overflow:hidden}.afkSkq_panelImageLinkPreview{max-height:140px}.afkSkq_panelImage{border-radius:inherit;background:var(--dsw-alias-bg-base);object-fit:contain;width:auto;max-width:100%;height:auto;max-height:320px;margin:0;display:block}.afkSkq_panelImageLinkPreview .afkSkq_panelImage{max-height:140px}.afkSkq_messageImages{flex-direction:column;gap:8px;margin:8px 14px 14px;display:flex}.afkSkq_messageImagesPreview{gap:6px;margin:6px 14px 8px}.afkSkq_assistantToolCalls{box-sizing:border-box;max-width:100%;color:var(--dsw-alias-label-secondary);font:11px/17px var(--ds-font-family-code);margin:2px 14px 12px;padding:0;list-style:none}.afkSkq_assistantToolCallsPreview{margin-top:2px;margin-bottom:8px}.afkSkq_assistantToolCalls li{min-width:0}.afkSkq_assistantToolCallButton{all:unset;box-sizing:border-box;cursor:pointer;border-radius:3px;align-items:center;width:calc(100% + 4px);min-width:0;height:19px;margin-left:-4px;padding:0 4px;display:flex}.afkSkq_assistantToolCallButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_assistantToolCallButton:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:-1px}.afkSkq_assistantToolCallIcon{color:var(--dsw-alias-label-caption);flex:none;margin-right:5px}.afkSkq_assistantToolCallButton:hover .afkSkq_assistantToolCallIcon,.afkSkq_assistantToolCallButton:focus-visible .afkSkq_assistantToolCallIcon{color:var(--dsw-alias-label-secondary)}.afkSkq_assistantToolCallText{white-space:nowrap;flex:1;min-width:0;display:flex;overflow:hidden}.afkSkq_assistantToolCallName{color:var(--dsw-alias-label-secondary);flex:none;margin-right:5px;font-weight:500}.afkSkq_assistantToolCallArgs{min-width:0;color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.afkSkq_systemPrompt{box-sizing:border-box}.afkSkq_toolCatalog{min-height:100%;padding:8px 0 16px}.afkSkq_toolCatalogItem{border-bottom:1px solid var(--dsw-alias-border-l1)}.afkSkq_toolCatalogSummary{box-sizing:border-box;cursor:pointer;user-select:none;grid-template-columns:12px 12px max-content minmax(0,1fr);align-items:center;gap:5px;min-height:30px;padding:4px 12px;list-style:none;display:grid}.afkSkq_toolCatalogSummary::-webkit-details-marker{display:none}.afkSkq_toolCatalogSummary:hover{background:var(--dsw-alias-interactive-bg-hover)}.afkSkq_toolCatalogSummary:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:-1px}.afkSkq_toolCatalogChevron,.afkSkq_toolCatalogIcon{color:var(--dsw-alias-label-caption)}.afkSkq_toolCatalogChevron{transition:transform .1s var(--ds-ease-in-out)}.afkSkq_toolCatalogItem[open] .afkSkq_toolCatalogChevron{transform:rotate(90deg)}.afkSkq_toolCatalogName{color:var(--dsw-alias-label-primary);font:500 12px/18px var(--ds-font-family-code)}.afkSkq_toolCatalogDescription{min-width:0;color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xs-13);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.afkSkq_toolCatalogDefinition{background:var(--dsw-alias-bg-base);padding:0 0 8px 29px}.afkSkq_toolCatalogFullDescription{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-13);white-space:pre-wrap;margin:0;padding:7px 14px 4px 0}.afkSkq_toolCatalogTree{margin-left:-14px;margin-right:6px}.afkSkq_resultBlocks{box-sizing:border-box;flex-direction:column;gap:10px;min-height:100%;padding:14px;display:flex}.afkSkq_resultBlocksPreview{gap:6px;min-height:0;padding:6px 14px 8px}.afkSkq_resultBlockText{overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);font:12px/19px var(--ds-font-family-code);tab-size:2;white-space:pre-wrap;background:0 0;margin:0}.afkSkq_overviewPreview .afkSkq_noPayload{padding:6px 14px 8px}.afkSkq_noPayload{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xs-13);margin:0;padding:18px 14px}@media (width<=760px){.afkSkq_details{z-index:5;border-left-color:var(--dsw-alias-border-l3);width:min(92%,420px);max-width:92%;position:absolute;top:0;bottom:0;right:0;box-shadow:-12px 0 32px #00000024}}";
		const tagId$3 = "@deepseek-ai/dsh-client-ui-trajectory/TrajectoryTable.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-trajectory";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var TrajectoryTable_module_css_default = {
			"toolCallPayload": "afkSkq_toolCallPayload",
			"schema": "afkSkq_schema",
			"assistantToolCallName": "afkSkq_assistantToolCallName",
			"trajectory-table": "afkSkq_trajectory-table",
			"thinkingChevron": "afkSkq_thinkingChevron",
			"resultBlocksPreview": "afkSkq_resultBlocksPreview",
			"toolCatalogIcon": "afkSkq_toolCatalogIcon",
			"noPayload": "afkSkq_noPayload",
			"noOutputText": "afkSkq_noOutputText",
			"history-loading-spin": "afkSkq_history-loading-spin",
			"table": "afkSkq_table",
			"detailTab": "afkSkq_detailTab",
			"jsonPreview": "afkSkq_jsonPreview",
			"sourceBlockJumpTarget": "afkSkq_sourceBlockJumpTarget",
			"messageImagesPreview": "afkSkq_messageImagesPreview",
			"detailsTitle": "afkSkq_detailsTitle",
			"resultPreview": "afkSkq_resultPreview",
			"usageHeading": "afkSkq_usageHeading",
			"panelImageLink": "afkSkq_panelImageLink",
			"usagePanel": "afkSkq_usagePanel",
			"assistantToolCallText": "afkSkq_assistantToolCallText",
			"toolCatalogDescription": "afkSkq_toolCatalogDescription",
			"selectionRail": "afkSkq_selectionRail",
			"collapsedTurnContent": "afkSkq_collapsedTurnContent",
			"detailBodySummary": "afkSkq_detailBodySummary",
			"promptDiffLineremoved": "afkSkq_promptDiffLineremoved",
			"detailsResizeHandle": "afkSkq_detailsResizeHandle",
			"turnLabel": "afkSkq_turnLabel",
			"historyLoadButton": "afkSkq_historyLoadButton",
			"eventInner": "afkSkq_eventInner",
			"toolAmber": "afkSkq_toolAmber",
			"toolCallOnly": "afkSkq_toolCallOnly",
			"compactedSummary": "afkSkq_compactedSummary",
			"inlineResult": "afkSkq_inlineResult",
			"overviewHeading": "afkSkq_overviewHeading",
			"requestDetailsName": "afkSkq_requestDetailsName",
			"toolCallNameTypeface": "afkSkq_toolCallNameTypeface",
			"turnLabelCompact": "afkSkq_turnLabelCompact",
			"inlineResultText": "afkSkq_inlineResultText",
			"panelImageLinkPreview": "afkSkq_panelImageLinkPreview",
			"payload": "afkSkq_payload",
			"toolCatalogItem": "afkSkq_toolCatalogItem",
			"historyLoading": "afkSkq_historyLoading",
			"arrow": "afkSkq_arrow",
			"detailTabs": "afkSkq_detailTabs",
			"contentColumn": "afkSkq_contentColumn",
			"systemNeutral": "afkSkq_systemNeutral",
			"eventColumn": "afkSkq_eventColumn",
			"close": "afkSkq_close",
			"content": "afkSkq_content",
			"detailTabActive": "afkSkq_detailTabActive",
			"timestampToggle": "afkSkq_timestampToggle",
			"sourceBlockJumpIcon": "afkSkq_sourceBlockJumpIcon",
			"messageImages": "afkSkq_messageImages",
			"collapsedTurnEllipsis": "afkSkq_collapsedTurnEllipsis",
			"kindTag": "afkSkq_kindTag",
			"assistantContent": "afkSkq_assistantContent",
			"sourceBlockHeader": "afkSkq_sourceBlockHeader",
			"toolCatalogDefinition": "afkSkq_toolCatalogDefinition",
			"markdownPreview": "afkSkq_markdownPreview",
			"assistantVioletBright": "afkSkq_assistantVioletBright",
			"toolCatalogSummary": "afkSkq_toolCatalogSummary",
			"toolCatalogName": "afkSkq_toolCatalogName",
			"turnLabelActive": "afkSkq_turnLabelActive",
			"overviewSections": "afkSkq_overviewSections",
			"sourceBlockLabel": "afkSkq_sourceBlockLabel",
			"thinkingQuote": "afkSkq_thinkingQuote",
			"turnRail": "afkSkq_turnRail",
			"promptDiff": "afkSkq_promptDiff",
			"assistantToolCallIcon": "afkSkq_assistantToolCallIcon",
			"toolCatalogChevron": "afkSkq_toolCatalogChevron",
			"visuallyHidden": "afkSkq_visuallyHidden",
			"assistantOutput": "afkSkq_assistantOutput",
			"tablePane": "afkSkq_tablePane",
			"resultBlockText": "afkSkq_resultBlockText",
			"overview": "afkSkq_overview",
			"kindTagIcon": "afkSkq_kindTagIcon",
			"historyLoadingSpinner": "afkSkq_historyLoadingSpinner",
			"turnLabelFull": "afkSkq_turnLabelFull",
			"requestBoundaryControlActive": "afkSkq_requestBoundaryControlActive",
			"compacted": "afkSkq_compacted",
			"promptDiffTitle": "afkSkq_promptDiffTitle",
			"schemaParameters": "afkSkq_schemaParameters",
			"requestDetailsDot": "afkSkq_requestDetailsDot",
			"schemaParametersTitle": "afkSkq_schemaParametersTitle",
			"markdownPayload": "afkSkq_markdownPayload",
			"resultBlocks": "afkSkq_resultBlocks",
			"detailsHeader": "afkSkq_detailsHeader",
			"historyLoadRow": "afkSkq_historyLoadRow",
			"errorPayload": "afkSkq_errorPayload",
			"overviewPreview": "afkSkq_overviewPreview",
			"systemPrompt": "afkSkq_systemPrompt",
			"assistantToolCallButton": "afkSkq_assistantToolCallButton",
			"assistantToolCalls": "afkSkq_assistantToolCalls",
			"jsonPayload": "afkSkq_jsonPayload",
			"sourceBlocks": "afkSkq_sourceBlocks",
			"split": "afkSkq_split",
			"details": "afkSkq_details",
			"requestTokenDetail": "afkSkq_requestTokenDetail",
			"message": "afkSkq_message",
			"promptDiffSections": "afkSkq_promptDiffSections",
			"resultRequest": "afkSkq_resultRequest",
			"thinkingToggle": "afkSkq_thinkingToggle",
			"detailsLocation": "afkSkq_detailsLocation",
			"schemaPreview": "afkSkq_schemaPreview",
			"summaryScrollRegion": "afkSkq_summaryScrollRegion",
			"promptDiffLineadded": "afkSkq_promptDiffLineadded",
			"kindTagLabel": "afkSkq_kindTagLabel",
			"subtoolAmber": "afkSkq_subtoolAmber",
			"user": "afkSkq_user",
			"error": "afkSkq_error",
			"historyLoadingBar": "afkSkq_historyLoadingBar",
			"detailBody": "afkSkq_detailBody",
			"schemaIntro": "afkSkq_schemaIntro",
			"eventHeader": "afkSkq_eventHeader",
			"assistantContentRendered": "afkSkq_assistantContentRendered",
			"payloadPreview": "afkSkq_payloadPreview",
			"sourceBlockContent": "afkSkq_sourceBlockContent",
			"assistantToolCallArgs": "afkSkq_assistantToolCallArgs",
			"virtualSpacer": "afkSkq_virtualSpacer",
			"contextGreen": "afkSkq_contextGreen",
			"promptDiffLinemeta": "afkSkq_promptDiffLinemeta",
			"schemaDescription": "afkSkq_schemaDescription",
			"kindSlot": "afkSkq_kindSlot",
			"toolCatalog": "afkSkq_toolCatalog",
			"collapsedTurnText": "afkSkq_collapsedTurnText",
			"overviewHierarchyNavLink": "afkSkq_overviewHierarchyNavLink",
			"promptDiffSection": "afkSkq_promptDiffSection",
			"thinkingQuoteOnlyPreview": "afkSkq_thinkingQuoteOnlyPreview",
			"event": "afkSkq_event",
			"promptDiffLinecontext": "afkSkq_promptDiffLinecontext",
			"toolCatalogFullDescription": "afkSkq_toolCatalogFullDescription",
			"overviewHierarchyJumpIconTight": "afkSkq_overviewHierarchyJumpIconTight",
			"overviewTitle": "afkSkq_overviewTitle",
			"sourceBlock": "afkSkq_sourceBlock",
			"schemaName": "afkSkq_schemaName",
			"overviewParentLinks": "afkSkq_overviewParentLinks",
			"overviewSection": "afkSkq_overviewSection",
			"requestBoundaryControl": "afkSkq_requestBoundaryControl",
			"contentText": "afkSkq_contentText",
			"panelImage": "afkSkq_panelImage",
			"toolCatalogTree": "afkSkq_toolCatalogTree",
			"usageGroup": "afkSkq_usageGroup",
			"assistantToolCallsPreview": "afkSkq_assistantToolCallsPreview",
			"schemaTree": "afkSkq_schemaTree",
			"overviewTitleIcon": "afkSkq_overviewTitleIcon"
		};
		//#endregion
		//#region src/client/TrajectoryTable.tsx
		/** Turn-aware trajectory event ledger with a local record inspector. */
		const BOTTOM_FOLLOW_THRESHOLD_PX = 2;
		const OLDER_LOAD_THRESHOLD_PX = 48;
		const HISTORY_LOAD_ROW_HEIGHT_PX = 30;
		const VIRTUALIZATION_THRESHOLD = 100;
		const VIRTUAL_OVERSCAN_ROWS = 12;
		const VIRTUAL_INITIAL_VIEWPORT_HEIGHT_PX = 600;
		const KIND_LABEL = {
			system: "SYSTEM",
			user: "USER",
			context: "CONTEXT",
			compacted: "COMPACTED",
			message: "ASSISTANT",
			tool: "TOOL",
			subtool: "SUBTOOL"
		};
		function ToolWrenchIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "13",
				height: "13",
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"data-role-icon": "wrench",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M14 3.3a3.8 3.8 0 0 1-4.8 4.8l-5.1 5.1a1.6 1.6 0 1 1-2.3-2.3l5.1-5.1A3.8 3.8 0 0 1 11.7 1l-2.3 2.3 2.3 2.3L14 3.3Z" })
			});
		}
		function InformationIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				"data-role-icon": "information",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "8",
						r: "6.7"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "5.5",
						r: ".85",
						fill: "currentColor",
						stroke: "none"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M8 7.75v3.4",
						strokeWidth: "1.8"
					})
				]
			});
		}
		function CompactedIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "13",
				height: "13",
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"data-role-icon": "compacted",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m2.5 2.5 3.75 3.75M3 6.25h3.25V3" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13.5 2.5-3.75 3.75M13 6.25H9.75V3" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m2.5 13.5 3.75-3.75M3 9.75h3.25V13" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13.5 13.5-3.75-3.75M13 9.75H9.75V13" })
				]
			});
		}
		const KIND_ICON = {
			system: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSettingsOutline16, { size: 13 }),
			user: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconUserOutline16, { size: 13 }),
			context: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InformationIcon, {}),
			compacted: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CompactedIcon, {}),
			message: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSparkle16, { size: 13 }),
			tool: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolWrenchIcon, {}),
			subtool: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolWrenchIcon, {})
		};
		function useStableVirtualRowStructure(rows) {
			const cache = (0, react.useRef)({
				rows: [],
				structure: []
			});
			if (cache.current.rows === rows) return cache.current.structure;
			const structure = cache.current.structure.length === rows.length && rows.every((row, index) => {
				const previous = cache.current.structure[index];
				return previous?.key === row.key && previous.height === row.height;
			}) ? cache.current.structure : rows.map((row) => ({
				key: row.key,
				height: row.height
			}));
			cache.current = {
				rows,
				structure
			};
			return structure;
		}
		const DETAILS_MIN_WIDTH = 320;
		const DETAILS_MAX_WIDTH = 720;
		const TABLE_MIN_WIDTH = 280;
		const DETAILS_RESIZE_STEP = 16;
		const TOOL_REQUEST_SHARE = .58;
		const TOOL_REQUEST_MIN_WIDTH = 180;
		const TOOL_REQUEST_MAX_WIDTH = 480;
		const DEFAULT_TOOL_REQUEST_SHARE = .36;
		const DEFAULT_TOOL_REQUEST_OFFSET = 56;
		const SYSTEM_PROMPT_TABS = [{
			id: "system-prompt",
			label: "System Prompt"
		}, {
			id: "tools",
			label: "Tools"
		}];
		const SYSTEM_UPDATE_TABS = [{
			id: "diff",
			label: "Diff"
		}, ...SYSTEM_PROMPT_TABS];
		const REQUEST_TABS = [
			{
				id: "overview",
				label: "Summary"
			},
			{
				id: "options",
				label: "Options"
			},
			{
				id: "usage",
				label: "Usage"
			},
			{
				id: "timing",
				label: "Timing"
			}
		];
		function clampDetailsWidth(width, splitWidth) {
			const maxWidth = Math.max(DETAILS_MIN_WIDTH, Math.min(DETAILS_MAX_WIDTH, splitWidth - TABLE_MIN_WIDTH));
			return Math.round(Math.min(Math.max(width, DETAILS_MIN_WIDTH), maxWidth));
		}
		function defaultToolRequestWidth(splitWidth) {
			return Math.min(Math.max(splitWidth * DEFAULT_TOOL_REQUEST_SHARE - DEFAULT_TOOL_REQUEST_OFFSET, TOOL_REQUEST_MIN_WIDTH), TOOL_REQUEST_MAX_WIDTH);
		}
		function formatDurationMs(milliseconds) {
			if (milliseconds < 1e3) return `${Math.round(milliseconds)} ms`;
			return `${(milliseconds / 1e3).toFixed(milliseconds < 1e4 ? 2 : 1)} s`;
		}
		function formatStartedAt(timestamp) {
			if (timestamp === null || !Number.isFinite(timestamp)) return "Not available";
			const date = new Date(timestamp);
			const two = (value) => String(value).padStart(2, "0");
			const three = (value) => String(value).padStart(3, "0");
			const time = `${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}.${three(date.getMilliseconds())}`;
			return `${`${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`} ${time}`;
		}
		/** Whether a click lands on an active text selection and should keep it. */
		function clickSelectsText(target) {
			const selection = window.getSelection();
			return selection !== null && !selection.isCollapsed && selection.rangeCount > 0 && selection.getRangeAt(0).intersectsNode(target);
		}
		function StartedAtValue({ timestamp }) {
			const [showUnix, setShowUnix] = (0, react.useState)(false);
			if (timestamp === null || !Number.isFinite(timestamp)) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: "Not available" });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: TrajectoryTable_module_css_default.timestampToggle,
				title: showUnix ? "Show local time" : "Show Unix timestamp",
				onClick: (event) => {
					if (clickSelectsText(event.currentTarget)) return;
					setShowUnix((current) => !current);
				},
				children: showUnix ? (timestamp / 1e3).toFixed(3) : formatStartedAt(timestamp)
			}) });
		}
		function totalTime(metrics) {
			if (!metrics.timingRecorded) return "Not recorded";
			if (metrics.stepStartTime === null) return "Step start unavailable";
			if (metrics.completedTime === null) return "Pending";
			return formatDurationMs(Math.max(0, metrics.completedTime - metrics.stepStartTime));
		}
		function ttft(metrics) {
			if (!metrics.timingRecorded) return "Not recorded";
			if (metrics.stepStartTime === null) return "Step start unavailable";
			if (metrics.firstTokenTime === null) return "First token unavailable";
			return formatDurationMs(Math.max(0, metrics.firstTokenTime - metrics.stepStartTime));
		}
		function generationTime(metrics) {
			if (!metrics.timingRecorded || metrics.firstTokenTime === null) return "First token unavailable";
			if (metrics.completedTime === null) return "Pending";
			return formatDurationMs(Math.max(0, metrics.completedTime - metrics.firstTokenTime));
		}
		function throughput(metrics) {
			if (!metrics.usageProvided) return "Usage unavailable";
			if (metrics.outputTokens === null) return "Output tokens unavailable";
			if (!metrics.timingRecorded || metrics.firstTokenTime === null) return "First token unavailable";
			if (metrics.completedTime === null) return "Pending";
			const generationSeconds = (metrics.completedTime - metrics.firstTokenTime) / 1e3;
			if (generationSeconds <= 0) return "Duration too short";
			return `${(metrics.outputTokens / generationSeconds).toFixed(1)} tok/s`;
		}
		function AssistantTimingPanel({ metrics }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
				className: TrajectoryTable_module_css_default.overview,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Started" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StartedAtValue, { timestamp: metrics.stepStartTime })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Total duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: totalTime(metrics) })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "TTFT" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: ttft(metrics) })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Generation" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: generationTime(metrics) })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Throughput" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: throughput(metrics) })] })
				]
			});
		}
		function flattenRecords(turns) {
			return turns.flatMap((turn, section) => {
				let firstInSection = true;
				const records = turn.groups.flatMap((group) => {
					return group.cells.map((cell, index) => {
						const turnStart = firstInSection && cell.requestOnly !== true && cell.kind !== "system" && (cell.kind !== "compacted" || turn.turn === null);
						if (turnStart) firstInSection = false;
						return {
							turn: turn.turn,
							section,
							group: group.title,
							groupStart: index === 0,
							turnStart,
							cell,
							turnEnd: false
						};
					});
				});
				const last = records.at(-1);
				if (last !== void 0) last.turnEnd = true;
				return records;
			});
		}
		function filterRecords(records, matches) {
			const filtered = records.filter((record) => record.cell.requestOnly !== true && matches.has(record.cell.index)).map((record) => ({
				...record,
				groupStart: false,
				turnStart: false,
				turnEnd: false
			}));
			const startedSections = /* @__PURE__ */ new Set();
			for (const [index, record] of filtered.entries()) {
				const previous = filtered[index - 1];
				const next = filtered[index + 1];
				record.groupStart = previous === void 0 || previous.section !== record.section || previous.group !== record.group;
				record.turnStart = !startedSections.has(record.section) && record.cell.kind !== "system" && (record.cell.kind !== "compacted" || record.turn === null);
				if (record.turnStart) startedSections.add(record.section);
				record.turnEnd = next === void 0 || next.section !== record.section;
			}
			return filtered;
		}
		function requestStep(group) {
			if (!group.startsWith("Step ")) return void 0;
			const value = Number(group.slice(5));
			return Number.isInteger(value) && value > 0 ? value : void 0;
		}
		function requestKey(turn, group) {
			return `${turn}\u0000${group}`;
		}
		function indexRequestBoundaries(records) {
			const boundaries = /* @__PURE__ */ new Map();
			for (const record of records) {
				const key = requestKey(record.turn, record.group);
				if (boundaries.has(key)) continue;
				if (requestStep(record.group) === void 0) {
					if (record.groupStart) boundaries.set(key, record.cell.index);
					continue;
				}
				if (record.cell.kind === "user" || record.cell.kind === "context") continue;
				boundaries.set(key, record.cell.index);
			}
			return boundaries;
		}
		function sectionLabel(turn) {
			return turn === null ? "Between turns" : `Turn ${turn}`;
		}
		function indexRequestNumbers(records, sessionNumbers, boundaries) {
			const numbers = /* @__PURE__ */ new Map();
			for (const request of sessionNumbers ?? []) numbers.set(requestKey(request.turn, request.group), request.number);
			let next = Math.max(0, ...numbers.values()) + 1;
			const boundaryRecords = records.filter((record) => boundaries.get(requestKey(record.turn, record.group)) === record.cell.index && requestStep(record.group) !== void 0).sort((left, right) => left.cell.index - right.cell.index);
			for (const record of boundaryRecords) {
				const key = requestKey(record.turn, record.group);
				if (!numbers.has(key)) numbers.set(key, next++);
			}
			return numbers;
		}
		function indexRequestBoundaryRuns(records) {
			const indexes = /* @__PURE__ */ new Map();
			let runLength = 0;
			for (const record of records) {
				if (record.cell.requestOnly === true) {
					indexes.set(record.cell.index, runLength++);
					continue;
				}
				if (runLength > 0 && record.groupStart && requestStep(record.group) !== void 0) indexes.set(record.cell.index, runLength);
				runLength = 0;
			}
			return indexes;
		}
		function summarizeTurn(records) {
			const steps = new Set(records.map((record) => record.group).filter((group) => group.startsWith("Step "))).size;
			const toolCalls = records.filter((record) => record.cell.kind === "tool" || record.cell.kind === "subtool").length;
			return [`${steps} ${steps === 1 ? "step" : "steps"}`, `${toolCalls} tool ${toolCalls === 1 ? "call" : "calls"}`].join(" · ");
		}
		function collapseTurnRecords(records, collapsedTurns) {
			const recordsByTurn = /* @__PURE__ */ new Map();
			for (const record of records) {
				if (record.turn === null) continue;
				const turnRecords = recordsByTurn.get(record.turn) ?? [];
				turnRecords.push(record);
				recordsByTurn.set(record.turn, turnRecords);
			}
			return records.flatMap((record) => {
				if (record.turn === null || !collapsedTurns.has(record.turn)) return [record];
				const turnRecords = recordsByTurn.get(record.turn) ?? [record];
				if (record.cell.requestOnly === true || record.cell.kind === "system") return [record];
				const contentRecords = turnRecords.filter((candidate) => candidate.cell.requestOnly !== true && candidate.cell.kind !== "system");
				if (contentRecords.length <= 1) return [record];
				if (record.cell.index !== contentRecords[0]?.cell.index) return [];
				return [{
					...record,
					turnEnd: false
				}, {
					...record,
					groupStart: false,
					turnStart: false,
					turnEnd: true,
					collapsedSummary: summarizeTurn(contentRecords.slice(1)),
					collapsedSummaryKind: "turn"
				}];
			});
		}
		function assistantToolCalls(records, assistantIndex) {
			const at = records.findIndex((record) => record.cell.index === assistantIndex);
			if (at === -1 || records[at]?.cell.kind !== "message") return [];
			const calls = [];
			for (let i = at + 1; i < records.length; i++) {
				const record = records[i];
				if (record === void 0) break;
				if (record.cell.kind !== "tool" && record.cell.kind !== "subtool") break;
				calls.push(record);
			}
			return calls;
		}
		function summarizeAssistantTools(records) {
			const names = [...new Set(records.map((record) => {
				const separator = record.cell.text.indexOf(" · ");
				return separator === -1 ? record.cell.text : record.cell.text.slice(0, separator);
			}).filter((name) => name !== ""))];
			const count = records.length;
			const summary = `${count} tool ${count === 1 ? "call" : "calls"}`;
			return names.length > 0 ? `${summary} · ${names.join(", ")}` : summary;
		}
		function collapseAssistantRecords(records, collapsedAssistants) {
			const out = [];
			for (let i = 0; i < records.length; i++) {
				const record = records[i];
				if (record === void 0) continue;
				out.push(record);
				if (record.cell.kind !== "message" || !collapsedAssistants.has(trajectoryRecordId(record.cell))) continue;
				const calls = [];
				for (let j = i + 1; j < records.length; j++) {
					const candidate = records[j];
					if (candidate === void 0 || candidate.collapsedSummary !== void 0 || candidate.cell.kind !== "tool" && candidate.cell.kind !== "subtool") break;
					calls.push(candidate);
				}
				if (calls.length === 0) continue;
				const last = calls.at(-1);
				out[out.length - 1] = {
					...record,
					turnEnd: false
				};
				out.push({
					...record,
					groupStart: false,
					turnStart: false,
					turnEnd: last?.turnEnd ?? false,
					collapsedSummary: summarizeAssistantTools(calls),
					collapsedSummaryKind: "assistant"
				});
				i += calls.length;
			}
			return out;
		}
		function stateOf(record) {
			if (record.cell.isError) return "error";
			if (record.cell.kind === "compacted" && record.cell.timeSeconds === null) return "running";
			if ((record.cell.kind === "tool" || record.cell.kind === "subtool") && record.cell.outputDetail === void 0) return "running";
			return "complete";
		}
		function statusLabel(state) {
			if (state === "error") return "Failed";
			if (state === "running") return "Pending";
			return "Completed";
		}
		function TokenRows({ cell }) {
			const content = cell.output !== void 0 && cell.think !== void 0 ? Math.max(0, cell.output - cell.think) : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Tokens" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: cell.output === void 0 ? "—" : `${cell.output} tok` })] }),
				cell.think !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TrajectoryTable_module_css_default.requestTokenDetail,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Reasoning" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [cell.think, " tok"] })]
				}),
				content !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TrajectoryTable_module_css_default.requestTokenDetail,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Content" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [content, " tok"] })]
				})
			] });
		}
		function inputTotal(usage) {
			if (usage.input === void 0 && usage.cacheRead === void 0 && usage.cacheWrite === void 0) return void 0;
			return (usage.input ?? 0) + (usage.cacheRead ?? 0) + (usage.cacheWrite ?? 0);
		}
		function UsageRows({ usage }) {
			if (usage === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: "Usage not reported"
			});
			const totalInput = inputTotal(usage);
			const otherOutput = usage.output !== void 0 && usage.reasoning !== void 0 ? usage.output - usage.reasoning : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
				className: TrajectoryTable_module_css_default.overview,
				children: [
					totalInput !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Input" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [totalInput, " tok"] })] }),
					usage.cacheRead !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.requestTokenDetail,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Cached" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [usage.cacheRead, " tok"] })]
					}),
					usage.cacheWrite !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.requestTokenDetail,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Cache created" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [usage.cacheWrite, " tok"] })]
					}),
					usage.input !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.requestTokenDetail,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Other" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [usage.input, " tok"] })]
					}),
					usage.output !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Output" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [usage.output, " tok"] })] }),
					usage.reasoning !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.requestTokenDetail,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Reasoning" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [usage.reasoning, " tok"] })]
					}),
					otherOutput !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.requestTokenDetail,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Content" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [otherOutput, " tok"] })]
					})
				]
			});
		}
		function RequestUsagePanel({ usage, cumulative }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TrajectoryTable_module_css_default.usagePanel,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: TrajectoryTable_module_css_default.usageGroup,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						className: TrajectoryTable_module_css_default.usageHeading,
						children: "This request"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageRows, { usage })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: TrajectoryTable_module_css_default.usageGroup,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						className: TrajectoryTable_module_css_default.usageHeading,
						children: "Session cumulative"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageRows, { usage: cumulative })]
				})]
			});
		}
		function RequestOptions({ options, preview = false }) {
			if (options === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: "Options not recorded"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
				data: options,
				label: "Request options JSON",
				className: preview ? TrajectoryTable_module_css_default.jsonPreview : TrajectoryTable_module_css_default.jsonPayload
			});
		}
		function messageSourceLabel(source) {
			if (typeof source !== "object" || source === null || Array.isArray(source)) return "Unknown";
			const properties = source;
			const kind = properties.kind;
			if (kind === "user") return "User";
			if (kind === "plugin") {
				const plugin = properties.plugin;
				return typeof plugin === "string" && plugin !== "" ? `Plugin · ${plugin}` : "Plugin";
			}
			if (kind === "goal") {
				const round = properties.round;
				return typeof round === "number" && round > 0 ? `Goal · Round ${round}` : "Goal";
			}
			if (typeof kind !== "string" || kind === "") return "Unknown";
			return `${kind[0]?.toUpperCase() ?? ""}${kind.slice(1)}`;
		}
		function MessageSource({ record }) {
			const source = record.cell.messageSource;
			if (source === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: "Source not recorded"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
				data: typeof source === "object" && source !== null ? source : { value: source },
				label: "Message source JSON",
				className: TrajectoryTable_module_css_default.jsonPayload
			});
		}
		function isMarkdownRecord(record) {
			return record.cell.kind === "user" || record.cell.kind === "context" || record.cell.kind === "message";
		}
		function parentRecords(records, record) {
			if (record.cell.kind !== "tool" && record.cell.kind !== "subtool") return {};
			const at = records.findIndex((candidate) => candidate.cell.index === record.cell.index);
			if (at === -1) return {};
			let tool;
			if (record.cell.kind === "subtool") for (let i = at - 1; i >= 0; i--) {
				const candidate = records[i];
				if (candidate === void 0 || candidate.turn !== record.turn || candidate.group !== record.group) break;
				if (candidate.cell.kind === "tool") {
					tool = candidate;
					break;
				}
			}
			const parentCallId = tool?.cell.callId ?? record.cell.callId;
			let message;
			if (parentCallId !== void 0) message = records.find((candidate) => candidate.turn === record.turn && candidate.cell.kind === "message" && candidate.cell.sourceBlocks?.some((block) => block.callId === parentCallId) === true);
			return {
				...message === void 0 ? {} : { message },
				...tool === void 0 ? {} : { tool }
			};
		}
		function markdownSource(record) {
			if (record.cell.kind === "user" || record.cell.kind === "context") return record.cell.inputDetail;
			if (record.cell.kind === "message" || record.cell.kind === "compacted") return record.cell.outputDetail;
		}
		function detailTabs(record) {
			if (record.cell.kind === "system") return record.cell.previousPromptDetail === void 0 ? SYSTEM_PROMPT_TABS : SYSTEM_UPDATE_TABS;
			if (record.cell.kind === "compacted") return [{
				id: "overview",
				label: "Summary"
			}, {
				id: "raw",
				label: "Raw Output"
			}];
			if (isMarkdownRecord(record)) return [
				{
					id: "overview",
					label: "Summary"
				},
				{
					id: "rendered",
					label: "Preview"
				},
				{
					id: "raw",
					label: "Raw"
				},
				...record.cell.messageSource === void 0 ? [] : [{
					id: "source",
					label: "Source"
				}]
			];
			return [
				{
					id: "overview",
					label: "Summary"
				},
				...record.cell.inputDetail ? [{
					id: "input",
					label: "Payload"
				}] : [],
				...record.cell.outputDetail ? [{
					id: "output",
					label: "Result"
				}] : [],
				{
					id: "schema",
					label: "Schema"
				},
				{
					id: "timing",
					label: "Timing"
				}
			];
		}
		function recordDisplayText(cell) {
			if (isToolCallOnly(cell)) return "";
			if (cell.previewMarkdown !== void 0) {
				const preview = trajectoryPreviewText(cell.previewMarkdown);
				if (cell.text === "") return preview;
				return preview === "" ? cell.text : `${cell.text} · ${preview}`;
			}
			if (cell.text !== "") return cell.text;
			const markdown = cell.kind === "user" || cell.kind === "context" ? cell.inputDetail : cell.kind === "message" ? cell.outputDetail ?? cell.thinkingDetail : void 0;
			return markdown === void 0 ? "" : trajectoryPreviewText(markdown);
		}
		function recordResultText(cell) {
			return cell.resultPreviewMarkdown === void 0 ? cell.result : trajectoryPreviewText(cell.resultPreviewMarkdown);
		}
		function toolCallTextParts(kind, text) {
			if (kind !== "tool" && kind !== "subtool") return void 0;
			const separator = text.indexOf(" · ");
			if (separator === -1) return { name: text };
			return {
				name: text.slice(0, separator),
				args: text.slice(separator + 3)
			};
		}
		function isToolCallOnly(cell) {
			return cell.kind === "message" && !cell.outputDetail && !cell.thinkingDetail && cell.text === "Tool call only";
		}
		function RecordPresentation({ cell, children }) {
			const displayText = (0, react.useMemo)(() => recordDisplayText(cell), [
				cell.kind,
				cell.text,
				cell.previewMarkdown,
				cell.inputDetail,
				cell.outputDetail,
				cell.thinkingDetail
			]);
			const resultText = (0, react.useMemo)(() => recordResultText(cell), [cell.result, cell.resultPreviewMarkdown]);
			const toolCallOnly = isToolCallOnly(cell);
			const toolCallText = toolCallTextParts(cell.kind, displayText);
			return children({
				displayText,
				listDisplayText: toolCallOnly ? "(tool call only)" : toolCallText === void 0 ? displayText : [toolCallText.name, toolCallText.args].filter(Boolean).join(" "),
				resultText,
				toolCallOnly,
				toolCallText
			});
		}
		function RecordListText({ displayText, toolCallOnly, toolCallText }) {
			if (toolCallOnly) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: TrajectoryTable_module_css_default.toolCallOnly,
				children: "(tool call only)"
			});
			if (toolCallText === void 0) return displayText || "—";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: TrajectoryTable_module_css_default.toolCallNameTypeface,
				children: toolCallText.name || "—"
			}), toolCallText.args !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: TrajectoryTable_module_css_default.toolCallPayload,
				children: toolCallText.args
			})] });
		}
		function MarkdownFragment({ text, rendered, preview }) {
			if (rendered) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: preview ? TrajectoryTable_module_css_default.markdownPreview : TrajectoryTable_module_css_default.markdownPayload,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.MarkdownText, { text })
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				className: `${TrajectoryTable_module_css_default.payload} ${preview ? TrajectoryTable_module_css_default.payloadPreview : ""}`,
				children: text
			});
		}
		function SourceBlocks({ blocks, onOpenCall }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TrajectoryTable_module_css_default.sourceBlocks,
				children: blocks.map((block, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: TrajectoryTable_module_css_default.sourceBlock,
					children: [block.callId !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: TrajectoryTable_module_css_default.sourceBlockJumpTarget,
						"aria-label": `Open Block #${index + 1} tool call summary`,
						title: "Open tool call summary",
						onClick: () => {
							if (block.callId !== void 0) onOpenCall(block.callId);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TrajectoryTable_module_css_default.sourceBlockLabel,
							children: `Block #${index + 1} ${block.type}`
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
							className: TrajectoryTable_module_css_default.sourceBlockJumpIcon,
							size: 12
						})]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: TrajectoryTable_module_css_default.sourceBlockHeader,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TrajectoryTable_module_css_default.sourceBlockLabel,
							children: `Block #${index + 1} ${block.type}`
						})
					}), block.imageSrc !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PanelImage, { block }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
						className: TrajectoryTable_module_css_default.sourceBlockContent,
						children: block.content
					})]
				}, index))
			});
		}
		function PanelImage({ block, preview = false }) {
			if (block.imageSrc === void 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
				className: preview ? `${TrajectoryTable_module_css_default.panelImageLink} ${TrajectoryTable_module_css_default.panelImageLinkPreview}` : TrajectoryTable_module_css_default.panelImageLink,
				href: block.imageSrc,
				target: "_blank",
				rel: "noopener noreferrer",
				title: "Open image",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					className: TrajectoryTable_module_css_default.panelImage,
					src: block.imageSrc,
					alt: block.imageAlt ?? ""
				})
			});
		}
		function MessageImages({ blocks, preview }) {
			const images = blocks?.filter((block) => block.imageSrc !== void 0) ?? [];
			if (images.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: preview ? `${TrajectoryTable_module_css_default.messageImages} ${TrajectoryTable_module_css_default.messageImagesPreview}` : TrajectoryTable_module_css_default.messageImages,
				children: images.map((block, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PanelImage, {
					block,
					preview
				}, index))
			});
		}
		function AssistantToolCalls({ blocks, preview, onOpenCall }) {
			const calls = blocks?.filter((block) => block.type === "tool-call") ?? [];
			if (calls.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
				className: preview ? `${TrajectoryTable_module_css_default.assistantToolCalls} ${TrajectoryTable_module_css_default.assistantToolCallsPreview}` : TrajectoryTable_module_css_default.assistantToolCalls,
				children: calls.map((call, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: TrajectoryTable_module_css_default.assistantToolCallButton,
					title: "Open tool call summary",
					onClick: () => {
						if (call.callId !== void 0) onOpenCall(call.callId);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						className: TrajectoryTable_module_css_default.assistantToolCallIcon,
						width: "12",
						height: "12",
						viewBox: "0 0 24 24",
						fill: "none",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z",
							stroke: "currentColor",
							strokeWidth: "1.8",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: TrajectoryTable_module_css_default.assistantToolCallText,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TrajectoryTable_module_css_default.assistantToolCallName,
							children: call.toolName ?? "tool-call"
						}), call.content !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TrajectoryTable_module_css_default.assistantToolCallArgs,
							children: call.content
						})]
					})]
				}) }, call.callId ?? index))
			});
		}
		function ToolGlyph() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: TrajectoryTable_module_css_default.toolCatalogIcon,
				width: "12",
				height: "12",
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function ToolCatalog({ tools }) {
			if (tools.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: "No tools in this request"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TrajectoryTable_module_css_default.toolCatalog,
				children: tools.map((tool, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
					className: TrajectoryTable_module_css_default.toolCatalogItem,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
						className: TrajectoryTable_module_css_default.toolCatalogSummary,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
								className: TrajectoryTable_module_css_default.toolCatalogChevron,
								size: 12
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolGlyph, {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: TrajectoryTable_module_css_default.toolCatalogName,
								children: tool.name
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: TrajectoryTable_module_css_default.toolCatalogDescription,
								children: tool.description
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTable_module_css_default.toolCatalogDefinition,
						children: [tool.description !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: TrajectoryTable_module_css_default.toolCatalogFullDescription,
							children: tool.description
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
							data: tool.parameters,
							label: `${tool.name} parameters JSON`,
							className: TrajectoryTable_module_css_default.toolCatalogTree
						})]
					})]
				}, `${tool.name}:${index}`))
			});
		}
		function promptDiffLines(before, after) {
			return structuredPatch("", "", before, after, void 0, void 0, { context: 3 }).hunks.flatMap((hunk, hunkIndex) => [
				...hunkIndex === 0 ? [] : [{
					kind: "meta",
					text: ""
				}],
				{
					kind: "meta",
					text: `@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@`
				},
				...hunk.lines.flatMap((line) => {
					if (line.startsWith("\\")) return [];
					if (line.startsWith("+")) return [{
						kind: "added",
						text: line
					}];
					if (line.startsWith("-")) return [{
						kind: "removed",
						text: line
					}];
					return [{
						kind: "context",
						text: line
					}];
				})
			]);
		}
		function PromptDiffSection({ title, before, after }) {
			const lines = promptDiffLines(before, after);
			if (lines.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: TrajectoryTable_module_css_default.promptDiffSection,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
					className: TrajectoryTable_module_css_default.promptDiffTitle,
					children: title
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: TrajectoryTable_module_css_default.promptDiff,
					children: lines.map((line, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: TrajectoryTable_module_css_default[`promptDiffLine${line.kind}`],
						children: [line.text || " ", "\n"]
					}, index))
				})]
			});
		}
		function SystemPromptDiff({ before, after }) {
			const toolsBefore = JSON.stringify(before.tools, null, 2);
			const toolsAfter = JSON.stringify(after.tools, null, 2);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TrajectoryTable_module_css_default.promptDiffSections,
				children: [before.system !== after.system && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PromptDiffSection, {
					title: "System Prompt",
					before: before.system,
					after: after.system
				}), toolsBefore !== toolsAfter && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PromptDiffSection, {
					title: "Tools",
					before: toolsBefore,
					after: toolsAfter
				})]
			});
		}
		function ToolOutputBlocks({ blocks, error, preview }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: [
					TrajectoryTable_module_css_default.resultBlocks,
					preview ? TrajectoryTable_module_css_default.resultBlocksPreview : void 0,
					error ? TrajectoryTable_module_css_default.errorPayload : void 0
				].filter((value) => value !== void 0).join(" "),
				children: blocks.map((block, index) => block.imageSrc !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PanelImage, {
					block,
					preview
				}, index) : block.content !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: TrajectoryTable_module_css_default.resultBlockText,
					children: block.content
				}, index) : null)
			});
		}
		function MarkdownRecordContent({ record, rendered, preview = false, thinkingExpanded, onThinkingExpandedChange, onOpenCall }) {
			if (!rendered && record.cell.sourceBlocks && record.cell.sourceBlocks.length > 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SourceBlocks, {
				blocks: record.cell.sourceBlocks,
				onOpenCall
			});
			if (record.cell.thinkingDetail) {
				if (!rendered) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownFragment, {
					text: [record.cell.thinkingDetail, record.cell.outputDetail].filter((value) => value !== void 0 && value !== "").join("\n\n"),
					rendered: false,
					preview
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `${TrajectoryTable_module_css_default.assistantContent} ${TrajectoryTable_module_css_default.assistantContentRendered}`,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: preview && !record.cell.outputDetail ? `${TrajectoryTable_module_css_default.thinkingQuote} ${TrajectoryTable_module_css_default.thinkingQuoteOnlyPreview}` : TrajectoryTable_module_css_default.thinkingQuote,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: TrajectoryTable_module_css_default.thinkingToggle,
								"aria-expanded": thinkingExpanded,
								onClick: () => {
									onThinkingExpandedChange(!thinkingExpanded);
								},
								children: ["Thinking", /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
									className: TrajectoryTable_module_css_default.thinkingChevron,
									size: 12
								})]
							}), thinkingExpanded && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownFragment, {
								text: record.cell.thinkingDetail,
								rendered,
								preview
							})]
						}),
						record.cell.outputDetail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: TrajectoryTable_module_css_default.assistantOutput,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownFragment, {
								text: record.cell.outputDetail,
								rendered,
								preview
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AssistantToolCalls, {
							blocks: record.cell.sourceBlocks,
							preview,
							onOpenCall
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MessageImages, {
							blocks: record.cell.sourceBlocks,
							preview
						})
					]
				});
			}
			const source = markdownSource(record);
			const hasImages = record.cell.sourceBlocks?.some((block) => block.imageSrc !== void 0) === true;
			const hasToolCalls = record.cell.kind === "message" && record.cell.sourceBlocks?.some((block) => block.type === "tool-call") === true;
			if (!source && !hasImages && !hasToolCalls) {
				const emptyLabel = isToolCallOnly(record.cell) ? "Tool call only" : record.cell.text || "No content";
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: TrajectoryTable_module_css_default.noPayload,
					children: emptyLabel
				});
			}
			if (!rendered || !hasImages && !hasToolCalls) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownFragment, {
				text: source ?? "",
				rendered,
				preview
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
				source && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownFragment, {
					text: source,
					rendered: true,
					preview
				}),
				record.cell.kind === "message" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AssistantToolCalls, {
					blocks: record.cell.sourceBlocks,
					preview,
					onOpenCall
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MessageImages, {
					blocks: record.cell.sourceBlocks,
					preview
				})
			] });
		}
		function RecordTiming({ record }) {
			return record.cell.kind === "message" && record.cell.assistantMetrics !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AssistantTimingPanel, { metrics: record.cell.assistantMetrics }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
				className: TrajectoryTable_module_css_default.overview,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Started" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StartedAtValue, { timestamp: record.cell.startedAt ?? null })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatElapsedSeconds(record.cell.timeSeconds) })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Timing source" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: record.cell.timeSeconds === null ? "Not available" : "Session timestamps" })] })
				]
			});
		}
		function RequestTiming({ assistant, anchor, request }) {
			if (assistant !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordTiming, { record: assistant });
			if (request?.startedAt !== void 0) {
				const duration = request.completedAt === null || request.completedAt === void 0 ? null : Math.max(0, (request.completedAt - request.startedAt) / 1e3);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
					className: TrajectoryTable_module_css_default.overview,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Started" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StartedAtValue, { timestamp: request.startedAt })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatElapsedSeconds(duration) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Timing source" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: duration === null ? "Session timestamps (running)" : "Session timestamps" })] })
					]
				});
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
				className: TrajectoryTable_module_css_default.overview,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Started" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StartedAtValue, { timestamp: anchor?.cell.startedAt ?? null })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatElapsedSeconds(null) })] })]
			});
		}
		function RecordPayload({ record, direction, preview = false }) {
			const value = direction === "input" ? record.cell.inputDetail : record.cell.outputDetail;
			const missing = direction === "input" ? "No payload captured" : "No result captured";
			if (!value) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: missing
			});
			const error = direction === "output" && record.cell.isError === true;
			const payloadClass = preview ? TrajectoryTable_module_css_default.jsonPreview : TrajectoryTable_module_css_default.jsonPayload;
			const payloadClassName = error ? `${payloadClass} ${TrajectoryTable_module_css_default.errorPayload}` : payloadClass;
			const json = parseJsonContainer(value);
			if (direction === "output" && record.cell.outputBlocks?.length === 1 && record.cell.outputBlocks[0]?.type === "text" && json !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
				data: json,
				label: "Result JSON",
				className: payloadClassName
			});
			if (direction === "output" && record.cell.outputBlocks?.some((block) => block.imageSrc !== void 0 || block.content !== "") === true) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolOutputBlocks, {
				blocks: record.cell.outputBlocks,
				error,
				preview
			});
			if (direction === "input" && (record.cell.kind === "user" || record.cell.kind === "context") || direction === "output" && record.cell.kind === "message") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: [preview ? TrajectoryTable_module_css_default.markdownPreview : TrajectoryTable_module_css_default.markdownPayload, error ? TrajectoryTable_module_css_default.errorPayload : void 0].filter((className) => className !== void 0).join(" "),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.MarkdownText, { text: value })
			});
			if (json !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
				data: json,
				label: `${direction === "input" ? "Payload" : "Result"} JSON`,
				className: payloadClassName
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				className: [
					TrajectoryTable_module_css_default.payload,
					preview ? TrajectoryTable_module_css_default.payloadPreview : void 0,
					error ? TrajectoryTable_module_css_default.errorPayload : void 0,
					value === "No output" ? TrajectoryTable_module_css_default.noOutputText : void 0
				].filter((value) => value !== void 0).join(" "),
				children: value
			});
		}
		function RecordSchema({ record, preview = false }) {
			if (!record.cell.schemaDetail) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: TrajectoryTable_module_css_default.noPayload,
				children: "Schema unavailable"
			});
			const schema = parseToolSchema(record.cell.schemaDetail);
			if (schema !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: preview ? `${TrajectoryTable_module_css_default.schema} ${TrajectoryTable_module_css_default.schemaPreview}` : TrajectoryTable_module_css_default.schema,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
					className: TrajectoryTable_module_css_default.schemaIntro,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						className: TrajectoryTable_module_css_default.schemaName,
						children: schema.name
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: TrajectoryTable_module_css_default.schemaDescription,
						children: schema.description
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: TrajectoryTable_module_css_default.schemaParameters,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						className: TrajectoryTable_module_css_default.schemaParametersTitle,
						children: "Parameters"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.JsonTree, {
						data: schema.parameters,
						label: `${schema.name} parameters JSON`,
						className: TrajectoryTable_module_css_default.schemaTree
					})]
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				className: `${TrajectoryTable_module_css_default.payload} ${preview ? TrajectoryTable_module_css_default.payloadPreview : ""}`,
				children: record.cell.schemaDetail
			});
		}
		function parseToolSchema(value) {
			try {
				const parsed = JSON.parse(value);
				if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return void 0;
				const schema = parsed;
				if (typeof schema.name !== "string" || typeof schema.description !== "string" || typeof schema.parameters !== "object" || schema.parameters === null || Array.isArray(schema.parameters)) return void 0;
				return {
					name: schema.name,
					description: schema.description,
					parameters: schema.parameters
				};
			} catch {
				return;
			}
		}
		function parseJsonContainer(value) {
			try {
				const parsed = JSON.parse(value);
				return typeof parsed === "object" && parsed !== null ? parsed : void 0;
			} catch {
				return;
			}
		}
		function OverviewSection({ label, onOpen, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: TrajectoryTable_module_css_default.overviewSection,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
					className: TrajectoryTable_module_css_default.overviewHeading,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: TrajectoryTable_module_css_default.overviewTitle,
						onClick: onOpen,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
							className: TrajectoryTable_module_css_default.overviewTitleIcon,
							size: 12
						})]
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: `${TrajectoryTable_module_css_default.overviewPreview} ${TrajectoryTable_module_css_default.summaryScrollRegion}`,
					"data-summary-scroll-region": "",
					children
				})]
			});
		}
		/**
		* Render trajectory events as a dense ledger with turn and step separators.
		* Clicking ledger whitespace clears the active record or request selection.
		* @param props - Grouped trajectory data and whole-ledger fold state.
		* @returns The ledger and an optional local record inspector.
		*/
		function TrajectoryTable({ requestNumbers: sessionRequestNumbers, turns, streamingCells = [], timelineFocusIndexes = null, searchMatchIndexes = null, onSelectedIndexChange, onRecordSelect, recordSelection = null, recordFocus = null, historyLoading = false, olderHistoryLoading = false, historyStartSeq, hasOlderRecords = false, onLoadOlder, onClearSelection, collapsedTurns, onToggleTurn, collapsedAssistants, onToggleAssistant, inspectCallId = null, onInspectApplied }) {
			const [selectedRecordId, setSelectedRecordId] = (0, react.useState)(null);
			const [selectedRequest, setSelectedRequest] = (0, react.useState)(null);
			const [activeTab, setActiveTab] = (0, react.useState)("overview");
			const [thinkingExpanded, setThinkingExpanded] = (0, react.useState)(false);
			const [detailsWidth, setDetailsWidth] = (0, react.useState)(null);
			const [toolRequestOffset, setToolRequestOffset] = (0, react.useState)(null);
			const detailsResizeDrag = (0, react.useRef)(null);
			const appliedRecordSelection = (0, react.useRef)(null);
			const appliedRecordFocus = (0, react.useRef)(null);
			const tabHistory = (0, react.useRef)(new Set(["overview"]));
			const rootRef = (0, react.useRef)(null);
			const tablePaneRef = (0, react.useRef)(null);
			const followsTableTail = (0, react.useRef)(false);
			const tableScrollInitialized = (0, react.useRef)(false);
			const [tableScrollReady, setTableScrollReady] = (0, react.useState)(false);
			const pendingScrollRecordId = (0, react.useRef)(null);
			const loadingOlder = (0, react.useRef)(false);
			const [olderLoading, setOlderLoading] = (0, react.useState)(false);
			const olderLoadAnchor = (0, react.useRef)(null);
			const allRecords = (0, react.useMemo)(() => flattenRecords(turns), [turns]);
			const streamingCellsByIndex = (0, react.useMemo)(() => new Map(streamingCells.map((cell) => [cell.index, cell])), [streamingCells]);
			const currentRecord = (0, react.useCallback)((record) => {
				const cell = streamingCellsByIndex.get(record.cell.index);
				return cell === void 0 ? record : {
					...record,
					cell
				};
			}, [streamingCellsByIndex]);
			const selectedTemplate = (0, react.useMemo)(() => selectedRecordId === null ? void 0 : allRecords.find((record) => trajectoryRecordId(record.cell) === selectedRecordId), [allRecords, selectedRecordId]);
			const selected = selectedTemplate === void 0 ? void 0 : currentRecord(selectedTemplate);
			const selectedIndex = selected?.cell.index ?? null;
			(0, react.useEffect)(() => {
				onSelectedIndexChange?.(selectedIndex);
			}, [onSelectedIndexChange, selectedIndex]);
			const requestBoundaries = (0, react.useMemo)(() => indexRequestBoundaries(allRecords), [allRecords]);
			const requestNumbers = (0, react.useMemo)(() => indexRequestNumbers(allRecords, sessionRequestNumbers, requestBoundaries), [
				allRecords,
				requestBoundaries,
				sessionRequestNumbers
			]);
			const records = (0, react.useMemo)(() => {
				if (searchMatchIndexes !== null) return filterRecords(allRecords, searchMatchIndexes);
				const turnRecords = collapsedTurns.size === 0 ? allRecords : collapseTurnRecords(allRecords, collapsedTurns);
				return collapsedAssistants.size === 0 ? turnRecords : collapseAssistantRecords(turnRecords, collapsedAssistants);
			}, [
				allRecords,
				collapsedAssistants,
				collapsedTurns,
				searchMatchIndexes
			]);
			const projectedVirtualRows = (0, react.useMemo)(() => groupTrajectoryVirtualRows(records), [records]);
			const virtualRowStructure = useStableVirtualRowStructure(projectedVirtualRows);
			const virtualizationEnabled = hasOlderRecords || records.length > VIRTUALIZATION_THRESHOLD;
			const virtualScrollMargin = hasOlderRecords ? HISTORY_LOAD_ROW_HEIGHT_PX : 0;
			const estimateVirtualRowSize = (0, react.useCallback)((index) => virtualRowStructure[index]?.height ?? 30, [virtualRowStructure]);
			const getVirtualRowKey = (0, react.useCallback)((index) => virtualRowStructure[index]?.key ?? index, [virtualRowStructure]);
			const getTableScrollElement = (0, react.useCallback)(() => tablePaneRef.current, []);
			const rowVirtualizer = useVirtualizer({
				count: virtualizationEnabled ? virtualRowStructure.length : 0,
				enabled: virtualizationEnabled,
				estimateSize: estimateVirtualRowSize,
				getItemKey: getVirtualRowKey,
				getScrollElement: getTableScrollElement,
				initialRect: {
					width: 0,
					height: VIRTUAL_INITIAL_VIEWPORT_HEIGHT_PX
				},
				anchorTo: "end",
				overscan: VIRTUAL_OVERSCAN_ROWS,
				scrollMargin: virtualScrollMargin,
				scrollEndThreshold: BOTTOM_FOLLOW_THRESHOLD_PX
			});
			const virtualIndexByRecordId = (0, react.useMemo)(() => {
				const indexes = /* @__PURE__ */ new Map();
				for (const [virtualIndex, row] of projectedVirtualRows.entries()) for (const entry of row.entries) if (entry.record.collapsedSummary === void 0) indexes.set(trajectoryRecordId(entry.record.cell), virtualIndex);
				return indexes;
			}, [projectedVirtualRows]);
			const virtualItems = virtualizationEnabled ? rowVirtualizer.getVirtualItems() : [];
			const virtualTop = Math.max(0, (virtualItems[0]?.start ?? 0) - virtualScrollMargin);
			const virtualBottom = virtualItems.length === 0 ? 0 : Math.max(0, rowVirtualizer.getTotalSize() + virtualScrollMargin - (virtualItems.at(-1)?.end ?? 0));
			const renderedRecords = virtualizationEnabled ? virtualItems.flatMap((item) => {
				const row = projectedVirtualRows[item.index];
				if (row === void 0) return [];
				return row.entries.map((entry, entryIndex) => ({
					record: currentRecord(entry.record),
					position: entry.logicalIndex,
					terminalRequestBoundary: entry.record.cell.requestOnly === true && row.entries.at(-1)?.record.cell.requestOnly === true && entryIndex === row.entries.length - 1
				}));
			}) : records.map((record, position) => ({
				record: currentRecord(record),
				position,
				terminalRequestBoundary: record.cell.requestOnly === true && position === records.length - 1
			}));
			const requestBoundaryRuns = (0, react.useMemo)(() => indexRequestBoundaryRuns(records), [records]);
			const selectedPrompt = selected?.cell.kind === "system" ? selected.cell.promptDetail : void 0;
			const selectedPreviousPrompt = selected?.cell.kind === "system" ? selected.cell.previousPromptDetail : void 0;
			const promptSelected = selectedPrompt !== void 0;
			const selectedState = selected === void 0 ? void 0 : stateOf(selected);
			const selectedRequestRecords = (0, react.useMemo)(() => selectedRequest === null ? [] : allRecords.filter((record) => record.turn === selectedRequest.turn && record.group === selectedRequest.group), [allRecords, selectedRequest]).map(currentRecord);
			const selectedRequestAssistant = selectedRequestRecords.find((record) => record.cell.kind === "message");
			const selectedRequestAnchor = selectedRequestAssistant ?? selectedRequestRecords[0];
			const selectedRequestNumber = selectedRequest === null ? void 0 : requestNumbers.get(requestKey(selectedRequest.turn, selectedRequest.group));
			const selectedRequestInfo = selectedRequest === null ? void 0 : sessionRequestNumbers?.find((request) => selectedRequest.seq === void 0 ? request.turn === selectedRequest.turn && request.group === selectedRequest.group : request.seq === selectedRequest.seq);
			const selectedRequestState = selectedRequest === null ? void 0 : selectedRequestInfo?.status ?? (selectedRequestAssistant?.cell.assistantMetrics?.completedTime === null ? "running" : selectedRequestAssistant === void 0 && selectedRequestRecords.some((record) => stateOf(record) === "running") ? "running" : "complete");
			const selectedRequestToolCalls = selectedRequestRecords.filter((record) => record.cell.kind === "tool").length;
			const selectedRequestSubtoolCalls = selectedRequestRecords.filter((record) => record.cell.kind === "subtool").length;
			const selectedRequestResultTemplate = selectedRequestInfo?.resultSeq === void 0 ? selectedRequestAssistant : allRecords.find((record) => record.cell.sourceSeq === selectedRequestInfo.resultSeq);
			const selectedRequestResult = selectedRequestResultTemplate === void 0 ? void 0 : currentRecord(selectedRequestResultTemplate);
			const selectedRequestUsage = selectedRequestInfo?.usage ?? (selectedRequestAssistant === void 0 ? void 0 : {
				...selectedRequestAssistant.cell.input === void 0 ? {} : { input: selectedRequestAssistant.cell.input },
				...selectedRequestAssistant.cell.cacheRead === void 0 ? {} : { cacheRead: selectedRequestAssistant.cell.cacheRead },
				...selectedRequestAssistant.cell.cacheWrite === void 0 ? {} : { cacheWrite: selectedRequestAssistant.cell.cacheWrite },
				...selectedRequestAssistant.cell.output === void 0 ? {} : { output: selectedRequestAssistant.cell.output },
				...selectedRequestAssistant.cell.think === void 0 ? {} : { reasoning: selectedRequestAssistant.cell.think }
			});
			const selectedRequestCumulativeUsage = selectedRequestInfo?.cumulativeUsage ?? selectedRequestUsage;
			const selectedRequestOptions = selectedRequestInfo?.requestConfig;
			const activeTurn = selectedRequest === null ? selected?.turn : selectedRequest.turn;
			const activeSection = selectedRequest === null ? selected?.section : selectedRequestRecords[0]?.section;
			const selectedTabs = selectedRequest !== null ? REQUEST_TABS.filter((tab) => tab.id !== "options" || selectedRequestOptions !== void 0) : selected === void 0 ? [] : detailTabs(selected);
			const selectedParents = selected === void 0 ? {} : parentRecords(allRecords, selected);
			const selectedParentMessage = selectedParents.message;
			const selectedParentTool = selectedParents.tool;
			const selectedAssistantRequest = selected?.cell.kind === "message" ? requestNumbers.get(requestKey(selected.turn, selected.group)) : void 0;
			const selectedAssistantRequestInfo = selectedAssistantRequest === void 0 ? void 0 : sessionRequestNumbers?.find((request) => request.number === selectedAssistantRequest);
			const selectedAssistantRequestTarget = selected !== void 0 && selectedAssistantRequest !== void 0 ? {
				turn: selected.turn,
				group: selected.group,
				...selectedAssistantRequestInfo?.seq === void 0 ? {} : { seq: selectedAssistantRequestInfo.seq }
			} : void 0;
			const hasSelectedHierarchy = selectedAssistantRequestTarget !== void 0 || selectedParents.message !== void 0 || selectedParents.tool !== void 0;
			const splitStyle = toolRequestOffset === null ? void 0 : { "--trajectory-tool-request-width": `calc(58cqw - ${toolRequestOffset}px)` };
			const activateTab = (tab) => {
				tabHistory.current.delete(tab);
				tabHistory.current.add(tab);
				setActiveTab(tab);
			};
			const clearInspectorSelection = () => {
				setSelectedRecordId(null);
				setSelectedRequest(null);
			};
			const clearAllSelections = () => {
				clearInspectorSelection();
				onClearSelection?.();
			};
			const selectRecord = (0, react.useCallback)((index) => {
				const record = allRecords.find((candidate) => candidate.cell.index === index);
				onRecordSelect?.(index);
				setSelectedRequest(null);
				setSelectedRecordId(record === void 0 ? null : trajectoryRecordId(record.cell));
				if (record === void 0) return;
				const tabs = detailTabs(record);
				const available = new Set(tabs.map((tab) => tab.id));
				setActiveTab([...tabHistory.current].reverse().find((tab) => available.has(tab)) ?? tabs[0]?.id ?? "overview");
			}, [allRecords, onRecordSelect]);
			(0, react.useEffect)(() => {
				if (recordSelection === null || appliedRecordSelection.current === recordSelection) return;
				appliedRecordSelection.current = recordSelection;
				selectRecord(recordSelection.index);
				const record = allRecords.find((candidate) => candidate.cell.index === recordSelection.index);
				pendingScrollRecordId.current = record === void 0 ? null : trajectoryRecordId(record.cell);
			}, [
				allRecords,
				recordSelection,
				selectRecord
			]);
			(0, react.useEffect)(() => {
				if (recordFocus === null || appliedRecordFocus.current === recordFocus) return;
				appliedRecordFocus.current = recordFocus;
				const record = allRecords.find((candidate) => candidate.cell.index === recordFocus.index);
				pendingScrollRecordId.current = record === void 0 ? null : trajectoryRecordId(record.cell);
			}, [allRecords, recordFocus]);
			const selectRequest = (request, tab = "overview") => {
				setSelectedRecordId(null);
				setSelectedRequest(request);
				activateTab(tab);
			};
			const openRecordSummary = (target) => {
				const targetAt = allRecords.findIndex((record) => record.cell.index === target.cell.index);
				if (target.turn !== null && collapsedTurns.has(target.turn)) onToggleTurn(target.turn);
				if (target.cell.kind === "tool" || target.cell.kind === "subtool") for (let i = targetAt - 1; i >= 0; i--) {
					const candidate = allRecords[i];
					if (candidate === void 0 || candidate.turn !== target.turn) break;
					if (candidate.cell.kind !== "message") continue;
					const assistantId = trajectoryRecordId(candidate.cell);
					if (collapsedAssistants.has(assistantId)) onToggleAssistant(assistantId);
					break;
				}
				setSelectedRequest(null);
				setSelectedRecordId(trajectoryRecordId(target.cell));
				activateTab("overview");
			};
			const openCallSummary = (callId) => {
				const target = allRecords.find((record) => record.cell.callId === callId);
				if (target !== void 0) openRecordSummary(target);
			};
			const openRecordSummaryRef = (0, react.useRef)(openRecordSummary);
			openRecordSummaryRef.current = openRecordSummary;
			(0, react.useEffect)(() => {
				if (inspectCallId === null) return;
				const target = flattenRecords(turns).find((record) => record.cell.callId === inspectCallId);
				if (target === void 0) return;
				openRecordSummaryRef.current(target);
				pendingScrollRecordId.current = trajectoryRecordId(target.cell);
				onInspectApplied?.();
			}, [
				inspectCallId,
				turns,
				onInspectApplied
			]);
			(0, react.useEffect)(() => {
				const id = pendingScrollRecordId.current;
				if (id === null) return;
				const position = records.findIndex((record) => trajectoryRecordId(record.cell) === id && record.collapsedSummary === void 0);
				if (position === -1) return;
				if (virtualizationEnabled) {
					const virtualIndex = virtualIndexByRecordId.get(id);
					if (virtualIndex === void 0) return;
					pendingScrollRecordId.current = null;
					followsTableTail.current = false;
					rowVirtualizer.scrollToIndex(virtualIndex, {
						behavior: "smooth",
						align: "center"
					});
					return;
				}
				pendingScrollRecordId.current = null;
				followsTableTail.current = false;
				const recordIndex = records[position]?.cell.index;
				const row = recordIndex === void 0 ? null : rootRef.current?.querySelector(`tr[data-record-index="${recordIndex}"]`);
				/* v8 ignore next -- jsdom lacks scrollIntoView; browsers always have it. */
				if (row !== void 0 && row !== null && typeof row.scrollIntoView === "function") row.scrollIntoView({
					behavior: "smooth",
					block: "center"
				});
			}, [
				records,
				rowVirtualizer,
				virtualIndexByRecordId,
				virtualizationEnabled
			]);
			(0, react.useEffect)(() => {
				if (timelineFocusIndexes === null || timelineFocusIndexes.size === 0) return;
				const focusedPositions = records.flatMap((record, position) => record.collapsedSummary === void 0 && record.cell.requestOnly !== true && timelineFocusIndexes.has(record.cell.index) ? [position] : []);
				const first = focusedPositions.at(0);
				const last = focusedPositions.at(-1);
				if (first === void 0 || last === void 0) return;
				if (!virtualizationEnabled) {
					const ledger = rootRef.current;
					if (ledger === null) return;
					const focusedRows = [...ledger.querySelectorAll("tr[data-timeline-focus=\"inside\"]")];
					const firstRow = focusedRows.at(0);
					const lastRow = focusedRows.at(-1);
					if (firstRow === void 0 || lastRow === void 0) return;
					const focusHeight = lastRow.getBoundingClientRect().bottom - firstRow.getBoundingClientRect().top;
					const target = focusHeight > ledger.clientHeight ? firstRow : focusedRows[Math.floor((focusedRows.length - 1) / 2)];
					/* v8 ignore next -- jsdom lacks scrollIntoView; browsers always have it. */
					if (target !== void 0 && typeof target.scrollIntoView === "function") {
						followsTableTail.current = false;
						target.scrollIntoView({
							behavior: "smooth",
							block: focusHeight > ledger.clientHeight ? "start" : "center"
						});
					}
					return;
				}
				const focusedVirtualIndexes = [...new Set(focusedPositions.flatMap((position) => {
					const record = records[position];
					if (record === void 0) return [];
					const virtualIndex = virtualIndexByRecordId.get(trajectoryRecordId(record.cell));
					return virtualIndex === void 0 ? [] : [virtualIndex];
				}))].sort((left, right) => left - right);
				const firstVirtual = focusedVirtualIndexes.at(0);
				const lastVirtual = focusedVirtualIndexes.at(-1);
				if (firstVirtual === void 0 || lastVirtual === void 0) return;
				const paneHeight = tablePaneRef.current?.clientHeight ?? 0;
				const focusHeight = projectedVirtualRows.slice(firstVirtual, lastVirtual + 1).reduce((height, row) => height + row.height, 0);
				followsTableTail.current = false;
				rowVirtualizer.scrollToIndex(focusHeight > paneHeight ? firstVirtual : focusedVirtualIndexes[Math.floor((focusedVirtualIndexes.length - 1) / 2)] ?? firstVirtual, {
					behavior: "smooth",
					align: focusHeight > paneHeight ? "start" : "center"
				});
			}, [
				projectedVirtualRows,
				records,
				rowVirtualizer,
				timelineFocusIndexes,
				virtualIndexByRecordId,
				virtualizationEnabled
			]);
			const requestOlder = (0, react.useCallback)((pane, requireTop) => {
				if (!hasOlderRecords || onLoadOlder === void 0 || loadingOlder.current || olderHistoryLoading || requireTop && pane.scrollTop > OLDER_LOAD_THRESHOLD_PX) return;
				loadingOlder.current = true;
				setOlderLoading(true);
				olderLoadAnchor.current = {
					historyStartSeq,
					scrollHeight: pane.scrollHeight,
					scrollTop: pane.scrollTop
				};
				onLoadOlder().then((advanced) => {
					if (!advanced) olderLoadAnchor.current = null;
				}).finally(() => {
					loadingOlder.current = false;
					setOlderLoading(false);
				});
			}, [
				hasOlderRecords,
				historyStartSeq,
				olderHistoryLoading,
				onLoadOlder
			]);
			(0, react.useLayoutEffect)(() => {
				const pane = tablePaneRef.current;
				if (pane === null) return;
				const anchor = olderLoadAnchor.current;
				if (anchor !== null && anchor.historyStartSeq !== historyStartSeq) {
					if (!virtualizationEnabled) pane.scrollTop = anchor.scrollTop + pane.scrollHeight - anchor.scrollHeight;
					olderLoadAnchor.current = null;
					followsTableTail.current = false;
					return;
				}
				if (!tableScrollInitialized.current) {
					if (historyLoading) return;
					tableScrollInitialized.current = true;
					followsTableTail.current = true;
					if (virtualizationEnabled) rowVirtualizer.scrollToEnd({ behavior: "auto" });
					else pane.scrollTop = pane.scrollHeight;
					setTableScrollReady(true);
					return;
				}
				if (!followsTableTail.current) return;
				if (virtualizationEnabled) rowVirtualizer.scrollToEnd({ behavior: "auto" });
				else pane.scrollTop = pane.scrollHeight;
			}, [
				historyLoading,
				historyStartSeq,
				rowVirtualizer,
				virtualRowStructure,
				virtualizationEnabled
			]);
			const olderBusy = olderHistoryLoading || olderLoading;
			const showInitialLoading = historyLoading || !tableScrollReady;
			const historyRowOffset = hasOlderRecords ? 1 : 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				className: TrajectoryTable_module_css_default.split,
				style: splitStyle,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: tablePaneRef,
					className: TrajectoryTable_module_css_default.tablePane,
					"data-trajectory-scroll": "",
					onScroll: (event) => {
						const pane = event.currentTarget;
						followsTableTail.current = pane.scrollHeight - pane.clientHeight - pane.scrollTop <= BOTTOM_FOLLOW_THRESHOLD_PX;
						requestOlder(pane, true);
					},
					onClick: (event) => {
						if (event.target === event.currentTarget) clearAllSelections();
					},
					children: [showInitialLoading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: TrajectoryTable_module_css_default.historyLoading,
						role: "status",
						"aria-live": "polite",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: TrajectoryTable_module_css_default.historyLoadingBar,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: TrajectoryTable_module_css_default.historyLoadingSpinner,
								"aria-hidden": "true"
							}), "Loading trajectory…"]
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
						className: TrajectoryTable_module_css_default.table,
						"data-scroll-ready": tableScrollReady || void 0,
						"aria-rowcount": records.length + historyRowOffset,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("colgroup", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("col", { className: TrajectoryTable_module_css_default.eventColumn }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("col", { className: TrajectoryTable_module_css_default.contentColumn })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tbody", { children: [
							hasOlderRecords && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", {
								className: TrajectoryTable_module_css_default.historyLoadRow,
								"data-history-load": "",
								"aria-rowindex": 1,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									colSpan: 2,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: TrajectoryTable_module_css_default.historyLoadButton,
										disabled: olderBusy || onLoadOlder === void 0,
										"aria-label": olderBusy ? "Loading earlier history…" : "Load earlier history",
										onClick: () => {
											const pane = tablePaneRef.current;
											if (pane !== null) requestOlder(pane, false);
										},
										children: [
											olderBusy && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: TrajectoryTable_module_css_default.historyLoadingSpinner,
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: olderBusy ? "Loading earlier history…" : "Load earlier history"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: TrajectoryTable_module_css_default.visuallyHidden,
												role: "status",
												"aria-live": "polite",
												children: olderBusy ? "Loading earlier history…" : ""
											})
										]
									})
								})
							}),
							virtualTop > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", {
								className: TrajectoryTable_module_css_default.virtualSpacer,
								"data-virtual-spacer": "top",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									colSpan: 2,
									style: { "--trajectory-virtual-spacer-height": `${virtualTop}px` }
								})
							}),
							renderedRecords.map(({ record, position, terminalRequestBoundary }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordPresentation, {
								cell: record.cell,
								children: ({ displayText, listDisplayText, resultText, toolCallOnly, toolCallText }) => {
									const isCollapsedSummary = record.collapsedSummary !== void 0;
									const isRequestOnly = record.cell.requestOnly === true;
									const isInitialSystem = record.cell.kind === "system" && record.cell.index === allRecords[0]?.cell.index;
									const key = requestKey(record.turn, record.group);
									const request = requestBoundaries.get(key) === record.cell.index && !isCollapsedSummary && (record.turn === null || !collapsedTurns.has(record.turn)) ? requestNumbers.get(key) : void 0;
									const requestInfo = request === void 0 ? void 0 : sessionRequestNumbers?.find((candidate) => candidate.number === request);
									const requestStatus = requestInfo?.status ?? (record.cell.isError === true ? "error" : void 0);
									const requestRunIndex = requestBoundaryRuns.get(record.cell.index) ?? 0;
									const requestBoundaryStyle = { "--request-boundary-offset": `${requestRunIndex * 8}px` };
									const requestLabel = request === void 0 ? void 0 : `Request #${request}${requestInfo?.purpose === "compaction" ? " · Compaction" : ""}`;
									const requestSelected = request !== void 0 && selectedRequest?.turn === record.turn && selectedRequest.group === record.group;
									const sectionActive = record.turn === null ? activeSection === record.section : activeTurn === record.turn;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", {
										tabIndex: isRequestOnly ? -1 : 0,
										"aria-rowindex": position + 1 + historyRowOffset,
										"aria-label": isCollapsedSummary ? `Collapsed ${record.collapsedSummaryKind} summary, ${record.collapsedSummary}` : isRequestOnly ? `Request ${request ?? ""}, compaction` : `${request === void 0 ? "" : `Request ${request}, `}${KIND_LABEL[record.cell.kind]}, ${listDisplayText || "no content"}`,
										"aria-selected": !isCollapsedSummary && !isRequestOnly && selectedIndex === record.cell.index,
										"data-kind": record.cell.kind,
										"data-trajectory-row-key": trajectoryVirtualRecordKey(record),
										"data-virtual-position": virtualizationEnabled ? position : void 0,
										"data-record-index": !isCollapsedSummary && !isRequestOnly ? record.cell.index : void 0,
										"data-request-only": isRequestOnly || void 0,
										"data-terminal-request-boundary": terminalRequestBoundary || void 0,
										"data-group-start": record.groupStart || void 0,
										"data-turn-start": record.turnStart || void 0,
										"data-error": record.cell.isError || void 0,
										"data-running": stateOf(record) === "running" || void 0,
										"data-turn-end": record.turnEnd || void 0,
										"data-collapsed-summary": record.collapsedSummaryKind,
										"data-selected": !isCollapsedSummary && selectedIndex === record.cell.index || void 0,
										"data-timeline-focus": isCollapsedSummary || timelineFocusIndexes === null ? void 0 : timelineFocusIndexes.has(record.cell.index) ? "inside" : "outside",
										onClick: isRequestOnly ? void 0 : isCollapsedSummary ? () => {
											if (record.collapsedSummaryKind === "turn" && record.turn !== null) onToggleTurn(record.turn);
											else onToggleAssistant(trajectoryRecordId(record.cell));
										} : () => {
											selectRecord(record.cell.index);
										},
										onDoubleClick: (event) => {
											if (isCollapsedSummary || isRequestOnly) return;
											if (record.turn !== null && collapsedTurns.has(record.turn)) {
												event.preventDefault();
												onToggleTurn(record.turn);
												return;
											}
											if (record.cell.kind === "message" && assistantToolCalls(allRecords, record.cell.index).length > 0) {
												event.preventDefault();
												onToggleAssistant(trajectoryRecordId(record.cell));
												return;
											}
											if (!record.turnStart) return;
											if (record.turn === null) return;
											if (allRecords.filter((candidate) => candidate.turn === record.turn && candidate.cell.requestOnly !== true && candidate.cell.kind !== "system").length <= 1) return;
											event.preventDefault();
											onToggleTurn(record.turn);
										},
										onKeyDown: (event) => {
											if (isRequestOnly) return;
											if (event.key !== "Enter" && event.key !== " ") return;
											event.preventDefault();
											if (isCollapsedSummary) {
												if (record.collapsedSummaryKind === "turn" && record.turn !== null) onToggleTurn(record.turn);
												else onToggleAssistant(trajectoryRecordId(record.cell));
												return;
											}
											selectRecord(record.cell.index);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("td", {
											className: TrajectoryTable_module_css_default.event,
											children: [
												request !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: requestSelected ? `${TrajectoryTable_module_css_default.requestBoundaryControl} ${TrajectoryTable_module_css_default.requestBoundaryControlActive}` : TrajectoryTable_module_css_default.requestBoundaryControl,
													"aria-label": requestLabel,
													"aria-pressed": requestSelected,
													"data-label": requestLabel,
													"data-request-run-index": requestRunIndex,
													"data-request-status": requestStatus,
													style: requestBoundaryStyle,
													onClick: (event) => {
														event.stopPropagation();
														selectRequest({
															turn: record.turn,
															group: record.group,
															...requestInfo?.seq === void 0 ? {} : { seq: requestInfo.seq }
														});
													},
													onDoubleClick: (event) => {
														event.stopPropagation();
													}
												}),
												record.turn !== null && activeTurn === record.turn && !isInitialSystem && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: TrajectoryTable_module_css_default.turnRail,
													"aria-hidden": "true"
												}),
												!isCollapsedSummary && selectedIndex === record.cell.index && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: TrajectoryTable_module_css_default.selectionRail,
													"aria-hidden": "true"
												}),
												!isCollapsedSummary && !isRequestOnly && record.turnStart && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: sectionActive ? `${TrajectoryTable_module_css_default.turnLabel} ${TrajectoryTable_module_css_default.turnLabelActive}` : TrajectoryTable_module_css_default.turnLabel,
													"aria-label": sectionLabel(record.turn),
													children: record.turn === null ? sectionLabel(record.turn) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: TrajectoryTable_module_css_default.turnLabelFull,
														"aria-hidden": "true",
														children: sectionLabel(record.turn)
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: TrajectoryTable_module_css_default.turnLabelCompact,
														"aria-hidden": "true",
														children: ["#", record.turn]
													})] })
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: TrajectoryTable_module_css_default.eventInner,
													children: !isCollapsedSummary && !isRequestOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: TrajectoryTable_module_css_default.kindSlot,
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: `${TrajectoryTable_module_css_default.kindTag} ${record.cell.kind === "system" ? TrajectoryTable_module_css_default.systemNeutral : record.cell.kind === "context" ? TrajectoryTable_module_css_default.contextGreen : record.cell.kind === "compacted" ? TrajectoryTable_module_css_default.compacted : record.cell.kind === "tool" ? TrajectoryTable_module_css_default.toolAmber : record.cell.kind === "message" ? TrajectoryTable_module_css_default.assistantVioletBright : record.cell.kind === "subtool" ? TrajectoryTable_module_css_default.subtoolAmber : TrajectoryTable_module_css_default[record.cell.kind]}`,
															"data-role-kind": record.cell.kind,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
																label: KIND_LABEL[record.cell.kind],
																side: "right",
																children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: TrajectoryTable_module_css_default.kindTagIcon,
																	"aria-hidden": "true",
																	children: KIND_ICON[record.cell.kind]
																})
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: TrajectoryTable_module_css_default.kindTagLabel,
																children: KIND_LABEL[record.cell.kind]
															})]
														})
													})
												})
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
											className: TrajectoryTable_module_css_default.content,
											children: isRequestOnly ? null : record.collapsedSummary !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: TrajectoryTable_module_css_default.collapsedTurnContent,
												title: record.collapsedSummary,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: TrajectoryTable_module_css_default.collapsedTurnEllipsis,
													children: "…"
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: TrajectoryTable_module_css_default.collapsedTurnText,
													children: record.collapsedSummary
												})]
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: resultText === void 0 ? TrajectoryTable_module_css_default.contentText : TrajectoryTable_module_css_default.resultPreview,
												title: resultText === void 0 ? listDisplayText : `${listDisplayText} → ${resultText}`,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: resultText === void 0 ? void 0 : TrajectoryTable_module_css_default.resultRequest,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordListText, {
														displayText,
														toolCallOnly,
														toolCallText
													})
												}), resultText !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: record.cell.isError ? `${TrajectoryTable_module_css_default.inlineResult} ${TrajectoryTable_module_css_default.error}` : TrajectoryTable_module_css_default.inlineResult,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: TrajectoryTable_module_css_default.arrow,
														children: "→"
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: resultText === "No output" ? `${TrajectoryTable_module_css_default.inlineResultText} ${TrajectoryTable_module_css_default.noOutputText}` : TrajectoryTable_module_css_default.inlineResultText,
														children: resultText
													})]
												})]
											})
										})]
									});
								}
							}, trajectoryVirtualRecordKey(record))),
							virtualBottom > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", {
								className: TrajectoryTable_module_css_default.virtualSpacer,
								"data-virtual-spacer": "bottom",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									colSpan: 2,
									style: { "--trajectory-virtual-spacer-height": `${virtualBottom}px` }
								})
							})
						] })]
					})]
				}), (selectedRequest !== null || promptSelected || selected !== void 0 && selectedState !== void 0) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
					className: TrajectoryTable_module_css_default.details,
					"aria-label": "Event details",
					style: detailsWidth === null ? void 0 : { width: detailsWidth },
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: TrajectoryTable_module_css_default.detailsResizeHandle,
							role: "separator",
							"aria-label": "Resize event details",
							"aria-controls": "trajectory-detail-panel",
							"aria-orientation": "vertical",
							tabIndex: 0,
							title: "Drag to resize. Double-click to reset.",
							onDoubleClick: () => {
								setDetailsWidth(null);
								setToolRequestOffset(null);
							},
							onPointerDown: (event) => {
								if (event.button !== 0) return;
								const details = event.currentTarget.parentElement;
								if (details === null) return;
								const split = details.parentElement;
								if (split === null) return;
								const splitWidth = split.getBoundingClientRect().width;
								detailsResizeDrag.current = {
									pointerId: event.pointerId,
									startX: event.clientX,
									startWidth: details.getBoundingClientRect().width,
									splitWidth,
									startToolRequestOffset: toolRequestOffset ?? splitWidth * TOOL_REQUEST_SHARE - defaultToolRequestWidth(splitWidth)
								};
								event.currentTarget.setPointerCapture(event.pointerId);
								event.preventDefault();
							},
							onPointerMove: (event) => {
								const drag = detailsResizeDrag.current;
								if (drag === null || drag.pointerId !== event.pointerId) return;
								const nextDetailsWidth = clampDetailsWidth(drag.startWidth + drag.startX - event.clientX, drag.splitWidth);
								setDetailsWidth(nextDetailsWidth);
								setToolRequestOffset(drag.startToolRequestOffset + (nextDetailsWidth - drag.startWidth) * TOOL_REQUEST_SHARE);
							},
							onPointerUp: (event) => {
								if (detailsResizeDrag.current?.pointerId !== event.pointerId) return;
								detailsResizeDrag.current = null;
								event.currentTarget.releasePointerCapture(event.pointerId);
							},
							onPointerCancel: () => {
								detailsResizeDrag.current = null;
							},
							onKeyDown: (event) => {
								if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
								const details = event.currentTarget.parentElement;
								if (details === null) return;
								const split = details.parentElement;
								if (split === null) return;
								const direction = event.key === "ArrowLeft" ? 1 : -1;
								const currentDetailsWidth = details.getBoundingClientRect().width;
								const splitWidth = split.getBoundingClientRect().width;
								const nextDetailsWidth = clampDetailsWidth(currentDetailsWidth + direction * DETAILS_RESIZE_STEP, splitWidth);
								const currentToolRequestOffset = toolRequestOffset ?? splitWidth * TOOL_REQUEST_SHARE - defaultToolRequestWidth(splitWidth);
								setDetailsWidth(nextDetailsWidth);
								setToolRequestOffset(currentToolRequestOffset + (nextDetailsWidth - currentDetailsWidth) * TOOL_REQUEST_SHARE);
								event.preventDefault();
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: TrajectoryTable_module_css_default.detailsHeader,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTable_module_css_default.detailsTitle,
								children: selectedRequest !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: TrajectoryTable_module_css_default.requestDetailsDot,
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: TrajectoryTable_module_css_default.requestDetailsName,
										children: ["Request #", selectedRequestNumber ?? "—"]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: TrajectoryTable_module_css_default.detailsLocation,
										children: selectedRequestInfo?.purpose === "compaction" ? `Compaction · ${sectionLabel(selectedRequest.turn)}` : sectionLabel(selectedRequest.turn)
									})
								] }) : promptSelected ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: `${TrajectoryTable_module_css_default.kindTag} ${TrajectoryTable_module_css_default.systemNeutral}`,
									children: "SYSTEM"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryTable_module_css_default.detailsLocation,
									children: selected?.cell.text
								})] }) : selected !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: `${TrajectoryTable_module_css_default.kindTag} ${selected.cell.kind === "context" ? TrajectoryTable_module_css_default.contextGreen : selected.cell.kind === "compacted" ? TrajectoryTable_module_css_default.compacted : selected.cell.kind === "tool" ? TrajectoryTable_module_css_default.toolAmber : selected.cell.kind === "message" ? TrajectoryTable_module_css_default.assistantVioletBright : selected.cell.kind === "subtool" ? TrajectoryTable_module_css_default.subtoolAmber : TrajectoryTable_module_css_default[selected.cell.kind]}`,
									children: KIND_LABEL[selected.cell.kind]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryTable_module_css_default.detailsLocation,
									children: selected.cell.kind === "compacted" ? sectionLabel(selected.turn) : `${sectionLabel(selected.turn)} · ${selected.group}`
								})] })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: TrajectoryTable_module_css_default.close,
								"aria-label": "Close details",
								onClick: clearInspectorSelection,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "×"
								})
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: TrajectoryTable_module_css_default.detailTabs,
							role: "tablist",
							"aria-label": "Event details",
							children: selectedTabs.map((tab) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								id: `trajectory-detail-${tab.id}`,
								type: "button",
								role: "tab",
								"aria-controls": "trajectory-detail-panel",
								"aria-selected": activeTab === tab.id,
								className: activeTab === tab.id ? `${TrajectoryTable_module_css_default.detailTab} ${TrajectoryTable_module_css_default.detailTabActive}` : TrajectoryTable_module_css_default.detailTab,
								onClick: () => {
									activateTab(tab.id);
								},
								children: tab.label
							}, tab.id))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: "trajectory-detail-panel",
							className: activeTab === "overview" ? `${TrajectoryTable_module_css_default.detailBody} ${TrajectoryTable_module_css_default.detailBodySummary}` : TrajectoryTable_module_css_default.detailBody,
							role: "tabpanel",
							"aria-labelledby": `trajectory-detail-${activeTab}`,
							children: [
								selectedRequest !== null && selectedRequestState !== void 0 && activeTab === "overview" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
									className: `${TrajectoryTable_module_css_default.overview} ${TrajectoryTable_module_css_default.summaryScrollRegion}`,
									"data-summary-scroll-region": "",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Status" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: selectedRequestState === "error" ? TrajectoryTable_module_css_default.error : void 0,
											children: statusLabel(selectedRequestState)
										})] }),
										selectedRequestInfo?.purpose === "compaction" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Purpose" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: "Compaction" })] }),
										(selectedRequestInfo?.provider ?? selectedRequestInfo?.requestConfig?.provider) !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Provider" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: selectedRequestInfo?.provider ?? selectedRequestInfo?.requestConfig?.provider })] }),
										(selectedRequestInfo?.model ?? selectedRequestInfo?.requestConfig?.model) !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Model" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: selectedRequestInfo?.model ?? selectedRequestInfo?.requestConfig?.model })] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Tool calls" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: selectedRequestToolCalls })] }),
										selectedRequestSubtoolCalls > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Subtool calls" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: selectedRequestSubtoolCalls })] }),
										selectedRequestInfo?.error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Error" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: TrajectoryTable_module_css_default.error,
											children: selectedRequestInfo.error
										})] }),
										selectedRequestInfo?.retry !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Retry" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [
											"Scheduled ",
											selectedRequestInfo.retry,
											selectedRequestInfo.maxRetries === void 0 ? "" : ` of ${selectedRequestInfo.maxRetries}`
										] })] }),
										selectedRequestInfo?.retryDelayMs !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Retry delay" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatDurationMs(selectedRequestInfo.retryDelayMs) })] }),
										selectedRequestResult !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Result" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: TrajectoryTable_module_css_default.overviewParentLinks,
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: TrajectoryTable_module_css_default.overviewHierarchyNavLink,
												onClick: () => {
													openRecordSummary(selectedRequestResult);
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selectedRequestInfo?.purpose === "compaction" ? "Compacted" : "Assistant Message" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
													className: TrajectoryTable_module_css_default.overviewHierarchyJumpIconTight,
													size: 11
												})]
											})
										})] })
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TrajectoryTable_module_css_default.overviewSections,
									children: [
										selectedRequestOptions !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Options",
											onOpen: () => {
												activateTab("options");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequestOptions, {
												options: selectedRequestOptions,
												preview: true
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Usage",
											onOpen: () => {
												activateTab("usage");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageRows, { usage: selectedRequestUsage })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Timing",
											onOpen: () => {
												activateTab("timing");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequestTiming, {
												assistant: selectedRequestAssistant,
												anchor: selectedRequestAnchor,
												request: selectedRequestInfo
											})
										})
									]
								})] }),
								selectedRequest !== null && activeTab === "options" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequestOptions, { options: selectedRequestOptions }),
								selectedRequest !== null && activeTab === "usage" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequestUsagePanel, {
									usage: selectedRequestUsage,
									cumulative: selectedRequestCumulativeUsage
								}),
								selectedRequest !== null && activeTab === "timing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RequestTiming, {
									assistant: selectedRequestAssistant,
									anchor: selectedRequestAnchor,
									request: selectedRequestInfo
								}),
								promptSelected && selectedPreviousPrompt !== void 0 && activeTab === "diff" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SystemPromptDiff, {
									before: selectedPreviousPrompt,
									after: selectedPrompt
								}),
								promptSelected && activeTab === "system-prompt" && (selectedPrompt.system === "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: TrajectoryTable_module_css_default.noPayload,
									children: "No system prompt in this request"
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: `${TrajectoryTable_module_css_default.markdownPayload} ${TrajectoryTable_module_css_default.systemPrompt}`,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.MarkdownText, { text: selectedPrompt.system })
								})),
								promptSelected && activeTab === "tools" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolCatalog, { tools: selectedPrompt.tools }),
								!promptSelected && selected?.cell.kind === "compacted" && selectedState !== void 0 && activeTab === "overview" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
									className: `${TrajectoryTable_module_css_default.overview} ${TrajectoryTable_module_css_default.summaryScrollRegion}`,
									"data-summary-scroll-region": "",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Status" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: selectedState === "error" ? TrajectoryTable_module_css_default.error : void 0,
											children: statusLabel(selectedState)
										})] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatElapsedSeconds(selected.cell.timeSeconds) })] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Tokens" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: "—" })] })
									]
								}), selected.cell.outputDetail !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: `${TrajectoryTable_module_css_default.compactedSummary} ${TrajectoryTable_module_css_default.summaryScrollRegion}`,
									"data-summary-scroll-region": "",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownRecordContent, {
										record: selected,
										rendered: true,
										thinkingExpanded,
										onThinkingExpandedChange: setThinkingExpanded,
										onOpenCall: openCallSummary
									})
								})] }),
								!promptSelected && selected !== void 0 && selected.cell.kind !== "compacted" && selectedState !== void 0 && activeTab === "overview" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
									className: `${TrajectoryTable_module_css_default.overview} ${TrajectoryTable_module_css_default.summaryScrollRegion}`,
									"data-summary-scroll-region": "",
									children: [
										selected.cell.messageSource !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Source" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: TrajectoryTable_module_css_default.overviewParentLinks,
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: TrajectoryTable_module_css_default.overviewHierarchyNavLink,
												onClick: () => {
													activateTab("source");
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: messageSourceLabel(selected.cell.messageSource) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
													className: TrajectoryTable_module_css_default.overviewHierarchyJumpIconTight,
													size: 11
												})]
											})
										})] }),
										hasSelectedHierarchy && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: selectedAssistantRequestTarget !== void 0 ? "Source" : "Hierarchy" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
											className: TrajectoryTable_module_css_default.overviewParentLinks,
											children: [
												selectedAssistantRequestTarget !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													className: TrajectoryTable_module_css_default.overviewHierarchyNavLink,
													onClick: () => {
														selectRequest(selectedAssistantRequestTarget);
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["Request #", selectedAssistantRequest ?? "—"] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
														className: TrajectoryTable_module_css_default.overviewHierarchyJumpIconTight,
														size: 11
													})]
												}),
												selectedParentMessage !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													className: TrajectoryTable_module_css_default.overviewHierarchyNavLink,
													onClick: () => {
														openRecordSummary(selectedParentMessage);
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Assistant Message" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
														className: TrajectoryTable_module_css_default.overviewHierarchyJumpIconTight,
														size: 11
													})]
												}),
												selectedParentTool !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													className: TrajectoryTable_module_css_default.overviewHierarchyNavLink,
													onClick: () => {
														openRecordSummary(selectedParentTool);
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Tool Call" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, {
														className: TrajectoryTable_module_css_default.overviewHierarchyJumpIconTight,
														size: 11
													})]
												})
											]
										})] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Status" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
											className: selectedState === "error" ? TrajectoryTable_module_css_default.error : void 0,
											children: statusLabel(selectedState)
										})] }),
										selected.cell.kind === "message" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenRows, { cell: selected.cell }),
										(selected.cell.kind === "user" || selected.cell.kind === "context") && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "Duration" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatElapsedSeconds(selected.cell.timeSeconds) })] })
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TrajectoryTable_module_css_default.overviewSections,
									children: [
										isMarkdownRecord(selected) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Preview",
											onOpen: () => {
												activateTab("rendered");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownRecordContent, {
												record: selected,
												rendered: true,
												preview: true,
												thinkingExpanded,
												onThinkingExpandedChange: setThinkingExpanded,
												onOpenCall: openCallSummary
											})
										}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
											selected.cell.inputDetail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
												label: "Payload",
												onOpen: () => {
													activateTab("input");
												},
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordPayload, {
													record: selected,
													direction: "input",
													preview: true
												})
											}),
											selected.cell.outputDetail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
												label: "Result",
												onOpen: () => {
													activateTab("output");
												},
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordPayload, {
													record: selected,
													direction: "output",
													preview: true
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
												label: "Schema",
												onOpen: () => {
													activateTab("schema");
												},
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordSchema, {
													record: selected,
													preview: true
												})
											})
										] }),
										selectedAssistantRequestTarget !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Request Timing",
											onOpen: () => {
												selectRequest(selectedAssistantRequestTarget, "timing");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordTiming, { record: selected })
										}),
										(selected.cell.kind === "tool" || selected.cell.kind === "subtool") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewSection, {
											label: "Timing",
											onOpen: () => {
												activateTab("timing");
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordTiming, { record: selected })
										})
									]
								})] }),
								!promptSelected && selected !== void 0 && activeTab === "rendered" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownRecordContent, {
									record: selected,
									rendered: true,
									thinkingExpanded,
									onThinkingExpandedChange: setThinkingExpanded,
									onOpenCall: openCallSummary
								}),
								!promptSelected && selected !== void 0 && activeTab === "raw" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarkdownRecordContent, {
									record: selected,
									rendered: false,
									thinkingExpanded,
									onThinkingExpandedChange: setThinkingExpanded,
									onOpenCall: openCallSummary
								}),
								!promptSelected && selected !== void 0 && activeTab === "source" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MessageSource, { record: selected }),
								!promptSelected && selected !== void 0 && activeTab === "input" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordPayload, {
									record: selected,
									direction: "input"
								}),
								!promptSelected && selected !== void 0 && activeTab === "output" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordPayload, {
									record: selected,
									direction: "output"
								}),
								!promptSelected && selected !== void 0 && activeTab === "schema" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordSchema, { record: selected }),
								!promptSelected && selected !== void 0 && activeTab === "timing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordTiming, { record: selected })
							]
						})
					]
				})]
			});
		}
		//#endregion
		//#region \0dsh-css:E:\FXS\APP\DSH\packages\client\ui-trajectory\src\client\TrajectoryToolbar.module.css.mjs
		const css$2 = ".AbiqbW_root{z-index:4;box-sizing:border-box;width:100%;height:var(--dsh-trajectory-toolbar-height);border-bottom:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);position:sticky;top:0}.AbiqbW_inner{box-sizing:border-box;align-items:center;gap:8px;width:100%;height:100%;padding:0 6px;display:flex}.AbiqbW_actions{flex:none;align-items:center;gap:2px;display:flex}.AbiqbW_toggle{height:20px;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:var(--dsw-font-xxs-12);background:0 0;border:0;border-radius:3px;flex:none;align-items:center;gap:4px;padding:0 7px;display:inline-flex}.AbiqbW_toggle:hover,.AbiqbW_toggle[aria-pressed=true]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.AbiqbW_toggle:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:1px}.AbiqbW_toggleIcon{stroke:currentColor;stroke-width:1.25px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:12px;height:12px}.AbiqbW_control{box-sizing:border-box;width:88px;height:20px;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:var(--dsw-font-xxs-12);background:0 0;border:0;border-radius:0;flex:none;justify-content:center;align-items:center;gap:4px;padding:0 5px;display:inline-flex}.AbiqbW_control[hidden]{display:none}.AbiqbW_control:hover:not(:disabled),.AbiqbW_control[aria-checked=true],.AbiqbW_control[aria-pressed=true]{color:var(--dsw-alias-label-primary)}.AbiqbW_control:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:1px}.AbiqbW_control:disabled{color:var(--dsw-alias-label-dimmed);cursor:not-allowed}.AbiqbW_controlTrack{background:var(--dsw-alias-border-l2);width:20px;height:10px;transition:background-color .12s var(--ds-ease-in-out);border-radius:5px;flex:none;display:inline-block;position:relative}.AbiqbW_controlThumb{background:var(--dsw-alias-bg-layer-1);width:6px;height:6px;transition:transform .12s var(--ds-ease-in-out);border-radius:50%;position:absolute;top:2px;left:2px}.AbiqbW_controlTrack[data-on=true]{background:var(--dsw-alias-state-business-primary)}.AbiqbW_controlTrack[data-on=true] .AbiqbW_controlThumb{transform:translate(10px)}.AbiqbW_action{height:20px;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:var(--dsw-font-xxs-12);background:0 0;border:0;border-radius:3px;flex:none;align-items:center;gap:4px;padding:0 5px;display:inline-flex}.AbiqbW_action:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.AbiqbW_action:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:1px}.AbiqbW_actionIcon{color:var(--dsw-alias-label-tertiary);font:14px/14px var(--ds-font-family-code)}.AbiqbW_search{border:1px solid var(--dsw-alias-border-l2);min-width:84px;height:22px;color:var(--dsw-alias-label-caption);background:var(--dsw-alias-bg-layer-2);border-radius:4px;flex:0 164px;align-items:center;gap:4px;margin-left:auto;padding:0 6px;display:flex}.AbiqbW_search:hover{border-color:var(--dsw-alias-label-caption)}.AbiqbW_search:focus-within{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-bg-layer-1)}.AbiqbW_searchIcon{flex:none}.AbiqbW_searchInput{width:100%;min-width:0;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xxs-12);background:0 0;border:0;outline:0;padding:0}.AbiqbW_searchInput::placeholder{color:var(--dsw-alias-label-caption)}.AbiqbW_searchInput::-webkit-search-cancel-button{cursor:pointer;width:12px;height:12px}";
		const tagId$2 = "@deepseek-ai/dsh-client-ui-trajectory/TrajectoryToolbar.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-trajectory";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var TrajectoryToolbar_module_css_default = {
			"actions": "AbiqbW_actions",
			"action": "AbiqbW_action",
			"root": "AbiqbW_root",
			"inner": "AbiqbW_inner",
			"controlTrack": "AbiqbW_controlTrack",
			"toggle": "AbiqbW_toggle",
			"search": "AbiqbW_search",
			"searchIcon": "AbiqbW_searchIcon",
			"actionIcon": "AbiqbW_actionIcon",
			"control": "AbiqbW_control",
			"searchInput": "AbiqbW_searchInput",
			"controlThumb": "AbiqbW_controlThumb",
			"toggleIcon": "AbiqbW_toggleIcon"
		};
		//#endregion
		//#region src/client/TrajectoryToolbar.tsx
		/**
		* Render the sticky trajectory toolbar.
		* @param props - rendered counts and whole-list fold state.
		* @returns the toolbar element.
		*/
		function TrajectoryToolbar({ actualDuration, onActualDurationChange, actualTime, onActualTimeChange, allTurnsCollapsed, onToggleAllTurns, allAssistantsCollapsed, onToggleAllAssistants, searchQuery, onSearchQueryChange, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TrajectoryToolbar_module_css_default.root,
				role: "toolbar",
				"aria-label": t("toolbar.aria"),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TrajectoryToolbar_module_css_default.inner,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryToolbar_module_css_default.actions,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: TrajectoryToolbar_module_css_default.toggle,
								"aria-label": t("toolbar.useActualDuration"),
								"aria-pressed": actualDuration,
								title: actualDuration ? t("toolbar.useEqualWidth") : t("toolbar.useActualDuration"),
								onClick: () => {
									onActualDurationChange(!actualDuration);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
									className: TrajectoryToolbar_module_css_default.toggleIcon,
									viewBox: "0 0 16 16",
									fill: "none",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
										cx: "8",
										cy: "8",
										r: "5.25"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 4.75V8l2.25 1.5" })]
								}), t("toolbar.duration")]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: TrajectoryToolbar_module_css_default.control,
								role: "switch",
								"aria-checked": actualTime,
								hidden: true,
								onClick: () => {
									onActualTimeChange(!actualTime);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("toolbar.actualTime") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryToolbar_module_css_default.controlTrack,
									"data-on": actualTime || void 0,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: TrajectoryToolbar_module_css_default.controlThumb })
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: TrajectoryToolbar_module_css_default.action,
								"aria-label": allTurnsCollapsed ? t("toolbar.expandTurns") : t("toolbar.collapseTurns"),
								"aria-pressed": allTurnsCollapsed,
								title: allTurnsCollapsed ? t("toolbar.expandTurns") : t("toolbar.collapseTurns"),
								onClick: onToggleAllTurns,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryToolbar_module_css_default.actionIcon,
									"aria-hidden": "true",
									children: allTurnsCollapsed ? "⊞" : "⊟"
								}), t("toolbar.turns")]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: TrajectoryToolbar_module_css_default.action,
								"aria-label": allAssistantsCollapsed ? t("toolbar.expandCalls") : t("toolbar.collapseCalls"),
								"aria-pressed": allAssistantsCollapsed,
								title: allAssistantsCollapsed ? t("toolbar.expandCalls") : t("toolbar.collapseCalls"),
								onClick: onToggleAllAssistants,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryToolbar_module_css_default.actionIcon,
									"aria-hidden": "true",
									children: allAssistantsCollapsed ? "⊞" : "⊟"
								}), t("toolbar.calls")]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryToolbar_module_css_default.search,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSearchOutline16, {
							size: 11,
							className: TrajectoryToolbar_module_css_default.searchIcon
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "search",
							className: TrajectoryToolbar_module_css_default.searchInput,
							"aria-label": t("toolbar.search"),
							placeholder: t("toolbar.searchPlaceholder"),
							value: searchQuery,
							onChange: (event) => {
								onSearchQueryChange(event.currentTarget.value);
							}
						})]
					})]
				})
			});
		}
		//#endregion
		//#region src/client/timeline.ts
		/**
		* Format a timeline duration as an integer-millisecond label.
		* @param milliseconds - Non-negative duration in milliseconds.
		* @returns Millisecond label with thousands separators.
		*/
		function formatTimelineOffset(milliseconds) {
			return formatDurationMillis(milliseconds);
		}
		function laneFor(kind) {
			if (kind === "tool" || kind === "subtool") return 2;
			if (kind === "message" || kind === "compacted") return 1;
			return 0;
		}
		function finite(value) {
			return value !== null && value !== void 0 && Number.isFinite(value);
		}
		function cellRange(cell) {
			if (!finite(cell.startedAt)) return null;
			const durationMs = finite(cell.timeSeconds) ? Math.max(0, cell.timeSeconds * 1e3) : 0;
			return {
				start: cell.startedAt,
				end: cell.startedAt + durationMs
			};
		}
		/**
		* Project every visible record into a stable three-lane timeline.
		* @param turns - Unfiltered trajectory layout.
		* @param mode - Independent equal/recorded duration and compressed/complete time projection.
		* @returns Timeline model, or `null` when no record is visible.
		*/
		function deriveTrajectoryTimeline(turns, mode = "sequence") {
			if (mode !== "sequence") return deriveTimedTimeline(turns, mode === "duration" || mode === "actual", mode === "duration");
			const spans = [];
			const turnBoundaries = [];
			for (const turn of turns) {
				const cells = turn.groups.flatMap((group) => group.cells.filter((cell) => cell.requestOnly !== true));
				if (cells.length === 0) continue;
				if (turn.turn !== null) turnBoundaries.push({
					turn: turn.turn,
					time: spans.length
				});
				spans.push(...cells.map((cell, offset) => ({
					start: spans.length + offset,
					end: spans.length + offset + 1,
					index: cell.index,
					isError: cell.isError === true,
					kind: cell.kind,
					label: cell.text,
					lane: laneFor(cell.kind)
				})));
			}
			if (spans.length === 0) return null;
			return {
				start: 0,
				end: spans.length,
				spans,
				turnBoundaries
			};
		}
		function deriveTimedTimeline(turns, actualDuration, compressIdle) {
			const timedTurns = turns.flatMap((turn) => {
				const rawSpans = turn.groups.flatMap((group) => group.cells.flatMap((cell) => {
					if (cell.requestOnly === true) return [];
					const range = cellRange(cell);
					return range === null ? [] : [{
						...range,
						index: cell.index,
						isError: cell.isError === true,
						kind: cell.kind,
						label: cell.text,
						lane: laneFor(cell.kind)
					}];
				}));
				return rawSpans.length === 0 ? [] : [{
					turn: turn.turn,
					rawSpans
				}];
			});
			const rawSpans = timedTurns.flatMap((turn) => turn.rawSpans);
			if (rawSpans.length === 0) return null;
			const removedIdleBySpan = /* @__PURE__ */ new Map();
			let removedIdle = 0;
			let coveredUntil = null;
			for (const span of [...rawSpans].sort((left, right) => left.start - right.start || left.end - right.end)) {
				if (compressIdle && coveredUntil !== null && span.start > coveredUntil) removedIdle += span.start - coveredUntil;
				removedIdleBySpan.set(span, removedIdle);
				coveredUntil = coveredUntil === null ? span.end : Math.max(coveredUntil, span.end);
			}
			const spans = [];
			const turnBoundaries = [];
			for (const turn of timedTurns) {
				const projected = turn.rawSpans.map((span) => {
					const offset = removedIdleBySpan.get(span) ?? 0;
					return {
						...span,
						start: span.start - offset,
						end: (actualDuration ? span.end : span.start) - offset
					};
				});
				spans.push(...projected);
				if (turn.turn !== null) turnBoundaries.push({
					turn: turn.turn,
					time: Math.min(...projected.map((span) => span.start))
				});
			}
			return {
				start: Math.min(...spans.map((span) => span.start)),
				end: Math.max(...spans.map((span) => span.end)),
				spans,
				turnBoundaries
			};
		}
		/**
		* Identify records active at any point inside an inclusive selected interval.
		* @param turns - Unfiltered trajectory layout.
		* @param range - Selected interval in the active projection.
		* @param mode - Independent equal/recorded duration and compressed/complete time projection.
		* @returns Record indexes inside the focus interval.
		*/
		function trajectoryTimelineFocusIndexes(turns, range, mode = "sequence") {
			const model = deriveTrajectoryTimeline(turns, mode);
			return new Set(model?.spans.filter((span) => span.start <= range.end && span.end >= range.start).map((span) => span.index));
		}
		//#endregion
		//#region \0dsh-css:E:\FXS\APP\DSH\packages\client\ui-trajectory\src\client\TrajectoryTimeline.module.css.mjs
		const css$1 = ".DVEpYW_root{z-index:1;isolation:isolate;border-bottom:1px solid var(--dsw-alias-border-l2);user-select:none;flex:none;position:relative}.DVEpYW_root [role=tooltip]{font:var(--dsw-font-xxxs-11)}.DVEpYW_plot{background:var(--dsw-alias-bg-layer-2);grid-template-columns:44px minmax(0,1fr);height:50px;display:grid;overflow:hidden}.DVEpYW_labels{border-right:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-caption);font:var(--dsw-font-xs-13);font-size:10px;line-height:1;position:relative}.DVEpYW_labels span{text-align:right;justify-content:flex-end;align-items:center;height:8px;display:flex;position:absolute;right:3px}.DVEpYW_labels span:first-child{top:7px}.DVEpYW_labels span:nth-child(2){top:21px}.DVEpYW_labels span:nth-child(3){top:35px}.DVEpYW_track{cursor:crosshair;touch-action:none;position:relative;overflow:hidden}.DVEpYW_track[data-panning=true]{cursor:grabbing}.DVEpYW_earlierHistory{z-index:5;appearance:none;box-sizing:border-box;background:linear-gradient(to right, var(--dsw-alias-bg-layer-2) 0, var(--dsw-alias-bg-layer-2) 38%, transparent 100%);width:28px;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-13);opacity:.72;cursor:pointer;border:0;outline:none;justify-content:flex-start;align-items:center;padding-left:3px;line-height:1;display:flex;position:absolute;top:0;bottom:0;left:0}.DVEpYW_earlierHistory:hover{opacity:1}.DVEpYW_earlierHistory[aria-disabled=true]{cursor:default}.DVEpYW_earlierHistory:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2)}.DVEpYW_empty{color:var(--dsw-alias-label-caption);font:var(--dsw-font-xs-13);position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.DVEpYW_track:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:-1px}.DVEpYW_lanes{z-index:2;top:7px;bottom:7px;left:var(--trajectory-domain-left);width:var(--trajectory-domain-width);position:absolute}.DVEpYW_turnBoundaries{z-index:3;top:0;bottom:0;left:var(--trajectory-domain-left);width:var(--trajectory-domain-width);pointer-events:none;position:absolute}@media (prefers-reduced-motion:no-preference){.DVEpYW_lanes[data-animate-viewport=true],.DVEpYW_turnBoundaries[data-animate-viewport=true]{transition:left .18s ease-out}}.DVEpYW_turnBoundary{top:0;bottom:0;left:var(--trajectory-turn-left);background:var(--dsw-alias-border-l2);width:1px;position:absolute}.DVEpYW_span{top:calc(var(--trajectory-span-lane) * 14px);left:calc(var(--trajectory-span-left) + var(--trajectory-span-gap));width:max(2px, calc(var(--trajectory-span-width) - var(--trajectory-span-gap) - var(--trajectory-span-gap)));background:var(--dsw-alias-label-secondary);opacity:.78;border-radius:1px;min-width:2px;height:8px;position:absolute}.DVEpYW_span[data-timeline-span=user]{background:var(--dsw-alias-state-business-primary)}.DVEpYW_span[data-timeline-span=context]{background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 68%, var(--dsw-alias-label-secondary))}.DVEpYW_span[data-timeline-span=message]{--trajectory-assistant-decoding-color:color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color) 60%, var(--dsw-alias-state-error-secondary));--trajectory-assistant-ttft-color:color-mix(in srgb, var(--trajectory-assistant-decoding-color) 54%, var(--dsw-alias-bg-layer-2));background:var(--trajectory-assistant-decoding-color);opacity:1}.DVEpYW_span[data-timeline-span=message][data-assistant-timing=true]{background:linear-gradient(to right, var(--trajectory-assistant-ttft-color) 0, var(--trajectory-assistant-ttft-color) var(--trajectory-assistant-ttft), var(--trajectory-assistant-decoding-color) var(--trajectory-assistant-ttft), var(--trajectory-assistant-decoding-color) 100%)}.DVEpYW_span[data-timeline-span=tool],.DVEpYW_span[data-timeline-span=subtool]{background:var(--dsw-alias-state-warn-label);opacity:1}.DVEpYW_span[data-error=true]{background:var(--dsw-alias-state-error-primary)}.DVEpYW_span[data-equal-duration=true]{width:8px;min-width:8px}.DVEpYW_span[data-selected=false]{opacity:.2}.DVEpYW_span[data-hovered=true]:not([data-current=true]){z-index:1;opacity:1;box-shadow:0 0 0 1px var(--dsw-alias-bg-layer-2), 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 80%, transparent)}.DVEpYW_span[data-current=true]{z-index:1;opacity:1;box-shadow:0 0 0 1px var(--dsw-alias-bg-layer-2), 0 0 0 2px var(--dsw-alias-state-business-primary)}.DVEpYW_span[data-search-match=false]{opacity:.14}.DVEpYW_selection{z-index:1;top:0;bottom:0;left:var(--trajectory-selection-left);width:var(--trajectory-selection-width);background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);min-width:1px;box-shadow:-100vw 0 0 100vw color-mix(in srgb, var(--dsw-alias-bg-layer-1) 58%, transparent), 100vw 0 0 100vw color-mix(in srgb, var(--dsw-alias-bg-layer-1) 58%, transparent);pointer-events:none;position:absolute}.DVEpYW_selectionEdges{z-index:4;top:0;bottom:0;left:var(--trajectory-selection-left);width:var(--trajectory-selection-width);pointer-events:none;min-width:1px;position:absolute}.DVEpYW_hoverLine{z-index:4;top:0;bottom:0;left:clamp(0px, calc(var(--trajectory-hover-left) - 1px), calc(100% - 2px));background:var(--dsw-alias-state-business-primary);pointer-events:none;width:2px;position:absolute}.DVEpYW_selectionEdges:before,.DVEpYW_selectionEdges:after{background:var(--dsw-alias-state-business-primary);content:\"\";width:3px;position:absolute;top:0;bottom:0}.DVEpYW_selectionEdges:before{left:0}.DVEpYW_selectionEdges:after{right:0}.DVEpYW_selectionEdges[data-dragging=true]:before,.DVEpYW_selectionEdges[data-dragging=true]:after{width:2px}.DVEpYW_selection[data-dragging=true]{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 18%, transparent)}";
		const tagId$1 = "@deepseek-ai/dsh-client-ui-trajectory/TrajectoryTimeline.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-trajectory";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var TrajectoryTimeline_module_css_default = {
			"turnBoundary": "DVEpYW_turnBoundary",
			"plot": "DVEpYW_plot",
			"turnBoundaries": "DVEpYW_turnBoundaries",
			"hoverLine": "DVEpYW_hoverLine",
			"root": "DVEpYW_root",
			"labels": "DVEpYW_labels",
			"empty": "DVEpYW_empty",
			"lanes": "DVEpYW_lanes",
			"earlierHistory": "DVEpYW_earlierHistory",
			"span": "DVEpYW_span",
			"selection": "DVEpYW_selection",
			"selectionEdges": "DVEpYW_selectionEdges",
			"track": "DVEpYW_track"
		};
		//#endregion
		//#region src/client/TrajectoryTimeline.tsx
		/** Chrome-Network-style overview timeline for focusing the trajectory ledger. */
		const MINIMUM_DRAG_PX = 3;
		const MINIMUM_ZOOM_OPERATIONS = 4;
		const EDGE_PAN_ZONE_FRACTION = .08;
		const EDGE_PAN_STEP_FRACTION = .025;
		const MAXIMUM_EDGE_PAN_PX = 32;
		const TIMELINE_TOOLTIP_DELAY_MS = 500;
		function assistantTimingDetail(metrics) {
			const start = metrics?.stepStartTime;
			const first = metrics?.firstTokenTime;
			const completed = metrics?.completedTime;
			if (metrics?.timingRecorded !== true || typeof start !== "number" || typeof first !== "number" || typeof completed !== "number" || !Number.isFinite(start) || !Number.isFinite(first) || !Number.isFinite(completed) || first < start || completed < first) return {};
			return {
				ttftMs: first - start,
				decodingMs: completed - first
			};
		}
		function timelineRecordDetail(cell) {
			const durationMs = cell.timeSeconds === null || !Number.isFinite(cell.timeSeconds) ? void 0 : Math.max(0, cell.timeSeconds * 1e3);
			const startedAt = cell.startedAt === null || !Number.isFinite(cell.startedAt) ? void 0 : cell.startedAt;
			return {
				...durationMs === void 0 ? {} : { durationMs },
				...startedAt === void 0 ? {} : { startedAt },
				...assistantTimingDetail(cell.assistantMetrics)
			};
		}
		function timelineKindLabel(kind) {
			switch (kind) {
				case "system": return "SYSTEM";
				case "user": return "USER";
				case "context": return "CONTEXT";
				case "compacted": return "COMPACTED";
				case "message": return "ASSISTANT";
				case "tool": return "TOOL";
				case "subtool": return "SUBTOOL";
			}
		}
		function formatRecordedTime(timestamp) {
			return new Date(timestamp).toLocaleTimeString(void 0, {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				fractionalSecondDigits: 3
			});
		}
		function timelineTooltipLabel(kind, detail) {
			const heading = timelineKindLabel(kind);
			if (detail === void 0) return heading;
			const duration = detail.durationMs === void 0 ? null : `Total ${formatTimelineOffset(detail.durationMs)}`;
			return [
				heading,
				detail.startedAt === void 0 ? null : detail.durationMs === void 0 ? `Started ${formatRecordedTime(detail.startedAt)}` : `${formatRecordedTime(detail.startedAt)} → ${formatRecordedTime(detail.startedAt + detail.durationMs)}`,
				[duration, detail.ttftMs === void 0 || detail.decodingMs === void 0 ? null : `TTFT ${formatTimelineOffset(detail.ttftMs)} · Decoding ${formatTimelineOffset(detail.decodingMs)}`].filter((value) => value !== null).join(" · ")
			].filter((value) => value !== null && value !== "").join("\n");
		}
		function orderedRange(left, right) {
			return left <= right ? {
				start: left,
				end: right
			} : {
				start: right,
				end: left
			};
		}
		function clampFraction(value) {
			return Math.min(1, Math.max(0, value));
		}
		function centeredRange(center, width, minimum, maximum) {
			const clampedWidth = Math.min(maximum - minimum, Math.max(0, width));
			const start = Math.min(Math.max(center - clampedWidth / 2, minimum), maximum - clampedWidth);
			return {
				start,
				end: start + clampedWidth
			};
		}
		function rangeFraction(range, start, duration, minimum, maximum) {
			const bounded = orderedRange(Math.min(maximum, Math.max(minimum, range.start)), Math.min(maximum, Math.max(minimum, range.end)));
			return {
				start: (bounded.start - start) / duration,
				end: (bounded.end - start) / duration
			};
		}
		function LaneLabels() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TrajectoryTimeline_module_css_default.labels,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Input" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Model" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Tools" })
				]
			});
		}
		function EarlierHistoryBoundary({ loading, onHover, onLoad }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
				label: loading ? "Loading earlier history…" : "Click to load earlier history",
				side: "right",
				delayMs: TIMELINE_TOOLTIP_DELAY_MS,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: TrajectoryTimeline_module_css_default.earlierHistory,
					"data-earlier-history": true,
					"data-loading": loading || void 0,
					"aria-label": loading ? "Loading earlier history" : "Load earlier history",
					"aria-disabled": loading || onLoad === void 0,
					onClick: onLoad,
					onPointerEnter: (event) => {
						event.stopPropagation();
						onHover();
					},
					onPointerMove: (event) => {
						event.stopPropagation();
					},
					onPointerDown: (event) => {
						event.stopPropagation();
					},
					children: "…"
				})
			});
		}
		/** Overview renderer with drag ranges, click-sized focus, and Escape reset. */
		const TrajectoryTimeline = (0, react.memo)(function TrajectoryTimeline({ turns, mode, range, hasEarlierRecords = false, onLoadEarlier, selectedIndex = null, searchMatchIndexes = null, onRangeChange, onRecordSelect, onRecordFocus }) {
			const model = (0, react.useMemo)(() => deriveTrajectoryTimeline(turns, mode), [mode, turns]);
			const detailByIndex = (0, react.useMemo)(() => new Map(turns.flatMap((turn) => turn.groups.flatMap((group) => group.cells.map((cell) => [cell.index, timelineRecordDetail(cell)])))), [turns]);
			const dragRef = (0, react.useRef)(null);
			const panRef = (0, react.useRef)(null);
			const rootRef = (0, react.useRef)(null);
			const trackRef = (0, react.useRef)(null);
			const [draft, setDraft] = (0, react.useState)(null);
			const [hover, setHover] = (0, react.useState)(null);
			const [loadingEarlier, setLoadingEarlier] = (0, react.useState)(false);
			const [panning, setPanning] = (0, react.useState)(false);
			const [viewport, setViewport] = (0, react.useState)(null);
			const [animateViewport, setAnimateViewport] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (model !== null && range !== null && (range.end < model.start || range.start > model.end)) onRangeChange(null);
			}, [
				model,
				onRangeChange,
				range
			]);
			(0, react.useEffect)(() => {
				if (model === null) return;
				setAnimateViewport(false);
				setViewport((current) => current !== null && (current.end < model.start || current.start > model.end) ? null : current);
			}, [model]);
			(0, react.useEffect)(() => {
				if (model === null || selectedIndex === null) return;
				const selectedSpan = model.spans.find((span) => span.index === selectedIndex);
				if (selectedSpan === void 0) return;
				setAnimateViewport(true);
				setViewport((current) => {
					if (current === null) return current;
					if (selectedSpan.end > current.start && selectedSpan.start < current.end) return current;
					const duration = Math.max(1, current.end - current.start);
					const desiredStart = selectedSpan.end <= current.start ? selectedSpan.start : selectedSpan.end - duration;
					const nextStart = Math.min(Math.max(desiredStart, model.start), Math.max(model.start, model.end - duration));
					if (nextStart === current.start) return current;
					return {
						start: nextStart,
						end: nextStart + duration
					};
				});
			}, [model, selectedIndex]);
			const fullDuration = Math.max(1, (model?.end ?? 0) - (model?.start ?? 0));
			const viewportDuration = Math.min(fullDuration, Math.max(1, (viewport?.end ?? 0) - (viewport?.start ?? 0)));
			const viewportStart = model === null || viewport === null ? model?.start ?? 0 : Math.min(Math.max(viewport.start, model.start), model.end - viewportDuration);
			const domainDuration = viewport === null ? fullDuration : viewportDuration;
			const domainStart = viewport === null ? model?.start ?? 0 : viewportStart;
			const showsEarlierBoundary = hasEarlierRecords && model !== null && domainStart === model.start;
			const loadEarlier = onLoadEarlier === void 0 || loadingEarlier ? void 0 : () => {
				setLoadingEarlier(true);
				onLoadEarlier().finally(() => {
					setLoadingEarlier(false);
				});
			};
			const projectedDomainStyle = model === null ? void 0 : {
				"--trajectory-domain-left": `${-(domainStart - model.start) / domainDuration * 100}%`,
				"--trajectory-domain-width": `${fullDuration / domainDuration * 100}%`
			};
			const committed = model === null || range === null ? null : rangeFraction(range, domainStart, domainDuration, model.start, model.end);
			const visibleRange = (model === null || draft === null ? null : rangeFraction(draft, domainStart, domainDuration, model.start, model.end)) ?? committed;
			const activeRange = draft ?? range;
			(0, react.useEffect)(() => {
				const root = rootRef.current;
				if (root === null) return;
				const onWheel = (event) => {
					event.preventDefault();
					const track = trackRef.current;
					if (track === null || model === null) return;
					setAnimateViewport(false);
					const rect = track.getBoundingClientRect();
					const anchorFraction = clampFraction((event.clientX - rect.left) / Math.max(1, rect.width));
					const nextDuration = Math.min(fullDuration, Math.max(Math.min(mode === "sequence" ? MINIMUM_ZOOM_OPERATIONS : 20, fullDuration), domainDuration * Math.exp(event.deltaY * .0015)));
					if (nextDuration >= fullDuration * .999) {
						setViewport(null);
						return;
					}
					const anchorTime = domainStart + anchorFraction * domainDuration;
					const nextStart = Math.min(Math.max(anchorTime - anchorFraction * nextDuration, model.start), model.end - nextDuration);
					setViewport({
						start: nextStart,
						end: nextStart + nextDuration
					});
				};
				root.addEventListener("wheel", onWheel, { passive: false });
				return () => {
					root.removeEventListener("wheel", onWheel);
				};
			}, [
				domainDuration,
				domainStart,
				fullDuration,
				mode,
				model
			]);
			if (model === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				ref: rootRef,
				className: TrajectoryTimeline_module_css_default.root,
				"aria-label": "Trajectory timeline",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TrajectoryTimeline_module_css_default.plot,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LaneLabels, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TrajectoryTimeline_module_css_default.track,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TrajectoryTimeline_module_css_default.empty,
							children: "No timing data"
						}), hasEarlierRecords && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EarlierHistoryBoundary, {
							loading: loadingEarlier,
							onHover: () => {
								setHover(null);
							},
							onLoad: loadEarlier
						})]
					})]
				})
			});
			const minimumSelectionDuration = Math.min(domainDuration, fullDuration / model.spans.length);
			const fractionAt = (event) => {
				const rect = event.currentTarget.getBoundingClientRect();
				return clampFraction((event.clientX - rect.left) / Math.max(1, rect.width));
			};
			const recordIndexAt = (event) => {
				const value = (event.target instanceof HTMLElement ? event.target : null)?.closest("[data-timeline-record-index]")?.dataset.timelineRecordIndex;
				if (value === void 0) return null;
				const index = Number(value);
				return Number.isFinite(index) ? index : null;
			};
			const commit = (nextRange) => {
				onRangeChange(nextRange);
			};
			const onPointerDown = (event) => {
				if (event.button === 2) {
					panRef.current = {
						anchorClientX: event.clientX,
						anchorStart: domainStart,
						moved: false,
						pannable: viewport !== null,
						pointerId: event.pointerId
					};
					if (viewport !== null) setAnimateViewport(false);
					setPanning(true);
					if (typeof event.currentTarget.setPointerCapture === "function") event.currentTarget.setPointerCapture(event.pointerId);
					return;
				}
				if (event.button !== 0) return;
				const anchor = fractionAt(event);
				const anchorTime = domainStart + anchor * domainDuration;
				const recordIndex = recordIndexAt(event);
				setHover({
					fraction: anchor,
					recordIndex
				});
				dragRef.current = {
					pointerId: event.pointerId,
					anchorTime,
					anchorClientX: event.clientX,
					recordIndex
				};
				if (typeof event.currentTarget.setPointerCapture === "function") event.currentTarget.setPointerCapture(event.pointerId);
				setDraft({
					start: anchorTime,
					end: anchorTime
				});
			};
			const onPointerMove = (event) => {
				const rect = event.currentTarget.getBoundingClientRect();
				const fraction = fractionAt(event);
				setHover({
					fraction,
					recordIndex: recordIndexAt(event)
				});
				const pan = panRef.current;
				if (pan !== null && pan.pointerId === event.pointerId) {
					if (Math.abs(event.clientX - pan.anchorClientX) >= MINIMUM_DRAG_PX) pan.moved = true;
					if (!pan.pannable) return;
					const delta = (event.clientX - pan.anchorClientX) / Math.max(1, rect.width);
					const nextStart = Math.min(Math.max(pan.anchorStart - delta * domainDuration, model.start), model.end - domainDuration);
					setViewport({
						start: nextStart,
						end: nextStart + domainDuration
					});
					return;
				}
				const drag = dragRef.current;
				if (drag === null || drag.pointerId !== event.pointerId) return;
				let nextDomainStart = domainStart;
				if (viewport !== null) {
					const localX = event.clientX - rect.left;
					const edgeWidth = Math.min(MAXIMUM_EDGE_PAN_PX, Math.max(1, rect.width * EDGE_PAN_ZONE_FRACTION));
					const direction = localX < edgeWidth ? -1 : localX > rect.width - edgeWidth ? 1 : 0;
					if (direction !== 0) {
						const strength = clampFraction((direction < 0 ? edgeWidth - localX : localX - (rect.width - edgeWidth)) / edgeWidth);
						const desiredStart = domainStart + direction * domainDuration * EDGE_PAN_STEP_FRACTION * Math.max(.2, strength);
						nextDomainStart = Math.min(Math.max(desiredStart, model.start), model.end - domainDuration);
						if (nextDomainStart !== domainStart) {
							setAnimateViewport(false);
							setViewport({
								start: nextDomainStart,
								end: nextDomainStart + domainDuration
							});
						}
					}
				}
				const pointTime = nextDomainStart + fraction * domainDuration;
				setDraft(orderedRange(drag.anchorTime, pointTime));
			};
			const onPointerEnd = (event) => {
				const pan = panRef.current;
				if (pan !== null && pan.pointerId === event.pointerId) {
					const moved = pan.moved || Math.abs(event.clientX - pan.anchorClientX) >= MINIMUM_DRAG_PX;
					panRef.current = null;
					setPanning(false);
					if (!moved) onRangeChange(null);
					return;
				}
				const drag = dragRef.current;
				if (drag === null || drag.pointerId !== event.pointerId) return;
				const pointFraction = fractionAt(event);
				const pointTime = domainStart + pointFraction * domainDuration;
				const selected = orderedRange(drag.anchorTime, pointTime);
				setHover({
					fraction: pointFraction,
					recordIndex: recordIndexAt(event)
				});
				dragRef.current = null;
				setDraft(null);
				const click = Math.abs(event.clientX - drag.anchorClientX) < MINIMUM_DRAG_PX;
				const clickedSpan = click && drag.recordIndex !== null ? model.spans.find((span) => span.index === drag.recordIndex) : void 0;
				if (clickedSpan !== void 0) {
					onRangeChange(null);
					onRecordSelect?.(clickedSpan.index);
					return;
				}
				commit(selected.end - selected.start < minimumSelectionDuration ? centeredRange(click ? selected.start : (selected.start + selected.end) / 2, minimumSelectionDuration, model.start, model.end) : selected);
				if (click) {
					const timelinePoint = selected.start;
					const nearest = model.spans.reduce((candidate, span) => {
						const candidateDistance = timelinePoint < candidate.start ? candidate.start - timelinePoint : timelinePoint > candidate.end ? timelinePoint - candidate.end : 0;
						return (timelinePoint < span.start ? span.start - timelinePoint : timelinePoint > span.end ? timelinePoint - span.end : 0) < candidateDistance ? span : candidate;
					});
					onRecordFocus?.(nearest.index);
				}
			};
			const onKeyDown = (event) => {
				if (event.key !== "Escape" || range === null) return;
				event.preventDefault();
				onRangeChange(null);
			};
			const onPointerCancel = () => {
				dragRef.current = null;
				panRef.current = null;
				setDraft(null);
				setHover(null);
				setPanning(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				ref: rootRef,
				className: TrajectoryTimeline_module_css_default.root,
				"aria-label": "Trajectory timeline",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TrajectoryTimeline_module_css_default.plot,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LaneLabels, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						ref: trackRef,
						className: TrajectoryTimeline_module_css_default.track,
						"data-panning": panning || void 0,
						"aria-label": "Timeline overview; drag horizontally to focus events",
						tabIndex: 0,
						onKeyDown,
						onPointerDown,
						onPointerMove,
						onPointerUp: onPointerEnd,
						onPointerCancel,
						onPointerLeave: () => {
							if (dragRef.current === null && panRef.current === null) setHover(null);
						},
						onDoubleClick: (event) => {
							event.preventDefault();
							onRangeChange(null);
						},
						onContextMenu: (event) => {
							event.preventDefault();
						},
						children: [
							showsEarlierBoundary && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EarlierHistoryBoundary, {
								loading: loadingEarlier,
								onHover: () => {
									setHover(null);
								},
								onLoad: loadEarlier
							}),
							hover !== null && hover.recordIndex === null && draft === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTimeline_module_css_default.hoverLine,
								"data-timeline-hover-line": true,
								"aria-hidden": "true",
								style: { "--trajectory-hover-left": `${hover.fraction * 100}%` }
							}),
							visibleRange !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTimeline_module_css_default.selection,
								"data-dragging": draft === null ? void 0 : "true",
								"aria-hidden": "true",
								style: {
									"--trajectory-selection-left": `${visibleRange.start * 100}%`,
									"--trajectory-selection-width": `${(visibleRange.end - visibleRange.start) * 100}%`
								}
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTimeline_module_css_default.selectionEdges,
								"data-dragging": draft === null ? void 0 : "true",
								"aria-hidden": "true",
								style: {
									"--trajectory-selection-left": `${visibleRange.start * 100}%`,
									"--trajectory-selection-width": `${(visibleRange.end - visibleRange.start) * 100}%`
								}
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTimeline_module_css_default.turnBoundaries,
								"data-animate-viewport": animateViewport || void 0,
								"aria-hidden": "true",
								style: projectedDomainStyle,
								children: model.turnBoundaries.filter((boundary) => boundary.time > model.start && boundary.time >= domainStart && boundary.time <= domainStart + domainDuration).map((boundary) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: TrajectoryTimeline_module_css_default.turnBoundary,
									"data-turn": boundary.turn,
									style: { "--trajectory-turn-left": `${(boundary.time - model.start) / fullDuration * 100}%` }
								}, boundary.turn))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: TrajectoryTimeline_module_css_default.lanes,
								"data-animate-viewport": animateViewport || void 0,
								"data-timeline-domain": true,
								style: projectedDomainStyle,
								children: model.spans.filter((span) => span.index === selectedIndex || span.end >= domainStart && span.start <= domainStart + domainDuration).map((span) => {
									const left = (span.start - model.start) / fullDuration;
									const widthPercent = (span.end - span.start) / fullDuration * 100;
									const detail = detailByIndex.get(span.index);
									const ttftMs = detail?.ttftMs;
									const decodingMs = detail?.decodingMs;
									const ttftFraction = ttftMs === void 0 || decodingMs === void 0 || ttftMs + decodingMs <= 0 ? null : ttftMs / (ttftMs + decodingMs);
									return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
										label: () => timelineTooltipLabel(span.kind, detail),
										side: "bottom",
										delayMs: TIMELINE_TOOLTIP_DELAY_MS,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: TrajectoryTimeline_module_css_default.span,
											"data-timeline-span": span.kind,
											"data-timeline-record-index": span.index,
											"data-assistant-timing": ttftFraction === null ? void 0 : "true",
											"data-error": span.isError || void 0,
											"data-equal-duration": mode === "time" || void 0,
											"data-current": span.index === selectedIndex || void 0,
											"data-hovered": hover?.recordIndex === span.index || void 0,
											"data-search-match": searchMatchIndexes === null ? void 0 : searchMatchIndexes.has(span.index) ? "true" : "false",
											"data-selected": activeRange === null ? void 0 : span.start <= activeRange.end && span.end >= activeRange.start ? "true" : "false",
											style: {
												"--trajectory-span-left": `${left * 100}%`,
												"--trajectory-span-width": `${widthPercent}%`,
												"--trajectory-span-gap": `min(${widthPercent * .08}%, 1px)`,
												"--trajectory-span-lane": span.lane,
												...ttftFraction === null ? {} : { "--trajectory-assistant-ttft": `${ttftFraction * 100}%` }
											}
										})
									}, span.index);
								})
							})
						]
					})]
				})
			});
		});
		//#endregion
		//#region src/client/layout.ts
		function layoutEntryOrder(entry) {
			return entry.kind === "system" && entry.change.kind === "initial" ? Number.NEGATIVE_INFINITY : entry.seq;
		}
		function inputCellDetail(node) {
			const previewMarkdown = previewContent(node.content);
			return {
				text: "",
				...previewMarkdown === void 0 ? {} : { previewMarkdown },
				sourceSeq: node.seq,
				messageSource: node.source,
				inputDetail: detailContent(node.content),
				sourceBlocks: node.content.map((block) => sourceBlock(block)),
				timeSeconds: 0,
				startedAt: finiteTime(node.time)
			};
		}
		/**
		* Fold a snapshot into turn → Message/Step groups with expanded cells.
		* @param input - nodes plus in-flight partial/runningCalls.
		* @returns turns ordered by first appearance.
		*/
		function deriveTrajectoryLayout(input) {
			const { nodes, eventLocations, partial, runningCalls, requests = [], callSchemas } = input;
			const resultByCall = indexResults(nodes);
			const callById = new Map(resultByCall);
			for (const call of runningCalls) callById.set(call.callId, call);
			const emittedCallIds = indexAssistantCallIds(nodes);
			const followingAssistants = indexFollowingAssistants(nodes);
			const callStartById = /* @__PURE__ */ new Map();
			for (const result of resultByCall.values()) {
				const startedAt = finiteTime(result.callTime);
				if (startedAt !== null) callStartById.set(result.callId, startedAt);
			}
			for (const call of runningCalls) {
				const startedAt = finiteTime(call.time);
				if (startedAt !== null) callStartById.set(call.callId, startedAt);
			}
			const turns = /* @__PURE__ */ new Map();
			const standaloneCompactions = [];
			let index = 0;
			let prevAbsTime = null;
			let lastAssistantTurn = null;
			const bucket = (turn) => {
				let entry = turns.get(turn);
				if (entry === void 0) {
					entry = { groups: [] };
					turns.set(turn, entry);
				}
				return entry;
			};
			const pushMessage = (turn, laid) => {
				const groups = bucket(turn).groups;
				const last = groups.at(-1);
				if (last?.title === "Message") {
					last.laid.push(laid);
					return;
				}
				groups.push({
					title: "Message",
					laid: [laid]
				});
			};
			const pushStep = (turn, step, laid) => {
				if (laid.length === 0) return;
				const groups = bucket(turn).groups;
				const title = `Step ${step}`;
				const existing = groups.find((group) => group.title === title);
				if (existing !== void 0) {
					existing.laid.push(...laid);
					return;
				}
				groups.push({
					title,
					laid: [...laid]
				});
			};
			const pushStepInput = (turn, step, laid) => {
				if (laid.length === 0) return;
				const groups = bucket(turn).groups;
				const title = `Step ${step}`;
				const existing = groups.find((group) => group.title === title);
				if (existing === void 0) {
					groups.push({
						title,
						laid: [...laid]
					});
					return;
				}
				const request = existing.laid.findIndex((entry) => entry.cell.requestOnly === true);
				if (request === -1) existing.laid.push(...laid);
				else existing.laid.splice(request, 0, ...laid);
			};
			const representedRequests = /* @__PURE__ */ new Set();
			for (const node of nodes) if (node.kind === "assistant" && node.step > 0) representedRequests.add(`${node.turn}\u0000${node.step}`);
			if (partial !== null && partial.step > 0) representedRequests.add(`${partial.turn}\u0000${partial.step}`);
			for (const call of runningCalls) if (call.step > 0) representedRequests.add(`${call.turn}\u0000${call.step}`);
			const entries = [
				...nodes.map((node, nodeIndex) => ({
					kind: "node",
					seq: node.seq,
					node,
					nodeIndex
				})),
				...requests.filter((request) => request.purpose === "compaction").map((request) => ({
					kind: "compaction",
					seq: request.startSeq,
					request
				})),
				...requests.flatMap((request) => request.purpose !== "assistant" || request.promptChange === void 0 || request.prompt === void 0 ? [] : [{
					kind: "system",
					seq: request.promptChange.seq,
					request,
					change: request.promptChange
				}]),
				...requests.filter((request) => request.purpose === "assistant").filter((request) => !representedRequests.has(`${request.turn}\u0000${request.step}`)).map((request) => ({
					kind: "request",
					seq: request.startSeq,
					request
				}))
			].sort((left, right) => layoutEntryOrder(left) - layoutEntryOrder(right));
			for (const entry of entries) {
				if (entry.kind === "request") {
					const { request } = entry;
					pushStep(request.turn, request.step, [{
						absTime: finiteTime(request.startedAt),
						cell: {
							index: ++index,
							kind: "message",
							text: "",
							sourceSeq: request.startSeq,
							requestOnly: true,
							timeSeconds: request.completedAt === null ? null : durationSeconds(request.completedAt, request.startedAt),
							startedAt: finiteTime(request.startedAt),
							...request.status === "error" ? { isError: true } : {}
						}
					}]);
					prevAbsTime = finiteTime(request.completedAt) ?? finiteTime(request.startedAt) ?? prevAbsTime;
					continue;
				}
				if (entry.kind === "system") {
					const { change, request } = entry;
					pushMessage(change.kind === "initial" ? firstVisibleTurn(nodes, partial) : enclosingPromptTurn(nodes, change.seq, partial), {
						absTime: finiteTime(change.time),
						cell: {
							index: ++index,
							kind: "system",
							text: promptChangeLabel(change),
							sourceSeq: change.seq,
							...request.prompt === void 0 ? {} : { promptDetail: request.prompt },
							...change.previous === void 0 ? {} : { previousPromptDetail: change.previous },
							timeSeconds: 0,
							startedAt: finiteTime(change.time)
						}
					});
					prevAbsTime = finiteTime(change.time) ?? prevAbsTime;
					continue;
				}
				if (entry.kind === "compaction") {
					const request = entry.request;
					const rawOutput = request.rawOutput ?? request.summary;
					const thinkingDetail = rawOutput === void 0 ? "" : detailReasoning(rawOutput);
					const cell = {
						index: ++index,
						kind: "compacted",
						text: request.status === "running" ? "Compacting context…" : request.status === "error" ? request.error ?? "Compaction failed" : request.summary === void 0 ? "Context compacted" : "",
						...request.status === "complete" && request.summary !== void 0 ? previewContentProperty(request.summary) : {},
						sourceSeq: request.startSeq,
						...request.summary === void 0 ? {} : {
							outputDetail: detailContent(request.summary),
							outputBlocks: request.summary.map((block) => sourceBlock(block))
						},
						...thinkingDetail === "" ? {} : { thinkingDetail },
						...rawOutput === void 0 ? {} : { sourceBlocks: rawOutput.map((block) => sourceBlock(block)) },
						...request.status === "error" ? { isError: true } : {},
						timeSeconds: request.completedAt === null ? null : durationSeconds(request.completedAt, request.startedAt),
						startedAt: finiteTime(request.startedAt)
					};
					attachUsage(cell, request.usage);
					const compaction = { groups: [{
						title: `Compaction ${request.startSeq}`,
						laid: [{
							absTime: finiteTime(request.startedAt),
							cell
						}]
					}] };
					if (request.turn === null) standaloneCompactions.push(compaction);
					else bucket(request.turn).groups.push(...compaction.groups);
					prevAbsTime = finiteTime(request.completedAt) ?? finiteTime(request.startedAt) ?? prevAbsTime;
					continue;
				}
				const { node, nodeIndex: i } = entry;
				if (node.kind === "user") {
					pushMessage(enclosingUserTurn(followingAssistants[i], partial, lastAssistantTurn), {
						absTime: finiteTime(node.time),
						cell: {
							index: ++index,
							kind: "user",
							...inputCellDetail(node),
							opensTurn: true
						}
					});
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
					continue;
				}
				if (node.kind === "steering") {
					const placement = steeringPlacement(followingAssistants[i], partial, lastAssistantTurn, eventLocations?.get(node.seq));
					const laid = {
						absTime: finiteTime(node.time),
						cell: {
							index: ++index,
							kind: "user",
							...inputCellDetail(node)
						}
					};
					if (placement.step === void 0) pushMessage(placement.turn, laid);
					else pushStepInput(placement.turn, placement.step, [laid]);
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
					continue;
				}
				if (node.kind === "assistant") {
					const laidList = withSubCalls(expandAssistant(node, index + 1, prevAbsTime, resultByCall, callStartById, callById));
					if (node.step > 0) pushStep(node.turn, node.step, laidList);
					else for (const laid of laidList) pushMessage(node.turn, laid);
					const last = laidList[laidList.length - 1];
					if (last !== void 0) index = last.cell.index;
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
					lastAssistantTurn = node.turn;
					continue;
				}
				if (node.kind === "context") {
					pushMessage(enclosingUserTurn(followingAssistants[i], partial, lastAssistantTurn), {
						absTime: finiteTime(node.time),
						cell: {
							index: ++index,
							kind: "context",
							...inputCellDetail(node)
						}
					});
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
					continue;
				}
				if (node.kind === "compaction") {
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
					continue;
				}
				if (node.kind === "tool-result") {
					if (!emittedCallIds.has(node.callId)) {
						const toolName = node.call?.name;
						const resultPreview = summarizeResult(node);
						const laidList = [{
							absTime: finiteTime(node.callTime ?? node.time),
							...toolName !== void 0 ? { toolName } : {},
							callId: node.callId,
							subCalls: node.subCalls,
							cell: {
								index: ++index,
								kind: "tool",
								sourceSeq: node.seq,
								...node.call !== null ? summarizeCall(node.call.name, node.call.argsRaw) : resultAsText(resultPreview),
								...node.call !== null ? { inputDetail: node.call.argsRaw } : {},
								outputDetail: detailResult(node),
								outputBlocks: node.content.map((block) => sourceBlock(block)),
								...resultPreview,
								callId: node.callId,
								isError: node.isError,
								timeSeconds: durationSeconds(node.time, node.callTime),
								startedAt: finiteTime(node.callTime)
							}
						}];
						for (const laid of expandSubCalls(node.subCalls, index)) {
							laidList.push(laid);
							index = laid.cell.index;
						}
						pushStep(0, 1, laidList);
					}
					prevAbsTime = finiteTime(node.time) ?? prevAbsTime;
				}
			}
			if (partial !== null) {
				const laidList = withSubCalls(expandAssistant({
					kind: "assistant",
					seq: Number.MAX_SAFE_INTEGER,
					time: 0,
					turn: partial.turn,
					step: partial.step,
					blocks: partial.blocks
				}, index + 1, prevAbsTime, resultByCall, callStartById, callById, { streaming: true }));
				if (partial.step > 0) pushStep(partial.turn, partial.step, laidList);
				else for (const laid of laidList) pushMessage(partial.turn, laid);
				const last = laidList[laidList.length - 1];
				if (last !== void 0) index = last.cell.index;
			}
			const seenCalls = collectCallIds(turns);
			for (const call of runningCalls) {
				if (seenCalls.has(call.callId)) continue;
				const laidList = [{
					absTime: null,
					toolName: call.name,
					callId: call.callId,
					subCalls: call.subCalls,
					cell: {
						index: ++index,
						kind: "tool",
						...summarizeCall(call.name, call.argsRaw),
						inputDetail: call.argsRaw,
						callId: call.callId,
						timeSeconds: null,
						startedAt: finiteTime(call.time)
					}
				}];
				for (const laid of expandSubCalls(call.subCalls, index)) {
					laidList.push(laid);
					index = laid.cell.index;
				}
				if (call.step > 0) pushStep(call.turn, call.step, laidList);
				else for (const laid of laidList) pushMessage(call.turn, laid);
			}
			const prologue = turns.get(0);
			if (prologue !== void 0) {
				turns.delete(0);
				const emptyTurn = () => ({ groups: [] });
				const first = turns.get(1) ?? emptyTurn();
				first.groups = [...prologue.groups, ...first.groups];
				turns.set(1, first);
			}
			for (const entry of [...turns.values(), ...standaloneCompactions]) for (const group of entry.groups) for (const laid of group.laid) attachToolSchema(laid, callSchemas);
			return [...[...turns.entries()].map(([turn, entry]) => toTurnModel(turn, entry)), ...standaloneCompactions.map((entry) => toTurnModel(null, entry))].sort((left, right) => firstCellIndex(left) - firstCellIndex(right));
		}
		/**
		* Append the changing in-flight assistant cells to a stable finalized layout.
		* @param turns - Finalized layout derived with an empty-block partial anchor.
		* @param partial - Current in-flight assistant projection.
		* @param lastIndex - Highest cell index in the finalized layout.
		* @returns The original layout without a partial, otherwise a layout sharing every unaffected turn.
		*/
		function appendTrajectoryPartialLayout(turns, partial, lastIndex) {
			if (partial === null) return turns;
			const partialTurn = deriveTrajectoryLayout({
				nodes: [],
				partial,
				runningCalls: []
			}).at(0);
			if (partialTurn === void 0) return turns;
			const streamed = {
				...partialTurn,
				groups: partialTurn.groups.map((group) => ({
					...group,
					cells: group.cells.map((cell) => ({
						...cell,
						index: cell.index + lastIndex
					}))
				}))
			};
			const turnIndex = turns.findIndex((turn) => turn.turn === streamed.turn);
			if (turnIndex === -1) return [...turns, streamed];
			const current = turns[turnIndex];
			/* v8 ignore next -- findIndex proved the dense array position exists. */
			if (current === void 0) return turns;
			const groups = [...current.groups];
			for (const streamedGroup of streamed.groups) {
				const groupIndex = groups.findIndex((group) => group.title === streamedGroup.title);
				if (groupIndex === -1) {
					groups.push(streamedGroup);
					continue;
				}
				const group = groups[groupIndex];
				/* v8 ignore next -- findIndex proved the dense array position exists. */
				if (group === void 0) continue;
				const streamedCallIds = new Set(streamedGroup.cells.flatMap((cell) => cell.callId === void 0 ? [] : [cell.callId]));
				groups[groupIndex] = {
					...streamedGroup,
					cells: [...group.cells.filter((cell) => cell.requestOnly !== true && (cell.callId === void 0 || !streamedCallIds.has(cell.callId))), ...streamedGroup.cells]
				};
			}
			const updated = [...turns];
			updated[turnIndex] = {
				...current,
				groups
			};
			return updated;
		}
		function attachToolSchema(laid, callSchemas) {
			if (laid.callId === void 0 || callSchemas === void 0) return;
			const schema = callSchemas.get(laid.callId);
			if (schema === void 0) return;
			laid.cell.schemaDetail = JSON.stringify(schema, null, 2);
		}
		function toTurnModel(turn, entry) {
			return {
				turn,
				groups: entry.groups.map(({ title, laid }) => {
					const description = groupDescription(laid);
					return {
						title,
						...description !== void 0 ? { description } : {},
						cells: laid.map((l) => l.cell)
					};
				})
			};
		}
		/** Chronological section position from the fold's monotonically assigned cell indexes. */
		function firstCellIndex(turn) {
			return Math.min(...turn.groups.flatMap((group) => group.cells.map((cell) => cell.index)), Number.POSITIVE_INFINITY);
		}
		/** Wall-span duration + tool histogram, e.g. `1.5 s bash×6`. */
		function groupDescription(laid) {
			const parts = [];
			const times = [];
			for (const l of laid) {
				if (l.absTime === null || !Number.isFinite(l.absTime)) continue;
				times.push(l.absTime);
				if (l.cell.kind === "tool" && l.cell.timeSeconds !== null && Number.isFinite(l.cell.timeSeconds)) times.push(l.absTime + l.cell.timeSeconds * 1e3);
			}
			if (times.length >= 2) {
				const span = formatGroupDuration((Math.max(...times) - Math.min(...times)) / 1e3);
				if (span !== void 0) parts.push(span);
			} else if (times.length === 1) {
				const own = laid.find((l) => l.absTime === times[0])?.cell.timeSeconds;
				const span = own !== null && own !== void 0 ? formatGroupDuration(own) : void 0;
				if (span !== void 0) parts.push(span);
			}
			const tools = /* @__PURE__ */ new Map();
			for (const l of laid) {
				if (l.toolName === void 0 || l.cell.kind !== "tool") continue;
				tools.set(l.toolName, (tools.get(l.toolName) ?? 0) + 1);
			}
			for (const [name, count] of tools) parts.push(count > 1 ? `${name}×${count}` : name);
			return parts.length === 0 ? void 0 : parts.join(" ");
		}
		function formatGroupDuration(seconds) {
			if (!Number.isFinite(seconds)) return void 0;
			return formatElapsedSeconds(seconds);
		}
		/** Own-duration seconds from two epoch-ms stamps; null when either is unusable. */
		function durationSeconds(later, earlier) {
			if (earlier === null || !Number.isFinite(later) || !Number.isFinite(earlier)) return null;
			return Math.max(0, (later - earlier) / 1e3);
		}
		/** Epoch-ms usable as an absolute time, else null. */
		function finiteTime(time) {
			return typeof time === "number" && Number.isFinite(time) ? time : null;
		}
		function expandAssistant(node, startIndex, prevAbsTime, results, callStarts, calls, opts) {
			if (opts?.streaming === true && node.blocks.length === 0) return [];
			const out = [];
			let index = startIndex - 1;
			const usage = node.usage;
			const streaming = opts?.streaming === true;
			const recordedStart = finiteTime(node.timing?.stepStartTime);
			const messageDuration = streaming ? null : durationSeconds(node.time, recordedStart ?? prevAbsTime);
			const nodeAbs = streaming ? null : finiteTime(node.time);
			const messageText = node.blocks.filter((block) => block.kind === "text" && (!streaming || block.text !== "")).map((block) => block.kind === "text" ? block.text : "").join("\n\n");
			const thinkingText = node.blocks.filter((block) => block.kind === "reasoning" && (!streaming || block.text !== "")).map((block) => block.kind === "reasoning" ? block.text : "").join("\n\n");
			const message = {
				index: ++index,
				recordId: `assistant\u0000${node.turn}\u0000${node.step}`,
				kind: "message",
				sourceSeq: node.seq,
				text: messageText !== "" || thinkingText !== "" ? "" : summarizeAssistantActivity(node.blocks),
				...messageText !== "" ? { previewMarkdown: messageText } : thinkingText !== "" ? { previewMarkdown: thinkingText } : {},
				...messageText !== "" ? { outputDetail: messageText } : {},
				...thinkingText !== "" ? { thinkingDetail: thinkingText } : {},
				sourceBlocks: node.blocks.map((block) => assistantSourceBlock(block)),
				timeSeconds: messageDuration,
				startedAt: recordedStart
			};
			attachUsage(message, usage);
			message.assistantMetrics = {
				timingRecorded: node.timing !== void 0,
				stepStartTime: node.timing?.stepStartTime ?? null,
				firstTokenTime: node.timing?.firstTokenTime ?? null,
				completedTime: streaming ? null : finiteTime(node.time),
				usageProvided: usage !== void 0,
				outputTokens: Number.isFinite(usage?.outputTokens) ? usage?.outputTokens ?? null : null
			};
			out.push({
				absTime: nodeAbs,
				cell: message
			});
			for (const block of node.blocks) {
				if (block.kind !== "tool-call") continue;
				const result = results.get(block.callId);
				const toolDuration = streaming || result === void 0 ? null : durationSeconds(result.time, result.callTime);
				const callAbs = finiteTime(callStarts.get(block.callId));
				const call = calls.get(block.callId);
				const resultPreview = result === void 0 ? void 0 : summarizeResult(result);
				out.push({
					absTime: callAbs,
					toolName: block.name,
					callId: block.callId,
					...call === void 0 ? {} : { subCalls: call.subCalls },
					cell: {
						index: ++index,
						kind: "tool",
						...summarizeCall(block.name, block.argsRaw),
						inputDetail: block.argsRaw,
						callId: block.callId,
						...result !== void 0 ? {
							outputDetail: detailResult(result),
							outputBlocks: result.content.map((block) => sourceBlock(block)),
							...resultPreview,
							isError: result.isError
						} : {},
						timeSeconds: toolDuration,
						startedAt: callAbs
					}
				});
			}
			return out;
		}
		function summarizeAssistantActivity(blocks) {
			const tools = /* @__PURE__ */ new Map();
			for (const block of blocks) {
				if (block.kind !== "tool-call") continue;
				tools.set(block.name, (tools.get(block.name) ?? 0) + 1);
			}
			if (tools.size > 0) return "Tool call only";
			return "";
		}
		function promptChangeLabel(change) {
			if (change.kind === "initial") return "Initial System Prompt";
			if (change.kind === "system") return "System Prompt Updated";
			if (change.kind === "tools") return "Tools Updated";
			return "System Prompt and Tools Updated";
		}
		function assistantSourceBlock(block) {
			switch (block.kind) {
				case "text": return {
					type: "text",
					content: block.text
				};
				case "reasoning": return {
					type: "thinking",
					content: block.text
				};
				case "tool-call": return {
					type: "tool-call",
					content: block.argsRaw,
					callId: block.callId,
					toolName: block.name
				};
				case "image": return {
					type: "image",
					content: stringifySourceValue(block.attachment)
				};
				case "other": return sourceBlock(block.block);
			}
		}
		function sourceBlock(value) {
			if (typeof value !== "object" || value === null) return {
				type: "unknown",
				content: stringifySourceValue(value)
			};
			const block = value;
			const type = typeof block.type === "string" ? block.type : "unknown";
			if (typeof block.text === "string") return {
				type: type === "reasoning" ? "thinking" : type,
				content: block.text
			};
			const imageSrc = sourceImage(block);
			const imageAlt = typeof block.alt === "string" ? block.alt : void 0;
			return {
				type,
				content: imageSrc === void 0 ? stringifySourceValue(value) : "",
				...imageSrc !== void 0 ? { imageSrc } : {},
				...imageAlt !== void 0 ? { imageAlt } : {}
			};
		}
		function sourceImage(block) {
			if (typeof block.type !== "string" || !block.type.toLowerCase().includes("image")) return void 0;
			for (const candidate of [block.url, block.image_url]) if (typeof candidate === "string") return safeImageSource(candidate);
			if (typeof block.data === "string") {
				const mediaType = [
					block.mimeType,
					block.mediaType,
					block.media_type
				].find((candidate) => typeof candidate === "string") ?? "image/png";
				return safeImageSource(block.data.startsWith("data:") ? block.data : `data:${mediaType};base64,${block.data}`);
			}
			if (typeof block.source !== "object" || block.source === null) return void 0;
			const source = block.source;
			if (typeof source.url === "string") return safeImageSource(source.url);
			if (typeof source.data !== "string") return void 0;
			return safeImageSource(`data:${typeof source.media_type === "string" ? source.media_type : "image/png"};base64,${source.data}`);
		}
		function safeImageSource(value) {
			if (value.startsWith("data:image/") || value.startsWith("blob:")) return value;
			try {
				const protocol = new URL(value).protocol;
				return protocol === "http:" || protocol === "https:" ? value : void 0;
			} catch {
				return;
			}
		}
		function stringifySourceValue(value) {
			return JSON.stringify(value, null, 2) || String(value);
		}
		/**
		* Turn that encloses a user/message: next assistant turn, else the
		* in-flight partial, else the turn after the last finalized assistant (or 1).
		*/
		function enclosingUserTurn(followingAssistant, partial, lastAssistantTurn) {
			if (followingAssistant !== void 0) return followingAssistant.turn;
			if (partial !== null) return partial.turn;
			if (lastAssistantTurn !== null) return lastAssistantTurn + 1;
			return 1;
		}
		function steeringPlacement(followingAssistant, partial, lastAssistantTurn, location) {
			if (location?.kind === "step") return {
				turn: location.turn.turn,
				step: location.step.step
			};
			const locatedTurn = location?.kind === "turn" ? location.turn.turn : void 0;
			if (followingAssistant !== void 0 && (locatedTurn === void 0 || followingAssistant.turn === locatedTurn)) return {
				turn: followingAssistant.turn,
				...followingAssistant.step > 0 ? { step: followingAssistant.step } : {}
			};
			if (partial !== null && (locatedTurn === void 0 || partial.turn === locatedTurn)) return {
				turn: partial.turn,
				...partial.step > 0 ? { step: partial.step } : {}
			};
			if (locatedTurn !== void 0) return { turn: locatedTurn };
			return { turn: lastAssistantTurn ?? 1 };
		}
		function indexFollowingAssistants(nodes) {
			const following = new Array(nodes.length);
			let assistant;
			for (let index = nodes.length - 1; index >= 0; index--) {
				following[index] = assistant;
				const node = nodes[index];
				if (node?.kind === "assistant") assistant = node;
			}
			return following;
		}
		function enclosingPromptTurn(nodes, seq, partial) {
			const next = nodes.find((node) => node.seq > seq && node.kind === "assistant" && node.step > 0);
			if (next?.kind === "assistant") return next.turn;
			return partial?.turn ?? 1;
		}
		/** Earliest raw turn represented by the selected trajectory branch. */
		function firstVisibleTurn(nodes, partial) {
			const turns = nodes.flatMap((node) => node.kind === "assistant" && node.turn > 0 ? [node.turn] : []);
			if (partial !== null && partial.turn > 0) turns.push(partial.turn);
			return turns.length === 0 ? 1 : Math.min(...turns);
		}
		/** Copy provider usage onto a Message cell when present. */
		function attachUsage(cell, usage) {
			if (usage === void 0) return;
			if (usage.inputTokens !== void 0) cell.input = usage.inputTokens;
			if (usage.cacheReadTokens !== void 0) cell.cacheRead = usage.cacheReadTokens;
			if (usage.cacheWriteTokens !== void 0) cell.cacheWrite = usage.cacheWriteTokens;
			if (usage.outputTokens !== void 0) cell.output = usage.outputTokens;
			if (usage.reasoningTokens !== void 0) cell.think = usage.reasoningTokens;
		}
		function indexResults(nodes) {
			const map = /* @__PURE__ */ new Map();
			for (const node of nodes) if (node.kind === "tool-result") map.set(node.callId, node);
			return map;
		}
		function indexAssistantCallIds(nodes) {
			const ids = /* @__PURE__ */ new Set();
			for (const node of nodes) {
				if (node.kind !== "assistant") continue;
				for (const block of node.blocks) if (block.kind === "tool-call") ids.add(block.callId);
			}
			return ids;
		}
		function collectCallIds(turns) {
			const ids = /* @__PURE__ */ new Set();
			for (const entry of turns.values()) for (const group of entry.groups) for (const laid of group.laid) if (laid.callId !== void 0) ids.add(laid.callId);
			return ids;
		}
		/** Interleave each tool cell's nested child calls right after it, reindexing followers. */
		function withSubCalls(laidList) {
			if (!laidList.some((laid) => laid.subCalls !== void 0 && laid.subCalls.length > 0)) return laidList;
			const out = [];
			let index = laidList[0] !== void 0 ? laidList[0].cell.index - 1 : 0;
			for (const laid of laidList) {
				out.push({
					...laid,
					cell: {
						...laid.cell,
						index: ++index
					}
				});
				for (const sub of expandSubCalls(laid.subCalls, index)) {
					out.push(sub);
					index = sub.cell.index;
				}
			}
			return out;
		}
		/** Sub-dispatch cells for one run_code parent, in start order (running = null duration). */
		function expandSubCalls(subs, startIndex) {
			if (subs === void 0 || subs.length === 0) return [];
			const out = [];
			let index = startIndex;
			for (const sub of subs) {
				const settled = "kind" in sub;
				const resultPreview = settled ? summarizeResult(sub) : void 0;
				const laid = {
					absTime: settled ? finiteTime(sub.callTime ?? sub.time) : finiteTime(sub.time),
					toolName: settled ? sub.call?.name ?? sub.callId : sub.name,
					callId: sub.callId,
					cell: {
						index: ++index,
						kind: "subtool",
						callId: sub.callId,
						...settled ? sub.call !== null ? summarizeCall(sub.call.name, sub.call.argsRaw) : resultAsText(resultPreview) : summarizeCall(sub.name, sub.argsRaw),
						...settled ? sub.call !== null ? { inputDetail: sub.call.argsRaw } : {} : { inputDetail: sub.argsRaw },
						...settled ? {
							outputDetail: detailResult(sub),
							outputBlocks: sub.content.map((block) => sourceBlock(block)),
							...resultPreview,
							isError: sub.isError
						} : {},
						timeSeconds: settled ? durationSeconds(sub.time, sub.callTime) : null,
						startedAt: settled ? finiteTime(sub.callTime) : finiteTime(sub.time)
					}
				};
				out.push(laid);
				for (const child of expandSubCalls(sub.subCalls, index)) {
					out.push(child);
					index = child.cell.index;
				}
			}
			return out;
		}
		function summarizeCall(name, argsRaw) {
			return {
				text: name,
				...argsRaw === "" ? {} : { previewMarkdown: argsRaw }
			};
		}
		function summarizeResult(node) {
			if (node.isError) return { result: node.error?.code ?? "error" };
			for (const block of node.content) if (block.type === "text" && typeof block.text === "string" && block.text !== "") return {
				result: "",
				resultPreviewMarkdown: block.text
			};
			return { result: "No output" };
		}
		function resultAsText(result) {
			return {
				text: result?.result ?? "",
				...result?.resultPreviewMarkdown === void 0 ? {} : { previewMarkdown: result.resultPreviewMarkdown }
			};
		}
		function detailResult(node) {
			if (node.isError) return node.error === void 0 ? "error" : `${node.error.name}: ${node.error.code}`;
			const text = node.content.filter((block) => block.type === "text" && typeof block.text === "string").map((block) => block.type === "text" ? block.text : "").join("\n");
			if (text !== "") return text;
			if (node.content.length === 0 || node.content.every((block) => block.type === "text" && (typeof block.text !== "string" || block.text === ""))) return "No output";
			return JSON.stringify(node.content, null, 2);
		}
		function detailContent(content) {
			return content.filter((block) => block.type === "text" && typeof block.text === "string").map((block) => block.text ?? "").join("\n");
		}
		function detailReasoning(content) {
			return content.filter((block) => block.type === "reasoning" && typeof block.text === "string").map((block) => block.text ?? "").join("\n");
		}
		function previewContent(content) {
			for (const block of content) if (block.type === "text" && typeof block.text === "string") return block.text;
		}
		function previewContentProperty(content) {
			const previewMarkdown = previewContent(content);
			return previewMarkdown === void 0 ? {} : { previewMarkdown };
		}
		//#endregion
		//#region src/client/trajectory-search-index.ts
		function searchableJson(value) {
			if (value === void 0) return "";
			try {
				return JSON.stringify(value);
			} catch {
				return "";
			}
		}
		function sameSources(left, right) {
			return left.length === right.length && left.every((value, index) => value === right[index]);
		}
		function markdownPreview(cell) {
			if (cell.previewMarkdown === void 0) return "";
			const preview = trajectoryPreviewText(cell.previewMarkdown);
			if (cell.text === "") return preview;
			return preview === "" ? cell.text : `${cell.text} · ${preview}`;
		}
		function resultPreview(cell) {
			return cell.resultPreviewMarkdown === void 0 ? cell.result ?? "" : trajectoryPreviewText(cell.resultPreviewMarkdown);
		}
		function recordSources(turn, group, cell) {
			const blocks = [...cell.sourceBlocks ?? [], ...cell.outputBlocks ?? []];
			return [
				turn === null ? "between turns" : `turn ${turn}`,
				group,
				cell.kind,
				cell.kind === "message" ? "assistant" : "",
				cell.text,
				cell.previewMarkdown ?? "",
				cell.inputDetail ?? "",
				cell.outputDetail ?? "",
				cell.thinkingDetail ?? "",
				cell.schemaDetail ?? "",
				cell.result ?? "",
				cell.resultPreviewMarkdown ?? "",
				cell.callId ?? "",
				...blocks.flatMap((block) => [
					block.type,
					block.content,
					block.callId ?? "",
					block.toolName ?? "",
					block.imageAlt ?? ""
				]),
				searchableJson(cell.messageSource),
				searchableJson(cell.promptDetail),
				searchableJson(cell.previousPromptDetail)
			];
		}
		/** Session-view-local index that reparses Markdown only when one record's source changes. */
		var TrajectorySearchIndex = class {
			entries = /* @__PURE__ */ new Map();
			layouts;
			/**
			* Incrementally synchronize one or more current trajectory layout slices.
			* @param layouts - Finalized and optional streaming layouts from the same view.
			* @returns Whether the indexed layout version changed.
			*/
			update(layouts) {
				if (this.layouts === layouts) return false;
				this.layouts = layouts;
				const seen = /* @__PURE__ */ new Set();
				for (const turns of layouts) for (const turn of turns) for (const group of turn.groups) for (const cell of group.cells) {
					if (cell.requestOnly === true) continue;
					const id = trajectoryRecordId(cell);
					const sources = recordSources(turn.turn, group.title, cell);
					const previous = this.entries.get(id);
					const entry = previous !== void 0 && sameSources(previous.sources, sources) ? previous : {
						sources,
						text: [
							...sources,
							markdownPreview(cell),
							resultPreview(cell)
						].join("\n").toLocaleLowerCase()
					};
					this.entries.set(id, entry);
					seen.add(id);
				}
				for (const id of this.entries.keys()) if (!seen.has(id)) this.entries.delete(id);
				return true;
			}
			/**
			* Match a query against the latest committed index version.
			* @param query - Space-separated case-insensitive search terms.
			* @returns Matching stable record identities, or `null` without a query.
			*/
			search(query) {
				const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
				if (terms.length === 0) return null;
				const matches = /* @__PURE__ */ new Set();
				for (const [id, entry] of this.entries) if (terms.every((term) => entry.text.includes(term))) matches.add(id);
				return matches;
			}
		};
		//#endregion
		//#region \0dsh-css:E:\FXS\APP\DSH\packages\client\ui-trajectory\src\client\views.module.css.mjs
		const css = ".Dsaz-q_root{--dsh-trajectory-toolbar-height:32px;box-sizing:border-box;width:100%;height:100%;min-height:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);flex-direction:column;display:flex;overflow:hidden}.Dsaz-q_ledger{z-index:0;isolation:isolate;--dsh-trajectory-bottom-clearance:calc(var(--dsh-composer-height,152px) + 16px);flex:1;min-width:0;min-height:0;display:flex;position:relative;overflow:hidden}";
		const tagId = "@deepseek-ai/dsh-client-ui-trajectory/views.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-client-ui-trajectory";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var views_module_css_default = {
			"ledger": "Dsaz-q_ledger",
			"root": "Dsaz-q_root"
		};
		//#endregion
		//#region src/client/TrajectoryView.tsx
		/** Trajectory view: compact summary over a turn-aware event ledger. */
		const EMPTY_TURN_IDS = /* @__PURE__ */ new Set();
		const EMPTY_RECORD_IDS = /* @__PURE__ */ new Set();
		const SEARCH_INDEX_THROTTLE_MS = 3e3;
		function lastCellIndex(turns) {
			let last = 0;
			for (const turn of turns) for (const group of turn.groups) for (const cell of group.cells) last = Math.max(last, cell.index);
			return last;
		}
		function timelineBlock(block) {
			switch (block.kind) {
				case "text": return {
					kind: "text",
					text: ""
				};
				case "reasoning": return {
					kind: "reasoning",
					text: ""
				};
				case "image": return block;
				case "tool-call": return {
					kind: "tool-call",
					callId: block.callId,
					name: block.name,
					argsRaw: ""
				};
				case "other": return {
					kind: "other",
					block: null
				};
			}
		}
		function partialStructureSignature(partial) {
			if (partial === null) return "";
			return partial.blocks.map((block) => block.kind === "tool-call" ? `${block.kind}:${block.callId}:${block.name}` : block.kind).join("\0");
		}
		function requestUsage(value) {
			const usage = value;
			if (usage === void 0) return void 0;
			return {
				...usage.inputTokens === void 0 ? {} : { input: usage.inputTokens },
				...usage.cacheReadTokens === void 0 ? {} : { cacheRead: usage.cacheReadTokens },
				...usage.cacheWriteTokens === void 0 ? {} : { cacheWrite: usage.cacheWriteTokens },
				...usage.outputTokens === void 0 ? {} : { output: usage.outputTokens },
				...usage.reasoningTokens === void 0 ? {} : { reasoning: usage.reasoningTokens }
			};
		}
		function addUsage(total, usage) {
			if (usage === void 0) return total;
			return {
				...total?.input === void 0 && usage.input === void 0 ? {} : { input: (total?.input ?? 0) + (usage.input ?? 0) },
				...total?.cacheRead === void 0 && usage.cacheRead === void 0 ? {} : { cacheRead: (total?.cacheRead ?? 0) + (usage.cacheRead ?? 0) },
				...total?.cacheWrite === void 0 && usage.cacheWrite === void 0 ? {} : { cacheWrite: (total?.cacheWrite ?? 0) + (usage.cacheWrite ?? 0) },
				...total?.output === void 0 && usage.output === void 0 ? {} : { output: (total?.output ?? 0) + (usage.output ?? 0) },
				...total?.reasoning === void 0 && usage.reasoning === void 0 ? {} : { reasoning: (total?.reasoning ?? 0) + (usage.reasoning ?? 0) }
			};
		}
		function TrajectoryView({ useSession, useDuration, loadOlder, setActualDuration, inspect, onInspectDone, t }) {
			const [collapsedTurns, setCollapsedTurns] = (0, react.useState)(EMPTY_TURN_IDS);
			const [collapsedAssistants, setCollapsedAssistants] = (0, react.useState)(EMPTY_RECORD_IDS);
			const [timelineSelection, setTimelineSelection] = (0, react.useState)(null);
			const actualDuration = useDuration((value) => value);
			const [actualTime, setActualTime] = (0, react.useState)(false);
			const [searchQuery, setSearchQuery] = (0, react.useState)("");
			const [searchIndex] = (0, react.useState)(() => new TrajectorySearchIndex());
			const [searchIndexRevision, setSearchIndexRevision] = (0, react.useState)(0);
			const searchIndexTimer = (0, react.useRef)(null);
			const searchIndexInitialized = (0, react.useRef)(false);
			const [selectedTimelineIndex, setSelectedTimelineIndex] = (0, react.useState)(null);
			const [timelineRecordSelection, setTimelineRecordSelection] = (0, react.useState)(null);
			const [timelineRecordFocus, setTimelineRecordFocus] = (0, react.useState)(null);
			const inspection = useSession((snapshot) => snapshot.views.get("trajectory") ?? EMPTY_TRAJECTORY_SNAPSHOT);
			const historyLoading = useSession((snapshot) => snapshot.openState === "loading");
			const olderHistoryLoading = useSession((snapshot) => snapshot.loadingOlder);
			const hasOlderHistory = useSession((snapshot) => snapshot.hasMore);
			const nodes = inspection.eventNodes;
			const eventLocations = inspection.eventLocations;
			const historyBaseSeq = nodes[0]?.seq ?? 0;
			const partial = inspection.partial;
			const runningCalls = inspection.runningCalls;
			const requests = inspection.requests;
			const callSchemas = inspection.callSchemas;
			const requestNumbers = (0, react.useMemo)(() => {
				const assistantsByStep = /* @__PURE__ */ new Map();
				for (const node of nodes) {
					if (node.kind !== "assistant" || node.step <= 0) continue;
					assistantsByStep.set(`${node.turn}\u0000${node.step}`, node);
				}
				const requestsByStep = new Map(requests.filter((request) => request.purpose === "assistant").map((request) => [`${request.turn}\u0000${request.step}`, request]));
				const orderedRequests = [...requests.map((request) => ({
					seq: request.startSeq,
					request,
					node: request.purpose === "assistant" ? assistantsByStep.get(`${request.turn}\u0000${request.step}`) : void 0
				})), ...[...assistantsByStep.entries()].flatMap(([key, node]) => requestsByStep.has(key) ? [] : [{
					seq: node.seq,
					request: void 0,
					node
				}])].sort((left, right) => left.seq - right.seq);
				const numbered = [];
				let cumulativeUsage;
				for (const [index, entry] of orderedRequests.entries()) {
					const usage = requestUsage(entry.request?.usage ?? entry.node?.usage);
					cumulativeUsage = addUsage(cumulativeUsage, usage);
					if (entry.request?.purpose !== "compaction") {
						const request = entry.request;
						const node = entry.node;
						const turn = request?.turn ?? node?.turn;
						const step = request?.step ?? node?.step;
						if (turn === void 0 || step === void 0) continue;
						const provider = request?.provenance?.provider ?? node?.provenance?.provider;
						const model = request?.provenance?.model ?? node?.provenance?.model;
						const requestConfig = request?.requestConfig ?? node?.requestConfig;
						numbered.push({
							seq: entry.seq,
							turn,
							step,
							group: `Step ${step}`,
							number: index + 1,
							...request?.status === void 0 ? {} : { status: request.status },
							...request?.startedAt === void 0 ? {} : { startedAt: request.startedAt },
							...request?.completedAt === void 0 ? {} : { completedAt: request.completedAt },
							...request?.error === void 0 ? {} : { error: request.error },
							...request?.resultSeq === void 0 ? {} : { resultSeq: request.resultSeq },
							...request?.retry === void 0 ? {} : { retry: request.retry },
							...request?.maxRetries === void 0 ? {} : { maxRetries: request.maxRetries },
							...request?.retryDelayMs === void 0 ? {} : { retryDelayMs: request.retryDelayMs },
							...provider === void 0 ? {} : { provider },
							...model === void 0 ? {} : { model },
							...requestConfig === void 0 ? {} : { requestConfig },
							...usage === void 0 ? {} : { usage },
							...cumulativeUsage === void 0 ? {} : { cumulativeUsage }
						});
						continue;
					}
					const request = entry.request;
					numbered.push({
						seq: request.startSeq,
						turn: request.turn,
						step: 0,
						group: `Compaction ${request.startSeq}`,
						number: index + 1,
						purpose: "compaction",
						status: request.status,
						startedAt: request.startedAt,
						completedAt: request.completedAt,
						...request.error === void 0 ? {} : { error: request.error },
						resultSeq: request.startSeq,
						...request.provenance?.provider === void 0 ? {} : { provider: request.provenance.provider },
						...request.provenance?.model === void 0 ? {} : { model: request.provenance.model },
						...request.requestConfig === void 0 ? {} : { requestConfig: request.requestConfig },
						...usage === void 0 ? {} : { usage },
						...cumulativeUsage === void 0 ? {} : { cumulativeUsage }
					});
				}
				return numbered;
			}, [nodes, requests]);
			const partialTurn = partial?.turn ?? null;
			const partialStep = partial?.step ?? null;
			const finalized = (0, react.useMemo)(() => {
				const turns = deriveTrajectoryLayout({
					nodes,
					eventLocations,
					partial: partialTurn === null || partialStep === null ? null : {
						turn: partialTurn,
						step: partialStep,
						blocks: []
					},
					runningCalls,
					requests,
					callSchemas
				});
				return {
					turns,
					lastIndex: lastCellIndex(turns)
				};
			}, [
				nodes,
				eventLocations,
				partialTurn,
				partialStep,
				runningCalls,
				requests,
				callSchemas
			]);
			const timelinePartial = (0, react.useMemo)(() => partial === null ? null : {
				turn: partial.turn,
				step: partial.step,
				blocks: partial.blocks.map((block) => timelineBlock(block))
			}, [
				partialStep,
				partialTurn,
				partialStructureSignature(partial)
			]);
			const timelineTurns = (0, react.useMemo)(() => appendTrajectoryPartialLayout(finalized.turns, timelinePartial, finalized.lastIndex), [finalized, timelinePartial]);
			const timelineMode = actualDuration ? actualTime ? "actual" : "duration" : actualTime ? "time" : "sequence";
			const partialSearchTurns = (0, react.useMemo)(() => appendTrajectoryPartialLayout([], partial, finalized.lastIndex), [finalized.lastIndex, partial]);
			const searchLayouts = (0, react.useMemo)(() => [finalized.turns, partialSearchTurns], [finalized, partialSearchTurns]);
			const latestSearchLayouts = (0, react.useRef)(searchLayouts);
			latestSearchLayouts.current = searchLayouts;
			(0, react.useEffect)(() => {
				if (!searchIndexInitialized.current) {
					searchIndexInitialized.current = true;
					if (searchIndex.update(searchLayouts)) setSearchIndexRevision((revision) => revision + 1);
					return;
				}
				if (searchIndexTimer.current !== null) return;
				searchIndexTimer.current = setTimeout(() => {
					searchIndexTimer.current = null;
					if (searchIndex.update(latestSearchLayouts.current)) setSearchIndexRevision((revision) => revision + 1);
				}, SEARCH_INDEX_THROTTLE_MS);
			}, [searchIndex, searchLayouts]);
			(0, react.useEffect)(() => () => {
				if (searchIndexTimer.current !== null) clearTimeout(searchIndexTimer.current);
			}, []);
			const streamingCells = (0, react.useMemo)(() => partialSearchTurns.flatMap((turn) => turn.groups.flatMap((group) => group.cells)), [partialSearchTurns]);
			const searchMatchRecordIds = (0, react.useMemo)(() => searchIndex.search(searchQuery), [
				searchIndex,
				searchIndexRevision,
				searchQuery
			]);
			const searchMatchIndexes = (0, react.useMemo)(() => {
				if (searchMatchRecordIds === null) return null;
				const indexes = /* @__PURE__ */ new Set();
				for (const turns of searchLayouts) for (const turn of turns) for (const group of turn.groups) for (const cell of group.cells) if (searchMatchRecordIds.has(trajectoryRecordId(cell))) indexes.add(cell.index);
				return indexes;
			}, [searchLayouts, searchMatchRecordIds]);
			const timelineRange = timelineSelection;
			const timelineFocusIndexes = (0, react.useMemo)(() => timelineRange === null ? null : trajectoryTimelineFocusIndexes(timelineTurns, timelineRange, timelineMode), [
				timelineMode,
				timelineRange,
				timelineTurns
			]);
			const handleRecordSelect = (0, react.useCallback)((index) => {
				if (timelineFocusIndexes !== null && !timelineFocusIndexes.has(index)) setTimelineSelection(null);
			}, [timelineFocusIndexes]);
			const handleTimelineRangeChange = (0, react.useCallback)((range) => {
				setTimelineSelection(range);
			}, []);
			const handleTimelineRecordSelect = (0, react.useCallback)((index) => {
				setTimelineSelection(null);
				setTimelineRecordSelection({ index });
				setSelectedTimelineIndex(index);
			}, []);
			const handleTimelineRecordFocus = (0, react.useCallback)((index) => {
				setTimelineRecordFocus({ index });
			}, []);
			const collapsibleTurnIds = (0, react.useMemo)(() => timelineTurns.filter((turn) => turn.turn !== null && turn.groups.reduce((count, group) => count + group.cells.filter((cell) => cell.requestOnly !== true && cell.kind !== "system").length, 0) > 1).flatMap((turn) => turn.turn === null ? [] : [turn.turn]), [timelineTurns]);
			const allTurnsCollapsed = collapsibleTurnIds.length > 0 && collapsibleTurnIds.every((turn) => collapsedTurns.has(turn));
			const collapsibleAssistantIds = (0, react.useMemo)(() => {
				const ids = [];
				for (const turn of timelineTurns) {
					const cells = turn.groups.flatMap((group) => group.cells);
					for (let i = 0; i < cells.length; i++) {
						const cell = cells[i];
						if (cell?.kind !== "message") continue;
						const next = cells[i + 1];
						if (next?.kind === "tool" || next?.kind === "subtool") ids.push(trajectoryRecordId(cell));
					}
				}
				return ids;
			}, [timelineTurns]);
			const allAssistantsCollapsed = collapsibleAssistantIds.length > 0 && collapsibleAssistantIds.every((index) => collapsedAssistants.has(index));
			const toggleTurn = (turn) => {
				setCollapsedTurns((current) => {
					const collapsed = new Set(current);
					if (collapsed.has(turn)) collapsed.delete(turn);
					else collapsed.add(turn);
					return collapsed;
				});
			};
			const toggleAllTurns = () => {
				setCollapsedTurns((current) => {
					const collapsed = new Set(current);
					if (allTurnsCollapsed) for (const turn of collapsibleTurnIds) collapsed.delete(turn);
					else for (const turn of collapsibleTurnIds) collapsed.add(turn);
					return collapsed;
				});
			};
			const toggleAssistant = (id) => {
				setCollapsedAssistants((current) => {
					const collapsed = new Set(current);
					if (collapsed.has(id)) collapsed.delete(id);
					else collapsed.add(id);
					return collapsed;
				});
			};
			const toggleAllAssistants = () => {
				setCollapsedAssistants((current) => {
					const collapsed = new Set(current);
					if (allAssistantsCollapsed) for (const index of collapsibleAssistantIds) collapsed.delete(index);
					else for (const index of collapsibleAssistantIds) collapsed.add(index);
					return collapsed;
				});
			};
			const loadEarlierHistory = (0, react.useCallback)(() => {
				return loadOlder();
			}, [loadOlder]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: views_module_css_default.root,
				"data-conversation-composer-overlay": "",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrajectoryToolbar, {
						actualDuration,
						onActualDurationChange: (nextActualDuration) => {
							setActualDuration(nextActualDuration);
							setTimelineSelection(null);
						},
						actualTime,
						onActualTimeChange: (nextActualTime) => {
							setActualTime(nextActualTime);
							setTimelineSelection(null);
						},
						allTurnsCollapsed,
						onToggleAllTurns: toggleAllTurns,
						allAssistantsCollapsed,
						onToggleAllAssistants: toggleAllAssistants,
						searchQuery,
						onSearchQueryChange: setSearchQuery,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrajectoryTimeline, {
						turns: timelineTurns,
						mode: timelineMode,
						range: timelineRange,
						hasEarlierRecords: hasOlderHistory,
						onLoadEarlier: loadEarlierHistory,
						selectedIndex: selectedTimelineIndex,
						searchMatchIndexes,
						onRangeChange: handleTimelineRangeChange,
						onRecordSelect: handleTimelineRecordSelect,
						onRecordFocus: handleTimelineRecordFocus
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: views_module_css_default.ledger,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrajectoryTable, {
							requestNumbers,
							turns: timelineTurns,
							streamingCells,
							timelineFocusIndexes,
							searchMatchIndexes,
							onSelectedIndexChange: setSelectedTimelineIndex,
							onRecordSelect: handleRecordSelect,
							recordSelection: timelineRecordSelection,
							recordFocus: timelineRecordFocus,
							historyLoading,
							olderHistoryLoading,
							historyStartSeq: historyBaseSeq,
							hasOlderRecords: hasOlderHistory,
							onLoadOlder: loadEarlierHistory,
							onClearSelection: () => {
								setTimelineSelection(null);
							},
							collapsedTurns,
							onToggleTurn: toggleTurn,
							collapsedAssistants,
							onToggleAssistant: toggleAssistant,
							inspectCallId: inspect?.callId ?? null,
							onInspectApplied: onInspectDone
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/index.ts
		/** Required services: the conversation slot, registries, ordinary Session paging, and the locale service. */
		const inject = [
			"slots",
			"conversationEvents",
			"conversationViews",
			"sessions",
			"locale"
		];
		/**
		* Client plugin body: register the trajectory view tab. The registration
		* rides the slot service's effect wrapper, so plugin unload removes the tab.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "ui-trajectory: dictionaries");
			const t = ctx.locale.bind(NS);
			const duration = createTrajectoryDurationStore();
			registerTrajectoryMessageDefinitions(ctx);
			registerTrajectoryRequestHeaderDefinition(ctx);
			registerTrajectoryAssistantDefinition(ctx);
			registerTrajectoryToolDefinition(ctx);
			registerTrajectoryCompactionDefinitions(ctx);
			registerTrajectoryConversationView(ctx);
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "trajectory",
				order: 10,
				locale: NS,
				label: () => t("view.trajectory"),
				inject: (sessionId) => {
					const session = ctx.sessions.binding(sessionId)?.session;
					if (session === void 0) throw new Error(`ui-trajectory: session "${sessionId}" is unavailable`);
					return {
						hooks: { duration },
						loadOlder: async () => {
							const before = session.getSnapshot().views.get("trajectory");
							await session.loadOlder();
							return session.getSnapshot().views.get("trajectory") !== before;
						},
						setActualDuration: (value) => {
							duration.set(value);
						}
					};
				}
			}, TrajectoryView));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
      module.exports.TrajectoryView = TrajectoryView;
      return module.exports;
    })(require);
  } catch (err) {
    __bsrTrajectoryModule = null;
  }
  return __bsrTrajectoryModule;
}


		// ============================================================
		// 本地基础工具：样式注入 / 定时器 / 宿主 HTTP 调用
		// （浏览器半在受限环境运行，不直接使用 document 之外的全局 API）
		// ============================================================
		const styleTags = [];
		// 注入一段 <style>；插件卸载时自动移除所有注入的样式
		function insertStyle(css) {
			if (typeof document === "undefined") return () => {};
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-basic-right-sidebar";
			tag.textContent = css;
			document.head.append(tag);
			styleTags.push(tag);
			return () => {
				const i = styleTags.indexOf(tag);
				if (i !== -1) styleTags.splice(i, 1);
				tag.remove();
			};
		}
		// 定时器封装：返回清理函数，插件卸载时统一调用
		function interval(fn, ms) {
			const id = setInterval(fn, ms);
			return () => clearInterval(id);
		}
		function timeout(fn, ms) {
			const id = setTimeout(fn, ms);
			return () => clearTimeout(id);
		}
		// 调用宿主（index.js）提供的 HTTP 数据接口。当前用到的接口：
		//   /basrs/session-log-stats   会话日志统计
		//   /basrs/todos-last          最后写入的任务快照
		// 后台任务列表不走这里：直接读会话快照（jobsBySession），与原生顶栏同源同形。
		function callHost(method, args) {
			const path = method === "basrs-session-log-stats" ? "/basrs/session-log-stats"
				: method === "basrs-todos-last" ? "/basrs/todos-last"
				: "/basrs/unknown";
			const q = args && typeof args.sessionId === "string"
				? "?sessionId=" + encodeURIComponent(args.sessionId) : "";
			return fetch(path + q).then((r) => {
				if (!r.ok) {
					return r.text().then((t) => { throw new Error(t || ("HTTP " + r.status)); });
				}
				return r.json();
			});
		}

module.exports = {
  name: 'Basic Right Sidebar',
  apply(ctx) {
    ctx.effect(() => () => { for (const tag of styleTags.splice(0)) tag.remove() }, 'basrs: styles')
    const slots = ctx.get('slots')
    if (slots === undefined) return
    const layout = ctx.get('layout')
    // ============ 插件设置（自定义持久化端点 /bsrs-settings） ============
    // 官方 settings 线（settingsScope）对命名空间有硬编码白名单（apiproxy 的
    // WEB_SETTINGS_NAMESPACES + 产品列表 + llm 可配置 provider），dsh-basic-right-sidebar 不在其中：
    // describe 永远看不到、mutate 一律 settings-not-exposed 拒绝——无论 host 注册得多正确。
    // 因此插件自带持久化：host 半提供 GET/POST /bsrs-settings，
    // 读写 $DSH_HOME/plugins/dsh-basic-right-sidebar/settings.json，客户端 fetch 读写，零 DSH 源码补丁。
    // 字段：defaultOpen / hideHeaderExtras（总开关）/ hideLog·hideMode·hideSubagents·hideJobs·hideTabs（可选隐藏项，默认勾选）/ showBreadcrumb
    // 设置实质化：① hideHeaderExtras 为总开关，每项隐藏 = 总开关 ON 且 该项勾选（CSS 双类组合选择器）；
    // ② defaultOpen → 初始/持久值载入后展开右侧栏，且「关闭→开启」切换时立即展开（openDetails 幂等，手动收起不被打断）；
    // ③ showBreadcrumb → 控制顶栏工作区/会话面包屑是否渲染（关闭后恢复原生顶栏）
    let bsrSettingsState = {
      defaultOpen: true,
      hideHeaderExtras: true,
      hideLog: true, hideMode: true, hideSubagents: true, hideJobs: true, hideTabs: true,
      showBreadcrumb: true,
    }
    const bsrSettingsListeners = new Set()
    function bsrNotifySettings() {
      for (const fn of [...bsrSettingsListeners]) { try { fn() } catch { /* ignore */ } }
    }
    // 设置桥接 → 子插件 dsh-better-session-title：
    // ① 全局快照 window.__BASRS_SETTINGS__（子插件加载时同步读取初始值）；
    // ② 'basrs:settings' CustomEvent（子插件实时订阅 showBreadcrumb 变化）。
    // 子插件未加载时静默跳过（standalone 运行不受影响）。
    function bsrPublishSettingsBridge() {
      try {
        globalThis.__BASRS_SETTINGS__ = bsrSettingsState
        window.dispatchEvent(new CustomEvent('basrs:settings', { detail: bsrSettingsState }))
      } catch { /* ignore */ }
    }
    // 五项可选隐藏项的 html 类名（与 CSS 双类选择器配对）
    const BSR_HIDE_ITEM_CLASSES = [
      ['hideLog', 'bsr-hide-log'],
      ['hideMode', 'bsr-hide-mode'],
      ['hideSubagents', 'bsr-hide-subagents'],
      ['hideJobs', 'bsr-hide-jobs'],
      ['hideTabs', 'bsr-hide-tabs'],
    ]
    function bsrApplySettings(value, isInit) {
      const prev = bsrSettingsState
      if (value && typeof value === 'object') {
        bsrSettingsState = {
          defaultOpen: value.defaultOpen !== false,
          hideHeaderExtras: value.hideHeaderExtras !== false,
          hideLog: value.hideLog !== false,
          hideMode: value.hideMode !== false,
          hideSubagents: value.hideSubagents !== false,
          hideJobs: value.hideJobs !== false,
          hideTabs: value.hideTabs !== false,
          showBreadcrumb: value.showBreadcrumb !== false,
        }
      }
      try {
        if (typeof document !== 'undefined') {
          const el = document.documentElement
          el.classList.toggle('bsr-hide-header-extras', bsrSettingsState.hideHeaderExtras)
          for (const [key, cls] of BSR_HIDE_ITEM_CLASSES) {
            el.classList.toggle(cls, bsrSettingsState[key] === true)
          }
        }
      } catch { /* ignore */ }
      // defaultOpen：初始（isInit）或 关闭→开启 切换时展开右侧栏
      if (bsrSettingsState.defaultOpen && (isInit === true || prev.defaultOpen === false)) {
        try {
          if (layout !== undefined && layout !== null && typeof layout.openDetails === 'function') layout.openDetails()
          if (isInit === true) {
            // 延迟兜底：防布局 store 初始化竞态（布局让步链可能 300ms 后才就绪）
            const retryTimer = timeout(() => { try { if (layout) layout.openDetails() } catch { /* ignore */ } }, 300)
            ctx.effect(() => retryTimer, 'basrs: default-open details retry')
          }
        } catch { /* ignore */ }
      }
      bsrPublishSettingsBridge()
      bsrNotifySettings()
    }
    // 异步加载持久化设置；端点缺失（如宿主尚未挂载路由）时保持默认值
    async function bsrLoadSettings() {
      try {
        const r = await fetch(window.location.origin + '/bsrs-settings')
        if (r.ok) {
          const j = await r.json()
          if (j && typeof j === 'object') {
            bsrSettingsState = {
              defaultOpen: j.defaultOpen !== false,
              hideHeaderExtras: j.hideHeaderExtras !== false,
              hideLog: j.hideLog !== false,
              hideMode: j.hideMode !== false,
              hideSubagents: j.hideSubagents !== false,
              hideJobs: j.hideJobs !== false,
              hideTabs: j.hideTabs !== false,
              showBreadcrumb: j.showBreadcrumb !== false,
            }
          }
        }
      } catch { /* 默认值 */ }
      bsrApplySettings(null, true)
    }
    // 保存当前状态（乐观写入；失败抛错，由调用方回滚状态）
    async function bsrSaveSettings() {
      const r = await fetch(window.location.origin + '/bsrs-settings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(bsrSettingsState),
      })
      if (!r.ok) throw new Error('basrs settings save failed')
      return r.json()
    }
    // 设置开关（行内用）：乐观更新状态 → 立即生效 → 保存；失败回滚并抛出
    function bsrSetSetting(key, v) {
      const prev = bsrSettingsState
      bsrSettingsState = { ...prev, [key]: v === true }
      bsrApplySettings(null)
      return bsrSaveSettings().catch((err) => {
        bsrSettingsState = prev
        bsrApplySettings(null)
        throw err
      })
    }
    // 立即发布一次默认设置（持久化加载完成前子插件即可读到一致默认值）
    bsrPublishSettingsBridge()
    bsrLoadSettings()
    const workspaces = ctx.get('workspaces')
    const sessions = ctx.get('sessions')
    // 目标操作（暂停/恢复/编辑/清除）：client Remote API（ui-goal 同款）。
    // 用 ctx.get('remote.goals') 按服务名直接获取子服务（可选访问，不触发属性 Guard）；
    // 服务缺失时保持 null，操作按钮不渲染，插件其余功能不受影响
    let goalsRemote = null
    try {
      const svc = ctx.get('remote.goals')
      if (svc !== undefined && svc !== null) goalsRemote = svc
    } catch { goalsRemote = null }
    // 定时器：使用上方本地 interval/timeout 封装（随插件卸载自动清理）
    const locale = ctx.get('locale')
    // 轨迹视图的「时长偏好」订阅源：简单的本地状态（原生轨迹视图同款形状），
    // 供内嵌轨迹模块读取（useDuration）；切换偏好时通过 durationState 通知重渲染。
    const durationState = { value: false, listeners: new Set() }
    const useDuration = (selector) => {
      const v = React.useSyncExternalStore(
        (fn) => { durationState.listeners.add(fn); return () => durationState.listeners.delete(fn) },
        () => durationState.value,
      )
      return selector(v)
    }
    const localeT = locale !== undefined
      ? locale.bind('trajectory')
      : (key) => String(key)

    // ============ 插件字典（zh/en，跟随 DSH 语言切换） ============
    const BSR_ZH = {
      'menu.function': '功能区', 'menu.session': '会话管理',
      'panel.overview': '概览', 'panel.trajectory': '轨迹',
      'section.planGoal': '计划与目标', 'section.todos': '任务列表', 'section.subagents': '子代理', 'section.jobs': '后台任务',
      'empty.todos': '暂无任务', 'empty.jobs': '暂无后台任务', 'empty.subagents': '暂无子代理', 'empty.goal': '暂无目标',
      'loading': '加载中…', 'loading.trajectory': '原生轨迹视图不可用（轨迹模块加载失败）',
      'crash.placeholder': '右侧边栏暂不可用',
      'status.running': '运行中', 'status.stopping': '正在停止', 'status.completed': '已完成', 'status.killed': '已取消', 'status.failed': '已失败',
      'job.duration.hours': '{h}小时{m}分', 'job.duration.minutes': '{m}分{s}秒', 'job.duration.seconds': '{s}秒',
      'duration.title.live': '已运行 {duration}', 'duration.title.done': '耗时 {duration}',
      'plan.none': '计划未装配', 'plan.active': '计划模式', 'plan.pending': '计划待切换', 'plan.off': '非计划模式', 'plan.status': '计划状态',
      'phase.active': '进行中', 'phase.paused': '已暂停', 'phase.blocked': '受阻', 'phase.complete': '已完成',
      'action.pause': '暂停目标', 'action.resume': '恢复目标', 'action.edit': '编辑目标', 'action.clear': '清除目标',
      'action.save': '保存目标', 'action.cancel': '取消编辑', 'objective.aria': '目标内容', 'action.failed': '目标操作失败',
      'goal.blockedReason': '受阻原因：{reason}',
      'goal.meta.rounds': '轮次 {rounds} · 上限 {cap}',
      'goal.meta.times': '创建 {created} · 更新 {updated}',
      'mode.oneShot': '一次性', 'mode.continuable': '可继续', 'activity.running': '正在运行', 'activity.inactive': '当前未运行',
      'diagnostic.corrupt': '会话记录损坏', 'diagnostic.unsupported': '子代理记录版本不受支持', 'diagnostic.unavailable': '会话记录暂不可用',
      'branch.expand': '展开 {label} 的下级子代理', 'branch.collapse': '收起 {label} 的下级子代理',
      'load.error': '无法加载子代理', 'retry': '重试',
      'duration.years': '约{years}年', 'duration.yearsMonths': '约{years}年{months}个月', 'duration.months': '约{months}个月', 'duration.monthsDays': '约{months}个月{days}天',
      'duration.days': '{days}天', 'duration.daysHours': '{days}天{hours}小时', 'duration.hours': '{hours}小时{minutes}分{seconds}秒', 'duration.minutes': '{minutes}分{seconds}秒', 'duration.seconds': '{seconds}秒',
      'meta.id': '会话 ID', 'meta.title': '标题', 'meta.mode': '会话模式', 'meta.workspace': '所属工作区', 'meta.cwd': '工作目录',
      'meta.created': '创建时间', 'meta.updated': '更新时间', 'meta.state': '状态', 'meta.blank': '空会话', 'meta.active': '已激活',
      'log.title': '会话日志', 'log.download': '下载会话日志（zip）',
      'log.user': '用户消息', 'log.assistant': '助手消息', 'log.tool': '工具调用', 'log.toolResult': '工具结果',
      'log.step': '步骤', 'log.turn': '轮数', 'log.other': '其它事件', 'log.size': '日志大小', 'log.span': '时间跨度',
      'log.unavailable': '会话日志不可用（{error}）',
      'crumb.workspaceNone': '未关联工作区', 'crumb.sessionNone': '新会话',
      'crumb.addWorkspace': '添加工作区', 'crumb.noWorkspaces': '暂无工作区', 'crumb.newSession': '新建会话', 'crumb.noSessions': '当前工作区暂无会话',
      'crumb.rename': '重命名', 'crumb.remove': '删除工作区', 'crumb.fork': '分支', 'crumb.archive': '归档会话',
      'crumb.renameWorkspace': '重命名工作区', 'crumb.renameSession': '重命名会话',
      'sidebar.expand': '展开右侧栏', 'sidebar.collapse': '收起右侧栏', 'sidebar.fullscreen': '全屏', 'sidebar.exitFullscreen': '退出全屏',
      'rel.justNow': '刚刚', 'rel.minutes': '{n}分钟', 'rel.hours': '{n}小时', 'rel.days': '{n}天', 'rel.months': '{n}个月', 'rel.years': '{n}年',
      'config.title': 'Basic Right Sidebar',
      'config.sub': 'Basic Right Sidebar · v1.0.0 —— 为 DeepSeek Harness 打造的右侧边栏插件：功能区/会话管理双栏导航、顶栏工作区/会话面包屑、会话概览与日志、原生轨迹视图，顶栏整理与侧栏行为均可配置。',
      'config.expandAll': '展开全部子配置', 'config.collapseAll': '收起全部子配置',
      'config.about': '插件说明', 'config.icons': '图标库', 'config.components': '可复用组件库',
      'config.aboutP1': '「Basic Right Sidebar」为 DSH 会话界面增加一个功能完整的右侧栏：顶部两级菜单（功能区 / 会话管理）切换面板；顶栏提供工作区/会话面包屑、侧栏展开收起与全屏。',
      'config.aboutP2': '「轨迹」面板直接复用 DSH 官方轨迹视图：与原生界面完全一致，且不需要改动任何系统源码。',
      'config.li1': '功能区/概览：计划与目标、任务列表、子代理、后台任务一目了然',
      'config.li2': '功能区/轨迹：与 DSH 原生完全一致的轨迹视图',
      'config.li3': '会话管理/概览：会话信息、会话日志统计与日志下载（zip）',
      'config.li4': '内置基础库：通用图标库与可复用组件库随插件自带，开箱即用',
      'config.customNote': '注：本配置界面（插件说明、图标库、组件库、设置）均由插件自绘，采用非原生样式，刻意与 DSH 原生插件配置界面区分，避免混淆。',
      'config.iconsNative': '原生图标（{n}）：优先使用 DSH 原生图标，视觉与系统一致',
      'config.iconsCustom': '自定义图标（{n}）：原生无对应时使用，风格对齐系统',
      'config.iconsNote': '说明：本清单包含插件当前使用的图标，以及供二次开发参考的常用图标；新增图标按图标库头部规则注册。',
      'config.compTitle': '可复用组件库',
      'config.comp.0': '通用分区卡片：图标 + 标题 + 计数 + 更新时间 + 折叠头部 + 内容区',
      'config.comp.1': '原生风格下拉菜单（自动避让视口边缘）',
      'config.comp.2': '状态标签（运行中 / 已结束 / 错误）',
      'config.comp.3': '任务列表项（复刻 DSH 原生任务三态图标）',
      'config.comp.4': '任务状态归一化（pending / in_progress / completed）',
      'config.comp.5': '时间格式化（与原生相对时间规则一致）',
      'config.comp.6': '组件样式（.bsr-section / .bsr-menu / .bsr-tag / .bsr-todo 等，随库注入）',
      'config.comp.7': '状态圆点（对齐原生：外圈浅色 + 内芯实色，四态着色）',
      'config.comp.8': '自绘数据驱动下拉列表（fixed 定位 + 视口避让 / click 外部关闭 / 行内 meta + 悬浮更多按钮；吸收自 dsh-better-session-title）',
      'menu.more': '更多',
      'config.iconNative': '原生图标', 'config.iconCustom': '自定义图标',
      'slot.breadcrumb': '工作区/会话', 'slot.toggle': '侧栏开关',
      'config.setting': '设置',
      'config.setting.defaultOpen': '默认展开右侧边栏',
      'config.setting.defaultOpen.desc': '启动后自动展开右侧栏；手动收起不会被重新打断',
      'config.setting.hideExtras': '隐藏会话顶栏重复部分',
      'config.setting.hideExtras.desc': '开启后，可按下方列表勾选要隐藏的重复元素',
      'config.setting.hideItems': '可选隐藏项',
      'config.setting.hideItem.log': '会话日志',
      'config.setting.hideItem.mode': '会话模式',
      'config.setting.hideItem.subagents': '子代理',
      'config.setting.hideItem.jobs': '后台任务',
      'config.setting.hideItem.tabs': '对话/轨迹 Tab 栏',
      'config.setting.showBreadcrumb': '启用会话顶栏工作区/会话面包屑',
      'config.setting.showBreadcrumb.desc': '在会话顶栏左侧显示 工作区/会话 面包屑（由子插件 dsh-better-session-title 提供）；关闭后恢复原生顶栏',
      'config.setting.failed': '保存失败：设置未生效',
      'preset.standard': '标准模式', 'preset.code': 'PTC 模式', 'preset.minimal': '极简模式', 'preset.cordis': '创造模式',
    }
    const BSR_EN = {
      'menu.function': 'Functions', 'menu.session': 'Sessions',
      'panel.overview': 'Overview', 'panel.trajectory': 'Trajectory',
      'section.planGoal': 'Plan & Goal', 'section.todos': 'Tasks', 'section.subagents': 'Subagents', 'section.jobs': 'Background Jobs',
      'empty.todos': 'No tasks', 'empty.jobs': 'No background jobs', 'empty.subagents': 'No subagents', 'empty.goal': 'No goal',
      'loading': 'Loading…', 'loading.trajectory': 'Trajectory view unavailable (module failed to load)',
      'crash.placeholder': 'Right sidebar unavailable',
      'status.running': 'running', 'status.stopping': 'stopping', 'status.completed': 'completed', 'status.killed': 'cancelled', 'status.failed': 'failed',
      'job.duration.hours': '{h}h {m}m', 'job.duration.minutes': '{m}m {s}s', 'job.duration.seconds': '{s}s',
      'duration.title.live': 'Running for {duration}', 'duration.title.done': 'Took {duration}',
      'plan.none': 'No plan', 'plan.active': 'Plan mode', 'plan.pending': 'Plan pending', 'plan.off': 'Not plan mode', 'plan.status': 'Plan status',
      'phase.active': 'Active', 'phase.paused': 'Paused', 'phase.blocked': 'Blocked', 'phase.complete': 'Complete',
      'action.pause': 'Pause goal', 'action.resume': 'Resume goal', 'action.edit': 'Edit goal', 'action.clear': 'Clear goal',
      'action.save': 'Save goal', 'action.cancel': 'Cancel edit', 'objective.aria': 'Goal objective', 'action.failed': 'Goal action failed',
      'goal.blockedReason': 'Blocked: {reason}',
      'goal.meta.rounds': 'Round {rounds} · Cap {cap}',
      'goal.meta.times': 'Created {created} · Updated {updated}',
      'mode.oneShot': 'one-shot', 'mode.continuable': 'continuable', 'activity.running': 'running', 'activity.inactive': 'not running',
      'diagnostic.corrupt': 'corrupted session record', 'diagnostic.unsupported': 'unsupported subagent record version', 'diagnostic.unavailable': 'session record unavailable',
      'branch.expand': 'Expand {label} descendants', 'branch.collapse': 'Collapse {label} descendants',
      'load.error': 'Unable to load subagents', 'retry': 'Retry',
      'duration.years': '~{years}y', 'duration.yearsMonths': '~{years}y {months}mo', 'duration.months': '~{months}mo', 'duration.monthsDays': '~{months}mo {days}d',
      'duration.days': '{days}d', 'duration.daysHours': '{days}d {hours}h', 'duration.hours': '{hours}h {minutes}m {seconds}s', 'duration.minutes': '{minutes}m {seconds}s', 'duration.seconds': '{seconds}s',
      'meta.id': 'Session ID', 'meta.title': 'Title', 'meta.mode': 'Mode', 'meta.workspace': 'Workspace', 'meta.cwd': 'Working directory',
      'meta.created': 'Created', 'meta.updated': 'Updated', 'meta.state': 'State', 'meta.blank': 'Blank session', 'meta.active': 'Active',
      'log.title': 'Session log', 'log.download': 'Download session log (zip)',
      'log.user': 'User messages', 'log.assistant': 'Assistant messages', 'log.tool': 'Tool calls', 'log.toolResult': 'Tool results',
      'log.step': 'Steps', 'log.turn': 'Turns', 'log.other': 'Other events', 'log.size': 'Log size', 'log.span': 'Time span',
      'log.unavailable': 'Session log unavailable ({error})',
      'crumb.workspaceNone': 'No workspace', 'crumb.sessionNone': 'New session',
      'crumb.addWorkspace': 'Add workspace', 'crumb.noWorkspaces': 'No workspaces', 'crumb.newSession': 'New session', 'crumb.noSessions': 'No sessions in this workspace',
      'crumb.rename': 'Rename', 'crumb.remove': 'Delete workspace', 'crumb.fork': 'Fork', 'crumb.archive': 'Archive session',
      'crumb.renameWorkspace': 'Rename workspace', 'crumb.renameSession': 'Rename session',
      'sidebar.expand': 'Open right sidebar', 'sidebar.collapse': 'Collapse right sidebar', 'sidebar.fullscreen': 'Fullscreen', 'sidebar.exitFullscreen': 'Exit fullscreen',
      'rel.justNow': 'just now', 'rel.minutes': '{n}m', 'rel.hours': '{n}h', 'rel.days': '{n}d', 'rel.months': '{n}mo', 'rel.years': '{n}y',
      'config.title': 'Basic Right Sidebar',
      'config.sub': 'Basic Right Sidebar · v1.0.0 — a right sidebar plugin for DeepSeek Harness: two-level navigation (Functions / Sessions), workspace/session breadcrumb, session overview and logs, native trajectory view, and configurable topbar decluttering and sidebar behavior.',
      'config.expandAll': 'Expand all sections', 'config.collapseAll': 'Collapse all sections',
      'config.about': 'About', 'config.icons': 'Icon Library', 'config.components': 'Component Library',
      'config.aboutP1': 'The Basic Right Sidebar adds a full-featured right column to DSH sessions: a two-level header menu (Functions / Sessions) switches panels, and the topbar offers a workspace/session breadcrumb plus sidebar expand/collapse and fullscreen.',
      'config.aboutP2': 'The Trajectory panel reuses the official DSH trajectory view directly: pixel-identical with the native UI, with no system source changes required.',
      'config.li1': 'Functions/Overview: plan & goal, tasks, subagents and background jobs at a glance',
      'config.li2': 'Functions/Trajectory: the same trajectory view as native DSH',
      'config.li3': 'Sessions/Overview: session info, session log stats and log download (zip)',
      'config.li4': 'Built-in foundations: a shared icon library and reusable component library ship with the plugin, ready to use',
      'config.customNote': 'Note: this configuration UI (About, Icon Library, Component Library, Settings) is custom-drawn by the plugin with non-native styling — intentionally kept distinct from DSH native plugin settings to avoid confusion.',
      'config.iconsNative': 'Native icons ({n}): DSH native icons preferred for visual consistency',
      'config.iconsCustom': 'Custom icons ({n}): used when no native equivalent exists, styled to match',
      'config.iconsNote': 'Note: this list covers the icons the plugin uses plus common icons for reference when extending it; add new icons per the rules at the top of the icon library.',
      'config.compTitle': 'Reusable Components',
      'config.comp.0': 'Section card: icon + title + count + updated time + collapsible header + body',
      'config.comp.1': 'Native-style dropdown menus (auto edge-aware positioning)',
      'config.comp.2': 'Status tags (running / settled / error)',
      'config.comp.3': 'Task list items (mirroring DSH native task glyphs)',
      'config.comp.4': 'Task status normalization (pending / in_progress / completed)',
      'config.comp.5': 'Time formatting (consistent with native relative-time rules)',
      'config.comp.6': 'Component styles (.bsr-section / .bsr-menu / .bsr-tag / .bsr-todo etc., injected with the library)',
      'config.comp.7': 'State dot (mirroring native: light halo + solid core, four states)',
      'config.comp.8': 'Self-drawn data-driven dropdown list (fixed positioning + viewport avoidance / click-outside close / inline meta + hover more button; absorbed from dsh-better-session-title)',
      'menu.more': 'More',
      'config.iconNative': 'Native icon', 'config.iconCustom': 'Custom icon',
      'slot.breadcrumb': 'Workspace/Session', 'slot.toggle': 'Sidebar toggle',
      'config.setting': 'Settings',
      'config.setting.defaultOpen': 'Open right sidebar by default',
      'config.setting.defaultOpen.desc': 'Open the right sidebar after load; a manual collapse is never overridden',
      'config.setting.hideExtras': 'Hide duplicated session topbar elements',
      'config.setting.hideExtras.desc': 'When on, check the elements below to hide',
      'config.setting.hideItems': 'Optional hidden items',
      'config.setting.hideItem.log': 'Session log',
      'config.setting.hideItem.mode': 'Session mode',
      'config.setting.hideItem.subagents': 'Subagents',
      'config.setting.hideItem.jobs': 'Background jobs',
      'config.setting.hideItem.tabs': 'Chat/trajectory tab bar',
      'config.setting.showBreadcrumb': 'Show workspace/session breadcrumb in session topbar',
      'config.setting.showBreadcrumb.desc': 'Show the workspace/session breadcrumb on the left of the session topbar (provided by the dsh-better-session-title sub-plugin); off restores the native topbar',
      'config.setting.failed': 'Save failed: setting not applied',
      'preset.standard': 'Standard mode', 'preset.code': 'Code mode', 'preset.minimal': 'Minimal mode', 'preset.cordis': 'Creator mode',
    }
    const bsrT = (key, params) => {
      const dict = locale !== undefined ? locale.bind('basrs') : null
      if (dict !== null) {
        const text = dict(key, params)
        if (text !== key) return text
      }
      const zhText = BSR_ZH[key]
      if (zhText === undefined) return key
      if (!params) return zhText
      return zhText.replace(/\{(\w+)\}/g, (m, name) => (name in params ? String(params[name]) : m))
    }
    if (locale !== undefined) {
      try { locale.register('basrs', { zh: BSR_ZH, en: BSR_EN }) } catch { /* 已注册或服务受限 */ }
    }
    // 语言切换 → 重渲染（订阅 LocaleFace；组件树顶层调用）+ 同步崩溃占位文案（CSS 变量）
    // 设置变化 → 应用到行为 + 重渲染
    function useBsrLocale() {
      const [, force] = React.useReducer((x) => x + 1, 0)
      React.useEffect(() => {
        const sync = () => {
          try {
            if (typeof document !== 'undefined') {
              document.documentElement.style.setProperty('--bsr-crash-text', bsrT('crash.placeholder'))
            }
          } catch { /* ignore */ }
        }
        sync()
        const disposers = []
        if (locale && typeof locale.subscribe === 'function') {
          disposers.push(locale.subscribe(() => { sync(); force() }))
        }
        // 设置状态变化（加载完成 / 开关切换 / 失败回滚）→ 重渲染
        const onSettings = () => force()
        bsrSettingsListeners.add(onSettings)
        disposers.push(() => bsrSettingsListeners.delete(onSettings))
        return () => { for (const d of disposers) { try { d() } catch { /* ignore */ } } }
      }, [])
      return bsrT
    }
    // 设置开关（原生风格 toggle：32×18，on 品牌色）
    function BsrToggle({ checked, onChange }) {
      return React.createElement('button', {
        type: 'button', role: 'switch', 'aria-checked': checked === true,
        className: 'bsr-toggle' + (checked === true ? ' bsr-toggle-on' : ''),
        onClick: () => { if (onChange) onChange(!(checked === true)) },
      }, React.createElement('span', { className: 'bsr-toggle-knob' }))
    }
    // 设置行（配置卡片内）：乐观反馈——点击立即翻转（pending），onChange 返回的 Promise
    // 成功 → 权威值随 notify 重渲染并匹配 pending；失败 → 回滚 + 失败提示，杜绝「点了无反馈」
    function BsrSettingRow({ label, desc, checked, onChange }) {
      const [pending, setPending] = React.useState(null)
      const [failed, setFailed] = React.useState(false)
      React.useEffect(() => {
        if (pending !== null && checked === pending) setPending(null)
      }, [checked, pending])
      const display = pending !== null ? pending : checked
      return React.createElement('div', { className: 'bsr-cfg-row' },
        React.createElement('div', { className: 'bsr-cfg-row-text' },
          React.createElement('div', { className: 'bsr-cfg-row-label' }, label),
          desc ? React.createElement('div', { className: 'bsr-cfg-row-desc' }, desc) : null,
          failed ? React.createElement('div', { className: 'bsr-cfg-row-fail' }, bsrT('config.setting.failed')) : null,
        ),
        React.createElement(BsrToggle, {
          checked: display,
          onChange: (v) => {
            setFailed(false)
            setPending(v)
            let result
            try { result = onChange(v) } catch (err) { result = Promise.reject(err) }
            Promise.resolve(result).then(
              () => { /* 成功：checked 将随通知重渲染并匹配 pending，由上面的 effect 清除 */ },
              () => { setPending(null); setFailed(true) },
            )
          },
        }),
      )
    }
    // 可选隐藏项勾选 chip（一排多选）：点击切换选中态，选中显示 ✓（品牌色描边+勾）
    function BsrCheckChip({ label, checked, disabled, onToggle }) {
      return React.createElement('button', {
        type: 'button', role: 'checkbox', 'aria-checked': checked === true,
        disabled: disabled === true,
        className: 'bsr-cfg-chip' + (checked === true ? ' bsr-cfg-chip-on' : ''),
        onClick: () => { if (disabled !== true && onToggle) onToggle(!(checked === true)) },
      },
        checked === true ? React.createElement('span', { className: 'bsr-cfg-chip-check' }, '✓') : null,
        React.createElement('span', { className: 'bsr-cfg-chip-label' }, label),
      )
    }
    // 可选隐藏项子列表：缩进 + 左侧竖线，总开关关闭时整组置灰
    const BSR_HIDE_CHIP_ROWS = [
      ['hideLog', 'config.setting.hideItem.log'],
      ['hideMode', 'config.setting.hideItem.mode'],
      ['hideSubagents', 'config.setting.hideItem.subagents'],
      ['hideJobs', 'config.setting.hideItem.jobs'],
      ['hideTabs', 'config.setting.hideItem.tabs'],
    ]
    function BsrHideItemList() {
      return React.createElement('div', { className: 'bsr-cfg-sub' },
        React.createElement('div', { className: 'bsr-cfg-sub-title' }, bsrT('config.setting.hideItems')),
        React.createElement('div', {
          className: 'bsr-cfg-chips' + (bsrSettingsState.hideHeaderExtras ? '' : ' bsr-cfg-chips-disabled'),
        },
          BSR_HIDE_CHIP_ROWS.map(([key, labelKey]) => React.createElement(BsrCheckChip, {
            key: key,
            label: bsrT(labelKey),
            checked: bsrSettingsState[key],
            disabled: !bsrSettingsState.hideHeaderExtras,
            onToggle: (v) => bsrSetSetting(key, v),
          })),
        ),
      )
    }

    insertStyle(`.bsr-root{display:flex;flex-direction:column;height:100%;min-width:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.5;border-left:1px solid var(--dsw-alias-border-l2)}.bsr-root.bsr-fullscreen{position:fixed;inset:0;width:100vw;height:100vh;z-index:1000;border-left:none}.bsr-header{display:flex;align-items:center;gap:4px;height:60px;padding:0 10px;flex-shrink:0;position:relative}.bsr-header::after{content:'';position:absolute;right:0;bottom:1px;left:0;height:1px;background:var(--dsw-alias-border-l2);pointer-events:none}.bsr-sep{color:var(--dsw-alias-label-tertiary);font-size:12px;user-select:none}.bsr-menu{position:relative}.bsr-menu-btn{display:flex;align-items:center;gap:4px;border:none;background:transparent;border-radius:10px;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;cursor:pointer;white-space:nowrap;padding:5px 8px;min-height:32px}.bsr-menu-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-menu-btn:active{background:var(--dsw-alias-interactive-bg-active)}.bsr-menu-btn-sub{color:var(--dsw-alias-label-secondary)}.bsr-menu-btn-sub:hover{color:var(--dsw-alias-label-primary)}.bsr-spacer{flex:1}.bsr-icon-btn{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border:none;background:transparent;border-radius:10px;color:var(--dsw-alias-label-tertiary);cursor:pointer}.bsr-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.bsr-icon-btn-active{color:var(--dsw-alias-brand-primary)}.bsr-icon-btn-active:hover{color:var(--dsw-alias-brand-primary)}.bsr-body{flex:1;min-height:0;overflow-y:auto;padding:12px}.bsr-section{margin-bottom:12px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;overflow:hidden}.bsr-section-head{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;padding:9px 10px;border:none;background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer}.bsr-section-head:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-section-title{display:flex;align-items:center;gap:8px;font-weight:500;min-width:0;font-size:13px}.bsr-section-title-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-section-count{font-size:11px;color:var(--dsw-alias-label-tertiary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;flex-shrink:0}.bsr-section-body{padding:2px 10px 10px;font-size:12px;color:var(--dsw-alias-label-secondary);overflow-y:auto}.bsr-empty{padding:6px 2px;color:var(--dsw-alias-label-tertiary);font-size:12px}.bsr-row{display:flex;align-items:center;gap:6px;padding:3px 0;min-width:0}.bsr-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-muted{color:var(--dsw-alias-label-secondary)}.bsr-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px}.bsr-meta{display:flex;justify-content:space-between;gap:8px;padding:3px 0;font-size:12px}.bsr-meta-label{color:var(--dsw-alias-label-tertiary);flex-shrink:0}.bsr-meta-value{color:var(--dsw-alias-label-primary);text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-tag{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10px;font-weight:500;flex-shrink:0}.bsr-tag-running{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 15%,transparent);color:var(--dsw-alias-state-warn-primary)}.bsr-tag-settled{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 15%,transparent);color:var(--dsw-alias-state-success-primary)}.bsr-tag-error{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 15%,transparent);color:var(--dsw-alias-state-error-primary)}.bsr-hbtn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:none;background:transparent;border-radius:10px;color:var(--dsw-alias-label-tertiary);cursor:pointer}.bsr-hbtn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.bsr-hbtn:active{background:var(--dsw-alias-interactive-bg-active)}.bsr-crumbs{display:flex;align-items:center;gap:6px;min-width:0;flex-shrink:1}.bsr-crumb{position:relative;min-width:0}.bsr-crumb-btn{display:flex;align-items:center;gap:5px;border:none;background:transparent;border-radius:10px;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;cursor:pointer;max-width:180px;min-width:0;padding:3px 6px;min-height:28px}.bsr-crumb-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-crumb-btn:active{background:var(--dsw-alias-interactive-bg-active)}.bsr-crumb-btn-sub{color:var(--dsw-alias-label-secondary)}.bsr-crumb-btn-sub:hover{color:var(--dsw-alias-label-primary)}.bsr-crumb-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-crumb-btn svg{flex-shrink:0;color:var(--dsw-alias-label-tertiary)}.bsr-menu-pop{box-sizing:border-box;padding:4px;display:flex;flex-direction:column;gap:0;border:1px solid var(--dsw-alias-border-inverted);border-radius:12px;background:var(--dsw-specific-menu);box-shadow:var(--dsw-shadow-lv3);position:absolute;top:calc(100% + 4px);left:0;z-index:100;min-width:218px;max-width:360px;max-height:calc(100vh - 24px);overflow-y:auto}.bsr-menu-pop-fixed{position:fixed;left:auto;top:auto;z-index:1100;min-width:180px}.bsr-menu-item{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:8px 10px;border:none;border-radius:10px;background:transparent;cursor:pointer;font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);text-align:left}.bsr-menu-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-menu-item svg{flex:none;color:var(--dsw-alias-label-tertiary)}.bsr-mi-check{display:inline-flex;flex:0 0 18px;align-items:center;justify-content:center;color:var(--dsw-alias-label-primary)}.bsr-mi-check svg{color:var(--dsw-alias-label-primary)}.bsr-menu-item-danger{color:var(--dsw-alias-state-error-primary)}.bsr-menu-item-danger svg{color:var(--dsw-alias-state-error-primary)}.bsr-menu-item-danger:hover{background:var(--dsw-alias-interactive-bg-hover-danger)}.bsr-item-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-item-meta{font-size:11px;color:var(--dsw-alias-label-tertiary);flex-shrink:0;white-space:nowrap}.bsr-item-disabled{color:var(--dsw-alias-label-tertiary);cursor:default}.bsr-item-disabled:hover{background:transparent}.bsr-crumb-divider{height:1px;margin:4px 2px;background:var(--dsw-alias-border-l1);flex:none}.bsr-menu-row{display:flex;align-items:center;gap:2px;border-radius:8px;padding:0 8px}.bsr-menu-row-active{background:var(--dsw-alias-interactive-bg-hover);border-radius:8px}.bsr-menu-row .bsr-crumb-action{opacity:0}.bsr-menu-row:hover .bsr-crumb-action{opacity:1}.bsr-menu-row-main{flex:1;width:auto}.bsr-more-wrap{display:inline-flex;position:relative;flex-shrink:0;margin-right:2px}.bsr-crumb-action{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border:none;background:transparent;border-radius:6px;color:var(--dsw-alias-label-tertiary);cursor:pointer;flex-shrink:0}.bsr-crumb-action:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.bsr-tr-host{position:relative;height:calc(100% + 24px);min-height:0;margin:-12px}`)
    // 顶栏结构规则：面包屑替代原生标题 nav（结构性，不受选项控制）；
    // 「对话/轨迹 tab 栏」与 60px 紧凑布局 = 总开关(bsr-hide-header-extras) AND 勾选 hideTabs(bsr-hide-tabs)，
    // 双类组合选择器；关闭任一即恢复原生 header 布局（titleRow + tab 栏自然堆叠）。
    // 注意：tablist 必须用 `header ` 前缀限定——vendored 轨迹视图内部也有 role="tablist"
    // （事件详情页），全局规则会把它一起误藏（顺带修复）。
    insertStyle(`html.bsr-hide-header-extras.bsr-hide-tabs header [role='tablist']{display:none}html.bsr-hide-header-extras.bsr-hide-tabs header:has(.bst-crumbs){height:60px;padding:0 28px 0 20px;display:flex;flex-direction:column;justify-content:center}`)
    // 隐藏原生会话顶栏的「会话日志」按钮（session-log-download 条目：含 span 的按钮）；
    // 归入「隐藏会话顶栏重复部分」设置（html.bsr-hide-header-extras），关闭设置后恢复显示；
    // 同 slot 的侧栏开关按钮（bsr-hbtn，仅含 svg）不受影响
    insertStyle(`html.bsr-hide-header-extras.bsr-hide-log [data-slot='conversation.session.header.utilities'] button:has(> span){display:none}`)
    // 卡顿优化：布局三列过渡 0.3s → 0.15s（特异性高于原生 .frame，拖拽 data-dragging 的 transition:none 特异性更高仍优先）
    insertStyle(`div:has(> [data-shell-overlay]){transition:grid-template-columns 0.15s cubic-bezier(0.4,0,0.2,1)}@media (prefers-reduced-motion: reduce){div:has(> [data-shell-overlay]){transition:none}}`)
    // 并行监测分组标题样式
    insertStyle(`.bsr-group-title{font-size:11px;font-weight:500;color:var(--dsw-alias-label-tertiary);padding:6px 0 2px}`)
    // 会话日志统计小网格（朴素数字+标签）
    insertStyle(`.bsr-log-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px 14px}.bsr-log-item{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:12px;padding:2px 0;min-width:0}.bsr-log-item.bsr-log-full{grid-column:1/-1}.bsr-log-lbl{color:var(--dsw-alias-label-tertiary);flex-shrink:0}.bsr-log-val{color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`)
    // 设置 → 插件 → Basic Right Sidebar 配置卡片样式
    insertStyle(`.bsr-config{display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}.bsr-config-head{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:0;border:none;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}.bsr-config-head:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}.bsr-config-head-left{display:flex;flex-direction:column;gap:2px;min-width:0}.bsr-config-chevron{flex:none;color:var(--dsw-alias-label-tertiary);transition:transform .16s}.bsr-config-chevron-open{transform:rotate(180deg)}.bsr-config-body{display:flex;flex-direction:column;gap:10px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l2)}.bsr-config-title{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}.bsr-config-sub{font-size:12px;color:var(--dsw-alias-label-tertiary);margin-top:2px}.bsr-config-about{font-size:13px;color:var(--dsw-alias-label-secondary);line-height:1.6}.bsr-config-about p{margin:0 0 6px}.bsr-config-about ul{margin:0;padding-left:18px}.bsr-cfg-group{margin-bottom:8px}.bsr-cfg-icons{display:flex;flex-wrap:wrap;gap:6px}.bsr-cfg-icon{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);font-size:12px;color:var(--dsw-alias-label-secondary);cursor:default}.bsr-cfg-icon-name{white-space:nowrap}.bsr-cfg-comp{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}.bsr-cfg-comp li{display:flex;flex-direction:column;gap:1px}.bsr-cfg-comp-name{font-size:13px;font-weight:500;color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}.bsr-cfg-comp-desc{font-size:12px;color:var(--dsw-alias-label-tertiary)}.bsr-config-note{margin-top:8px;padding:8px 10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);font-size:12px;line-height:1.6;color:var(--dsw-alias-label-tertiary)}`)
    // 通用图标库（icons-lib）：原生/非原生分类，优先原生图标
    // ============================================================
// 通用图标库（icons-lib）
// ------------------------------------------------------------
// 图标分两类：
//   * 原生图标（src: 'native'）——path 精确提取自原生 ui-primitives/icons，
//     使用图标时优先选用原生图标（保证与 DSH 原生 UI 视觉一致）。
//   * 非原生图标（src: 'custom'）——lucide 风格 path（自绘/复刻），
//     仅当没有对应原生图标时才使用。
// 用法：本插件内直接使用 createIconLibrary(React) 创建：
//   const { Icon, LIB, isNative } = createIconLibrary(React)
// 渲染图标：
//   React.createElement(Icon, { name: 'checklist', size: 14 })
// 查询来源：isNative('checklist') === true
//
// 规则：
//   * 所有插件内的图标（菜单/面板/按钮等）必须通过 Icon 组件使用，
//     不得在插件代码里散落定义 path。
//   * 新增图标：优先从原生图标集（NATIVE）选用；无原生对应时才注册
//     到 CUSTOM。注册格式 { vb, paths }，fill 的 path 可以是字符串或
//     { transform, d }（如 projectAdd）。
//   * 本库无 import/export：作为源码片段注入插件闭包（受限环境）。
//   * 原生组件（TrajectoryView 等本体桥）内部的图标不在本库范围。
// ============================================================
function createIconLibrary(React) {
  // ---------- 原生图标（src: 'native'，path 取自 ui-primitives） ----------
  // 注：本库已覆盖子插件 dsh-better-session-title 面包屑所用的全部原生图标——
  // folderClose16（IconFolderClose16）、chevronDown/chevronUp（IconChevronDown/UpOutline14，
  // 同 path）、newChat16（IconNewChatOutline16）、projectAdd（IconProjectAddOutline16）、
  // edit（IconEditOutline16）、trash（IconTrashOutline16）、branch（IconBranchOutline16）、
  // archive（IconArchiveOutline20）、more/ellipsis16（IconEllipsisOutline16）、
  // queue14（IconQueueOutline14）。命名对齐别名见各条目注释。
  const NATIVE = {
    checklist: { vb: 14, paths: [
      'M13.3277 9.69629V10.976H7.28086V9.69629H13.3277Z',
      'M13.3277 2.97256V4.25225H7.28086V2.97256H13.3277Z',
      'M4.64512 10.336C4.64505 9.62755 4.07081 9.05322 3.3623 9.05322C2.65386 9.05329 2.07956 9.62759 2.07949 10.336C2.07949 11.0445 2.65382 11.6188 3.3623 11.6188C4.07085 11.6188 4.64512 11.0446 4.64512 10.336ZM5.92559 10.336C5.92559 11.7515 4.77777 12.8993 3.3623 12.8993C1.94689 12.8993 0.799805 11.7515 0.799805 10.336C0.799871 8.92066 1.94693 7.7736 3.3623 7.77354C4.77773 7.77354 5.92552 8.92062 5.92559 10.336Z',
      'M4.64531 3.6123C4.6453 2.90382 4.07098 2.32949 3.3625 2.32949C2.65403 2.32951 2.0797 2.90383 2.07969 3.6123C2.07969 4.32079 2.65402 4.8951 3.3625 4.89512C4.07099 4.89512 4.64531 4.3208 4.64531 3.6123ZM5.925 3.6123C5.925 5.02772 4.77792 6.1748 3.3625 6.1748C1.9471 6.17479 0.8 5.02771 0.8 3.6123C0.800013 2.19691 1.9471 1.04982 3.3625 1.0498C4.77791 1.0498 5.92499 2.1969 5.925 3.6123Z',
    ] },
    chevronDown: { vb: 14, paths: ['M11.8486 5.5L11.4238 5.92383L8.69727 8.65137C8.44157 8.90706 8.21562 9.13382 8.01172 9.29785C7.79912 9.46883 7.55595 9.61756 7.25 9.66602C7.08435 9.69222 6.91565 9.69222 6.75 9.66602C6.44405 9.61756 6.20088 9.46883 5.98828 9.29785C5.78438 9.13382 5.55843 8.90706 5.30273 8.65137L2.57617 5.92383L2.15137 5.5L3 4.65137L3.42383 5.07617L6.15137 7.80273C6.42595 8.07732 6.59876 8.24849 6.74023 8.3623C6.87291 8.46904 6.92272 8.47813 6.9375 8.48047C6.97895 8.48703 7.02105 8.48703 7.0625 8.48047C7.07728 8.47813 7.12709 8.46904 7.25977 8.3623C7.40124 8.24849 7.57405 8.07732 7.84863 7.80273L10.5762 5.07617L11 4.65137L11.8486 5.5Z'] },
    // chevronDownOutline14 / chevronUpOutline14 —— 别名：与 chevronDown / chevronUp 同 path，
    // 命名对齐原生 ui-primitives 的 IconChevronDownOutline14 / IconChevronUpOutline14
    // （即子插件 dsh-better-session-title 面包屑折叠箭头所用的图标）
    chevronDownOutline14: { vb: 14, paths: ['M11.8486 5.5L11.4238 5.92383L8.69727 8.65137C8.44157 8.90706 8.21562 9.13382 8.01172 9.29785C7.79912 9.46883 7.55595 9.61756 7.25 9.66602C7.08435 9.69222 6.91565 9.69222 6.75 9.66602C6.44405 9.61756 6.20088 9.46883 5.98828 9.29785C5.78438 9.13382 5.55843 8.90706 5.30273 8.65137L2.57617 5.92383L2.15137 5.5L3 4.65137L3.42383 5.07617L6.15137 7.80273C6.42595 8.07732 6.59876 8.24849 6.74023 8.3623C6.87291 8.46904 6.92272 8.47813 6.9375 8.48047C6.97895 8.48703 7.02105 8.48703 7.0625 8.48047C7.07728 8.47813 7.12709 8.46904 7.25977 8.3623C7.40124 8.24849 7.57405 8.07732 7.84863 7.80273L10.5762 5.07617L11 4.65137L11.8486 5.5Z'] },
    chevronUpOutline14: { vb: 14, paths: ['M2.15137 8.5L2.57617 8.07617L5.30273 5.34863C5.55843 5.09294 5.78438 4.86618 5.98828 4.70215C6.20088 4.53117 6.44405 4.38244 6.75 4.33398C6.91565 4.30778 7.08435 4.30778 7.25 4.33398C7.55595 4.38244 7.79912 4.53117 8.01172 4.70215C8.21561 4.86618 8.44157 5.09294 8.69727 5.34863L11.4238 8.07617L11.8486 8.5L11 9.34863L10.5762 8.92383L7.84863 6.19727C7.57405 5.92269 7.40124 5.75152 7.25977 5.6377C7.12709 5.53096 7.07728 5.52187 7.0625 5.51953C7.02105 5.51297 6.97895 5.51297 6.9375 5.51953C6.92272 5.52187 6.87291 5.53096 6.74023 5.6377C6.59876 5.75152 6.42595 5.92268 6.15137 6.19727L3.42383 8.92383L3 9.34863L2.15137 8.5Z'] },
    plus: { vb: 16, paths: ['M8.64453 1.5V7.34961H14.5V8.65039H8.64453V14.5H7.34473V8.65039H1.5V7.34961H7.34473V1.5H8.64453Z'] },
    check: { vb: 16, paths: ['M15.0498 3.92579L8.49512 12.3818C8.25774 12.6881 8.04517 12.9645 7.84668 13.1689C7.63957 13.3823 7.38732 13.5841 7.04492 13.6719C6.86373 13.7183 6.6757 13.7346 6.48926 13.7197C6.13666 13.6915 5.8528 13.5355 5.6123 13.3604C5.38201 13.1926 5.12573 12.9567 4.83984 12.6953L1.03125 9.21289L1.96875 8.1875L5.77734 11.6699C6.08684 11.9529 6.27773 12.1249 6.43066 12.2363C6.50183 12.2882 6.54699 12.3135 6.57324 12.3252C6.58525 12.3305 6.59269 12.3322 6.5957 12.333C6.59802 12.3336 6.59961 12.334 6.59961 12.334C6.63317 12.3367 6.66758 12.3335 6.7002 12.3252C6.7002 12.3252 6.70211 12.3251 6.7041 12.3242C6.70698 12.3229 6.71348 12.319 6.72461 12.3115C6.74849 12.2956 6.78843 12.2642 6.84961 12.2012C6.98138 12.0654 7.13957 11.8628 7.39648 11.5313L13.9502 3.07422L15.0498 3.92579Z'] },
    more: { vb: 16, paths: ['M4.55146 8.00001C4.55146 8.63513 4.03659 9.15001 3.40146 9.15001C2.76634 9.15001 2.25146 8.63513 2.25146 8.00001C2.25146 7.36488 2.76634 6.85001 3.40146 6.85001C4.03659 6.85001 4.55146 7.36488 4.55146 8.00001Z', 'M9.1476 8.00001C9.1476 8.63513 8.63273 9.15001 7.9976 9.15001C7.36248 9.15001 6.8476 8.63513 6.8476 8.00001C6.8476 7.36488 7.36248 6.85001 7.9976 6.85001C8.63273 6.85001 9.1476 7.36488 9.1476 8.00001Z', 'M13.7486 8.00001C13.7486 8.63513 13.2338 9.15001 12.5986 9.15001C11.9635 9.15001 11.4486 8.63513 11.4486 8.00001C11.4486 7.36488 11.9635 6.85001 12.5986 6.85001C13.2338 6.85001 13.7486 7.36488 13.7486 8.00001Z'] },
    // ellipsis16 —— 别名：与 more 同 path（三点省略号），命名对齐原生 ui-primitives 的
    // IconEllipsisOutline16（即子插件 dsh-better-session-title 行内「更多」按钮所用的图标）
    ellipsis16: { vb: 16, paths: ['M4.55146 8.00001C4.55146 8.63513 4.03659 9.15001 3.40146 9.15001C2.76634 9.15001 2.25146 8.63513 2.25146 8.00001C2.25146 7.36488 2.76634 6.85001 3.40146 6.85001C4.03659 6.85001 4.55146 7.36488 4.55146 8.00001Z', 'M9.1476 8.00001C9.1476 8.63513 8.63273 9.15001 7.9976 9.15001C7.36248 9.15001 6.8476 8.63513 6.8476 8.00001C6.8476 7.36488 7.36248 6.85001 7.9976 6.85001C8.63273 6.85001 9.1476 7.36488 9.1476 8.00001Z', 'M13.7486 8.00001C13.7486 8.63513 13.2338 9.15001 12.5986 9.15001C11.9635 9.15001 11.4486 8.63513 11.4486 8.00001C11.4486 7.36488 11.9635 6.85001 12.5986 6.85001C13.2338 6.85001 13.7486 7.36488 13.7486 8.00001Z'] },
    trash: { vb: 16, paths: ['M14.4782 4.84067L14.2138 10.1152C14.1102 12.1872 14.067 13.0115 13.3866 13.9607C13.1044 14.3546 12.7498 14.6912 12.3424 14.9535C11.8239 15.2872 11.2415 15.4316 10.5585 15.4998C9.88727 15.5668 9.04946 15.5656 7.99998 15.5656C6.95051 15.5656 6.1127 15.5668 5.44142 15.4998C4.75851 15.4316 4.17602 15.2872 3.65753 14.9535C3.25012 14.6912 2.89559 14.3546 2.61332 13.9607C1.93296 13.0115 1.88979 12.1872 1.78619 10.1152L1.52179 4.84067L2.89006 4.77277L3.15343 10.0463C3.26221 12.2218 3.32452 12.6015 3.72646 13.1624C3.90825 13.4161 4.13686 13.6334 4.39927 13.8023C4.66204 13.9714 5.00263 14.0792 5.57825 14.1367C6.16562 14.1953 6.92298 14.1963 7.99998 14.1963C9.07699 14.1963 9.83434 14.1953 10.4217 14.1367C10.9973 14.0792 11.3379 13.9714 11.6007 13.8023C11.8631 13.6334 12.0917 13.4161 12.2735 13.1623C12.6755 12.6015 12.7378 12.2218 12.8465 10.0463L13.1099 4.77277L14.4782 4.84067ZM5.43011 6.22849H6.7994V11.3909H5.43011V6.22849ZM9.20056 6.22849H10.5699V11.3909H9.20056V6.22849ZM8.53597 0.434431C9.17976 0.434431 9.6522 0.426926 10.0966 0.571258C10.2357 0.616451 10.3717 0.672554 10.502 0.738948C10.9182 0.951107 11.2464 1.29099 11.7015 1.74612L12.4978 2.54136H15.3742V3.91169H0.625732V2.54136H3.50218L4.29845 1.74612C4.75358 1.29099 5.08174 0.951107 5.49801 0.738948C5.62831 0.672554 5.76425 0.616451 5.90334 0.571258C6.34776 0.426926 6.82021 0.434431 7.46399 0.434431H8.53597ZM7.46399 1.80476C6.73208 1.80476 6.51641 1.81187 6.32617 1.87369C6.25545 1.89667 6.18668 1.92533 6.12041 1.95907C5.96398 2.03878 5.82348 2.16253 5.44142 2.54136H10.5585C10.1765 2.16253 10.036 2.03878 9.87955 1.95907C9.81329 1.92533 9.74452 1.89667 9.6738 1.87369C9.48356 1.81187 9.26789 1.80476 8.53597 1.80476H7.46399Z'] },
    folder: { vb: 16, paths: ['M5.19629 1.57104C5.81144 1.5711 6.38623 1.8786 6.72754 2.39038L7.19922 3.09839C7.28454 3.22635 7.42824 3.30344 7.58203 3.30347H12.1699C13.5039 3.30348 14.5859 4.38548 14.5859 5.71948V6.62671C15.2694 7.02689 15.6605 7.85012 15.4385 8.68726L14.3848 12.658C14.1037 13.7164 13.1449 14.4527 12.0498 14.4529H2.91699C1.51651 14.4529 0.451662 13.2814 0.501954 11.9519V3.98706C0.501954 2.65305 1.58396 1.57104 2.91797 1.57104H5.19629ZM3.7793 7.75562C3.30994 7.75562 2.89883 8.07153 2.77832 8.52515L1.91602 11.7722C1.74167 12.4291 2.23734 13.073 2.91699 13.073H12.0498C12.5191 13.0728 12.9304 12.757 13.0508 12.3035L14.1045 8.33374C14.1819 8.04202 13.9619 7.756 13.6602 7.75562H3.7793ZM2.91797 2.9519C2.34625 2.9519 1.88281 3.41534 1.88281 3.98706V7.2937C2.33068 6.7269 3.02249 6.37476 3.7793 6.37476H13.2051V5.71948C13.2051 5.14777 12.7416 4.68434 12.1699 4.68433H7.58203C6.96675 4.6843 6.39209 4.37595 6.05078 3.86401L5.5791 3.15601C5.49379 3.02821 5.34995 2.95196 5.19629 2.9519H2.91797Z'] },
    // folder_close_16（原生 figma extract）：侧边栏收起（关闭）状态下的工作区图标，与原生侧栏 rail 中的工作区条目一致
    folderClose16: { vb: 16, paths: [
      { transform: 'translate(1.5 2.429)', d: 'M5.05582 0.518756L4.50669 0.86654L5.05582 0.518756ZM13 9.4837L13.65 9.4837L13.65 3.53962L13 3.53962L12.35 3.53962L12.35 9.4837L13 9.4837ZM11.3264 1.86603L11.3264 1.21603L6.52313 1.21603L6.52313 1.86603L6.52313 2.51603L11.3264 2.51603L11.3264 1.86603ZM5.58054 1.34727L6.12968 0.999489L5.60495 0.170972L5.05582 0.518756L4.50669 0.86654L5.03141 1.69506L5.58054 1.34727ZM4.11323 1.23058e-13L4.11323 -0.65L1.67359 -0.65L1.67359 5.00699e-14L1.67359 0.65L4.11323 0.65L4.11323 1.23058e-13ZM0 1.67359L-0.65 1.67359L-0.65 9.4837L0 9.4837L0.65 9.4837L0.65 1.67359L0 1.67359ZM11.3264 11.1573L11.3264 10.5073L1.67359 10.5073L1.67359 11.1573L1.67359 11.8073L11.3264 11.8073L11.3264 11.1573ZM0 9.4837L-0.65 9.4837C-0.65 10.767 0.390308 11.8073 1.67359 11.8073L1.67359 11.1573L1.67359 10.5073C1.10828 10.5073 0.65 10.049 0.65 9.4837L0 9.4837ZM1.67359 5.00699e-14L1.67359 -0.65C0.390307 -0.65 -0.65 0.390309 -0.65 1.67359L0 1.67359L0.65 1.67359C0.65 1.10828 1.10828 0.65 1.67359 0.65L1.67359 5.00699e-14ZM5.05582 0.518756L5.60495 0.170972C5.28121 -0.340193 4.71829 -0.65 4.11323 -0.65L4.11323 1.23058e-13L4.11323 0.65C4.27282 0.65 4.4213 0.731715 4.50669 0.86654L5.05582 0.518756ZM6.52313 1.86603L6.52313 1.21603C6.36354 1.21603 6.21507 1.13431 6.12968 0.999489L5.58054 1.34727L5.03141 1.69506C5.35515 2.20622 5.91808 2.51603 6.52313 2.51603L6.52313 1.86603ZM13 3.53962L13.65 3.53962C13.65 2.25634 12.6097 1.21603 11.3264 1.21603L11.3264 1.86603L11.3264 2.51603C11.8917 2.51603 12.35 2.97431 12.35 3.53962L13 3.53962ZM13 9.4837L12.35 9.4837C12.35 10.049 11.8917 10.5073 11.3264 10.5073L11.3264 11.1573L11.3264 11.8073C12.6097 11.8073 13.65 10.767 13.65 9.4837L13 9.4837Z' },
    ] },
    // list_pen_outline_16（原生 figma extract）：会话日志分区图标（事件记录列表）
    listPen16: { vb: 16, paths: [
      'M10.8239 3.54733V4.78443H4.63437V3.54733H10.8239Z',
      'M10.8239 6.12629V7.36338H4.63437V6.12629H10.8239Z',
      'M9.073 8.70524V9.94234H4.63437V8.70524H9.073Z',
      'M9.13321 0.573526C10.0076 0.573525 10.7179 0.572522 11.285 0.63397C11.8645 0.696791 12.3743 0.831648 12.8193 1.1548C13.0776 1.34246 13.3056 1.57047 13.4933 1.82875C13.8164 2.2737 13.9513 2.7836 14.0141 3.36303C14.0755 3.93015 14.0745 4.64049 14.0745 5.51485V6.1757L12.7327 7.5629V5.51485C12.7327 4.61092 12.732 3.9862 12.6803 3.5081C12.6298 3.0427 12.5379 2.79497 12.4083 2.61654C12.3033 2.47211 12.176 2.34472 12.0315 2.23977C11.8531 2.11016 11.6054 2.01823 11.14 1.96777C10.6618 1.91601 10.0372 1.91539 9.13321 1.91539H6.32658C5.42262 1.91539 4.79796 1.91604 4.31983 1.96777C3.85451 2.01819 3.60672 2.11029 3.42827 2.23977C3.28392 2.34465 3.15643 2.47223 3.0515 2.61654C2.9219 2.79496 2.82997 3.04274 2.7795 3.5081C2.72774 3.9862 2.72712 4.61092 2.72712 5.51485V10.023C2.72712 10.9273 2.72773 11.5525 2.7795 12.0307C2.82992 12.4959 2.92205 12.7429 3.0515 12.9213C3.15645 13.0657 3.28384 13.1931 3.42827 13.2981C3.60676 13.4277 3.85408 13.5206 4.31983 13.5711C4.79797 13.6228 5.42259 13.6234 6.32658 13.6234H6.87057L5.57707 14.9593C5.03527 14.9556 4.57031 14.9467 4.17476 14.9039C3.59508 14.841 3.08558 14.7063 2.64048 14.383C2.38215 14.1953 2.15422 13.9684 1.96653 13.7101C1.64319 13.2649 1.50851 12.7546 1.4457 12.1748C1.38432 11.6076 1.38525 10.8974 1.38525 10.023V5.51485C1.38525 4.64049 1.38426 3.93015 1.4457 3.36303C1.50853 2.78363 1.64341 2.27368 1.96653 1.82875C2.15417 1.57059 2.38228 1.34239 2.64048 1.1548C3.08544 0.831805 3.59533 0.696762 4.17476 0.63397C4.74193 0.572552 5.45218 0.573525 6.32658 0.573526H9.13321Z',
      'M14.2193 14.9553H10.0124L11.3744 13.6134H14.2193V14.9553Z',
      'M8.24493 13.3711L7.49015 14.8806C7.40148 15.058 7.58961 15.2461 7.76695 15.1574L9.27651 14.4027L14.6147 9.09934L13.5832 8.06775L8.24493 13.3711Z',
    ] },
    archive: { vb: 20, paths: ['M15.8659 2.05975C17.2603 2.05995 18.3913 3.19096 18.3914 4.58527V5.4874C18.3914 6.02747 18.2192 6.52672 17.9303 6.93735C17.9336 6.96524 17.9388 6.99318 17.9388 7.02195V12.8884C17.9388 13.6345 17.9395 14.2379 17.8996 14.7254C17.8642 15.1593 17.7936 15.5499 17.6373 15.9141L17.5654 16.0685C17.278 16.6328 16.8405 17.1046 16.3038 17.434L16.0679 17.5661C15.66 17.7739 15.2196 17.8598 14.7237 17.9003C14.2362 17.9401 13.6327 17.9405 12.8867 17.9405H7.11122C6.36511 17.9405 5.76171 17.9401 5.27418 17.9003C4.84051 17.8649 4.44949 17.7952 4.08545 17.6391L3.93104 17.5661C3.36673 17.2785 2.89392 16.8414 2.56465 16.3044L2.43245 16.0685C2.22473 15.6608 2.13878 15.2211 2.09825 14.7254C2.05841 14.2379 2.05912 13.6345 2.05912 12.8884V7.02195C2.05912 6.99284 2.06422 6.96449 2.06758 6.93629C1.77931 6.52592 1.60858 6.02687 1.60858 5.4874V4.58527C1.60876 3.19084 2.73962 2.05975 4.1341 2.05975H15.8659ZM16.4984 7.92936C16.296 7.98169 16.0847 8.01288 15.8659 8.01291H4.1341C3.91478 8.01291 3.70246 7.98194 3.49955 7.92936V12.8884C3.49955 13.6582 3.50053 14.1927 3.53445 14.608C3.56769 15.0146 3.62923 15.244 3.71635 15.415L3.7925 15.5514C3.98339 15.8627 4.25749 16.1165 4.58464 16.2833L4.72529 16.3435C4.88095 16.3993 5.08638 16.4402 5.39158 16.4651C5.80685 16.4991 6.34138 16.5001 7.11122 16.5001H12.8867C13.6564 16.5001 14.1911 16.499 14.6063 16.4651C15.0128 16.432 15.2423 16.3703 15.4133 16.2833L15.5508 16.2061C15.8618 16.0152 16.116 15.7419 16.2827 15.415L16.3429 15.2732C16.3985 15.1177 16.4396 14.9128 16.4645 14.608C16.4985 14.1927 16.4984 13.6583 16.4984 12.8884V7.92936ZM4.1341 3.50019C3.53511 3.50019 3.0492 3.98631 3.04902 4.58527V5.4874C3.04902 6.08649 3.535 6.57248 4.1341 6.57248H15.8659C16.4648 6.57228 16.951 6.08638 16.951 5.4874V4.58527C16.9509 3.98644 16.4647 3.50038 15.8659 3.50019H4.1341Z', 'M12.7962 12.5661V11.0832H7.20548V12.5661L12.7962 12.5661Z'] },
    projectAdd: { vb: 16, paths: [
      { transform: 'translate(9.52 2.52)', d: 'M3.55246 0L3.55246 2.44252L6 2.44252L6 3.55748L3.55246 3.55748L3.55246 6L2.43834 6L2.43834 3.55748L0 3.55748L0 2.44252L2.43834 2.44252L2.43834 0L3.55246 0Z' },
      { transform: 'translate(0.3496 2.35)', d: 'M4.76367 0C5.36861 1.80598e-05 5.93113 0.310294 6.25488 0.821289L6.78027 1.64941C6.79685 1.67558 6.81791 1.69775 6.83887 1.71973C6.72186 2.15521 6.65708 2.61192 6.65137 3.08301C6.25601 2.96045 5.90909 2.70478 5.68164 2.3457L5.15723 1.5166C5.07183 1.38189 4.92318 1.3008 4.76367 1.30078L2.32422 1.30078C1.7589 1.30078 1.30078 1.7589 1.30078 2.32422L1.30078 10.1338C1.30078 10.6991 1.7589 11.1572 2.32422 11.1572L11.9766 11.1572C12.5419 11.1572 13 10.6991 13 10.1338L13 8.58398C13.4545 8.5135 13.8903 8.38748 14.3008 8.21289L14.3008 10.1338C14.3008 11.4171 13.2598 12.458 11.9766 12.458L2.32422 12.458C1.04093 12.458 0 11.4171 0 10.1338L0 2.32422C0 1.04093 1.04093 0 2.32422 0L4.76367 0Z' },
    ] },
    branch: { vb: 16, paths: ['M13.0762 1.37207C14.0846 1.37228 14.9021 2.19077 14.9023 3.19922C14.9022 4.20772 14.0847 5.02518 13.0762 5.02539C12.2967 5.02539 11.6325 4.53691 11.3701 3.84961H4.35547C4.79397 4.26458 5.15861 4.7644 5.41699 5.33496L7.10645 9.06738C7.88526 10.7875 9.55104 11.9228 11.4189 12.0371C11.7085 11.4109 12.3411 10.9756 13.0762 10.9756C14.0843 10.9759 14.9023 11.7936 14.9023 12.8018C14.9023 13.81 14.0843 14.6277 13.0762 14.6279C12.2534 14.6279 11.5574 14.0832 11.3291 13.335C8.9868 13.1879 6.89981 11.7612 5.92285 9.60352L4.23242 5.87109C3.67503 4.64033 2.44878 3.84961 1.09766 3.84961V2.54883C1.10665 2.54883 1.11601 2.54975 1.125 2.5498L11.3701 2.54883C11.6326 1.86151 12.2969 1.37207 13.0762 1.37207ZM13.0762 12.2764C12.7858 12.2764 12.5508 12.5114 12.5508 12.8018C12.5508 13.0921 12.7858 13.3281 13.0762 13.3281C13.3664 13.3279 13.6025 13.092 13.6025 12.8018C13.6025 12.5115 13.3664 12.2766 13.0762 12.2764ZM13.0762 2.67285C12.7855 2.67285 12.55 2.90861 12.5498 3.19922C12.5499 3.48987 12.7855 3.72559 13.0762 3.72559C13.3667 3.72538 13.6024 3.48975 13.6025 3.19922C13.6023 2.90874 13.3666 2.67306 13.0762 2.67285Z'] },
    edit: { vb: 16, paths: ['M9.94076 1.34942C10.7047 0.90231 11.6503 0.902415 12.4143 1.34942C12.7061 1.52015 12.9688 1.79118 13.3104 2.13284C13.6521 2.47448 13.9231 2.73721 14.0939 3.02894C14.5408 3.79294 14.5409 4.73856 14.0939 5.50251C13.9231 5.79415 13.652 6.05704 13.3104 6.39861L6.65932 13.0497C6.28068 13.4284 6.00695 13.7108 5.66543 13.9097C5.32391 14.1085 4.94315 14.2074 4.42705 14.3498L3.24394 14.6761C2.77527 14.8054 2.34538 14.9262 2.00131 14.9684C1.65196 15.0112 1.17964 15.0013 0.810764 14.6325C0.441921 14.2637 0.432107 13.7913 0.47486 13.442C0.517035 13.0979 0.6379 12.668 0.767181 12.1993L1.09352 11.0162C1.23588 10.5001 1.33481 10.1193 1.5336 9.77784C1.7325 9.43632 2.0149 9.1626 2.39355 8.78395L9.04466 2.13284C9.38625 1.79126 9.64911 1.52016 9.94076 1.34942ZM15.5427 14.8398H7.55223L8.96707 13.425H15.5427V14.8398ZM3.39382 9.78422C2.965 10.213 2.84244 10.3436 2.75709 10.49C2.67183 10.6366 2.61862 10.8079 2.45733 11.3925L2.13099 12.5756C2.00183 13.0439 1.92194 13.3419 1.88863 13.5536C2.10041 13.5204 2.39872 13.4416 2.86764 13.3123L4.05075 12.9859C4.63544 12.8246 4.80669 12.7715 4.95323 12.6862C5.09968 12.6008 5.23022 12.4783 5.65905 12.0494L10.721 6.98644L8.45577 4.72121L3.39382 9.78422ZM11.7 2.57079C11.3774 2.38198 10.9777 2.38198 10.6551 2.57079C10.5602 2.62647 10.4487 2.72931 10.0449 3.13311L9.45604 3.72094L11.7213 5.98617L12.3102 5.39833C12.7139 4.99457 12.8168 4.88307 12.8725 4.78818C13.0613 4.46561 13.0612 4.06585 12.8725 3.74326C12.8169 3.64827 12.7146 3.53752 12.3102 3.13311C11.9057 2.72863 11.795 2.6264 11.7 2.57079Z'] },
    newChat16: { vb: 16, paths: [
      'M8.00003 0.3237C3.76075 0.3237 0.32373 3.76072 0.32373 8C0.32373 9.17603 0.589121 10.2922 1.0632 11.2901L1.35291 11.8989L2.5705 11.3205L2.28079 10.7117C1.89079 9.89074 1.67301 8.97167 1.67301 8C1.67301 4.50546 4.50549 1.67298 8.00003 1.67298C11.4946 1.67298 14.3271 4.50546 14.3271 8C14.3271 11.4945 11.4946 14.327 8.00003 14.327C7.28473 14.327 6.76077 14.277 6.29621 14.1487C5.83857 14.0224 5.40441 13.8109 4.88514 13.4488C4.12569 12.919 3.03778 12.7316 2.141 13.2978L2.12682 13.307L2.11264 13.3171L1.34886 13.854L1.79659 15.188L2.86122 14.4384C3.19068 14.2305 3.68325 14.2542 4.11326 14.5539C4.72789 14.9826 5.30042 15.2724 5.93762 15.4484C6.56803 15.6224 7.22776 15.6763 8.00003 15.6763C12.2393 15.6763 15.6763 12.2393 15.6763 8C15.6763 3.76072 12.2393 0.3237 8.00003 0.3237ZM7.32033 4.82535V7.32536H4.82538V8.67464H7.32033V11.1747H8.6696V8.67464H11.1747V7.32536H8.6696V4.82535H7.32033Z',
    ] },
    search16: { vb: 16, paths: [
      'M11.894845 6.647401C11.894845 3.725463 9.534486 1.356779 6.623219 1.35657C3.711786 1.35657 1.351635 3.725338 1.351635 6.647401C1.351843 9.569296 3.711911 11.938273 6.623219 11.938273C9.534361 11.938064 11.894637 9.569171 11.894845 6.647401ZM13.245462 6.647401C13.245254 10.317935 10.280401 13.293613 6.623219 13.293821C2.965871 13.293821 0.000204 10.31806 0 6.647401C0 2.976574 2.965746 0 6.623219 0C10.280526 0.000205 13.245462 2.9767 13.245462 6.647401Z',
      'M16.000417 15.041079L15.044449 16.000433L11.530434 12.473588L12.486298 11.514234L16.000417 15.041079Z',
    ] },
    globe14: { vb: 14, paths: [
      'M7.00018 0.353516C10.6708 0.353535 13.6468 3.32958 13.6469 7.00018C13.6468 10.6708 10.6708 13.6468 7.00018 13.6469C3.32957 13.6468 0.353535 10.6708 0.353516 7.00018C0.353535 3.32957 3.32957 0.353531 7.00018 0.353516ZM5.44643 7.59661C5.49463 8.97506 5.70762 10.191 6.02136 11.0793C6.20141 11.5891 6.40328 11.9585 6.59898 12.1889C6.79501 12.4196 6.93213 12.454 7.00018 12.454C7.06822 12.454 7.20533 12.4197 7.40138 12.1889C7.59708 11.9585 7.79895 11.589 7.979 11.0793C8.29274 10.191 8.50574 8.97506 8.55394 7.59661H5.44643ZM1.57861 7.59661C1.80785 9.70467 3.2386 11.4509 5.1715 12.1388C5.07135 11.9317 4.97972 11.7098 4.89746 11.477C4.53084 10.4391 4.30224 9.0828 4.25357 7.59661H1.57861ZM9.74679 7.59661C9.69813 9.0828 9.46952 10.4391 9.1029 11.477C9.0206 11.7099 8.92818 11.9316 8.82797 12.1388C10.7613 11.4511 12.1925 9.70496 12.4218 7.59661H9.74679ZM5.1706 1.8616C3.23814 2.54963 1.80876 4.29604 1.5795 6.40376H4.25357C4.30224 4.91756 4.53083 3.56129 4.89746 2.5234C4.97968 2.29066 5.07051 2.0686 5.1706 1.8616ZM7.00018 1.54637C6.93213 1.54638 6.79503 1.5807 6.59898 1.81145C6.40332 2.04177 6.20139 2.41058 6.02136 2.92012C5.70754 3.80851 5.49461 5.02499 5.44643 6.40376H8.55394C8.50575 5.025 8.29282 3.80851 7.979 2.92012C7.79898 2.41059 7.59705 2.04177 7.40138 1.81145C7.20531 1.58067 7.06823 1.54637 7.00018 1.54637ZM8.82887 1.8616C8.92902 2.0687 9.02064 2.29053 9.1029 2.5234C9.46953 3.56129 9.69812 4.91756 9.74679 6.40376H12.4209C12.1916 4.29575 10.7618 2.54943 8.82887 1.8616Z',
    ] },
    settings14: { vb: 14, paths: [
      'M12.1192 4.91016C11.9392 4.52714 11.7007 4.1292 11.4483 3.78809C11.385 3.70258 11.3517 3.68409 11.2462 3.67383C10.7419 3.6248 10.2318 3.69454 9.72662 3.64551C9.29108 3.60318 8.93739 3.40341 8.67682 3.05176C8.38762 2.66127 8.19217 2.20926 7.90338 1.81934C7.83985 1.73359 7.80848 1.71542 7.70221 1.70508C7.24758 1.6609 6.7511 1.66104 6.29791 1.70508C6.19164 1.71542 6.16027 1.73359 6.09674 1.81934C5.80775 2.20954 5.61248 2.66131 5.3233 3.05176C5.06273 3.40341 4.70904 3.60318 4.2735 3.64551C3.76831 3.69454 3.25825 3.6248 2.75397 3.67383C2.6484 3.68409 2.61509 3.70258 2.55182 3.78809C2.30019 4.12814 2.06125 4.52646 1.88092 4.91016C1.83256 5.01309 1.83242 5.04912 1.88092 5.15235C2.07954 5.57482 2.37449 5.94529 2.5733 6.36817C2.76971 6.78606 2.76964 7.21293 2.5733 7.63086C2.37462 8.05374 2.07947 8.42453 1.88092 8.84668C1.83235 8.95004 1.83257 8.98695 1.88092 9.08985C2.06098 9.47285 2.2994 9.87079 2.55182 10.2119C2.61509 10.2974 2.6484 10.3159 2.75397 10.3262C3.25879 10.3753 3.76834 10.3055 4.2735 10.3545C4.70904 10.3968 5.06273 10.5966 5.3233 10.9482C5.6125 11.3387 5.80795 11.7907 6.09674 12.1807C6.16027 12.2664 6.19164 12.2846 6.29791 12.2949C6.7511 12.339 7.24758 12.3391 7.70221 12.2949C7.80848 12.2846 7.83985 12.2664 7.90338 12.1807C8.19237 11.7905 8.38764 11.3387 8.67682 10.9482C8.93739 10.5966 9.29108 10.3968 9.72662 10.3545C10.2318 10.3055 10.7419 10.3752 11.2462 10.3262C11.3517 10.3159 11.385 10.2974 11.4483 10.2119C11.7007 9.87079 11.9391 9.47285 12.1192 9.08985C12.1675 8.98695 12.1678 8.95004 12.1192 8.84668C11.9205 8.42428 11.6255 8.05377 11.4268 7.63086C11.2305 7.21293 11.2304 6.78606 11.4268 6.36817C11.6256 5.94531 11.9207 5.5746 12.1192 5.15235C12.1677 5.04912 12.1676 5.01309 12.1192 4.91016ZM13.2051 5.66309C13.0064 6.08573 12.7114 6.45579 12.5128 6.87793C12.4642 6.98123 12.4645 7.01829 12.5128 7.1211C12.7112 7.54328 13.0064 7.91405 13.2051 8.33692C13.4015 8.75487 13.4015 9.18169 13.2051 9.59961C12.9911 10.0551 12.7109 10.5221 12.4122 10.9258C12.1522 11.277 11.7974 11.4782 11.3624 11.5205C10.8573 11.5696 10.3477 11.4999 9.84283 11.5488C9.73621 11.5592 9.70429 11.5772 9.64069 11.6631C9.35229 12.0526 9.15705 12.5044 8.86823 12.8945C8.60854 13.2452 8.25275 13.447 7.81842 13.4893C7.28749 13.5409 6.71096 13.5407 6.1817 13.4893C5.74737 13.447 5.39158 13.2452 5.1319 12.8945C4.84312 12.5045 4.64808 12.0529 4.35944 11.6631C4.29583 11.5772 4.26392 11.5592 4.15729 11.5488C3.65283 11.5 3.14295 11.5696 2.63776 11.5205C2.20274 11.4782 1.84796 11.277 1.58795 10.9258C1.28834 10.5209 1.00864 10.0543 0.794982 9.59961C0.598644 9.18169 0.598598 8.75487 0.794982 8.33692C0.993688 7.91405 1.28889 7.54328 1.48737 7.1211C1.53567 7.01829 1.53593 6.98123 1.48737 6.87793C1.28887 6.45603 0.993667 6.08569 0.794982 5.66309C0.598535 5.24516 0.59869 4.81829 0.794982 4.40039C1.00898 3.94492 1.28922 3.47791 1.58795 3.07422C1.84796 2.723 2.20274 2.5218 2.63776 2.47949C3.14295 2.43038 3.65283 2.50003 4.15729 2.45117C4.26391 2.44081 4.29583 2.4228 4.35944 2.33692C4.64783 1.94742 4.84308 1.49557 5.1319 1.10547C5.39158 0.754835 5.74737 0.553005 6.1817 0.510744C6.71263 0.459147 7.28917 0.459309 7.81842 0.510744C8.25275 0.553005 8.60854 0.754835 8.86823 1.10547C9.157 1.49551 9.35204 1.94708 9.64069 2.33692C9.70429 2.4228 9.73621 2.44081 9.84283 2.45117C10.3477 2.50007 10.8573 2.43039 11.3624 2.47949C11.7974 2.5218 12.1522 2.723 12.4122 3.07422C12.7118 3.47909 12.9915 3.94567 13.2051 4.40039C13.4014 4.81829 13.4016 5.24516 13.2051 5.66309Z',
      'M7.9317 7C7.9317 6.48569 7.51438 6.06836 7.00006 6.06836C6.48575 6.06836 6.06842 6.48569 6.06842 7C6.06842 7.51432 6.48575 7.93164 7.00006 7.93164C7.51438 7.93164 7.9317 7.51432 7.9317 7ZM9.13092 7C9.13092 8.17706 8.17712 9.13086 7.00006 9.13086C5.823 9.13086 4.8692 8.17706 4.8692 7C4.8692 5.82294 5.823 4.86914 7.00006 4.86914C8.17712 4.86914 9.13092 5.82294 9.13092 7Z',
    ] },
    settings16: { vb: 16, paths: [
      'M14.0861 5.51366C13.8717 5.0575 13.588 4.58542 13.2889 4.18108C13.208 4.07172 13.1596 4.04373 13.0243 4.03054C12.4277 3.97255 11.8245 4.05527 11.2269 3.9972C10.7224 3.94816 10.3133 3.71661 10.0115 3.30919C9.66986 2.84777 9.43973 2.31343 9.09824 1.85234C9.01771 1.74365 8.96805 1.71589 8.83354 1.70282C8.29432 1.65044 7.70402 1.65061 7.16656 1.70282C7.03205 1.71589 6.98239 1.74365 6.90186 1.85234C6.56067 2.31303 6.33025 2.84774 5.98855 3.30919C5.68681 3.71661 5.27774 3.94816 4.77317 3.9972C4.17564 4.05527 3.57239 3.97255 2.97585 4.03054C2.84046 4.04373 2.79208 4.07172 2.71115 4.18108C2.41212 4.58542 2.12835 5.0575 1.91403 5.51366C1.85299 5.64359 1.85286 5.7018 1.91403 5.8319C2.14865 6.33077 2.49748 6.76892 2.73237 7.26854C2.9594 7.7515 2.96041 8.24717 2.73338 8.73044C2.49837 9.23061 2.14891 9.66837 1.91403 10.1681C1.85291 10.2982 1.85299 10.3564 1.91403 10.4863C2.12856 10.9429 2.41185 11.4142 2.71115 11.8189C2.79208 11.9283 2.84046 11.9563 2.97585 11.9694C3.57239 12.0274 4.17564 11.9447 4.77317 12.0028C5.27774 12.0518 5.68681 12.2834 5.98855 12.6908C6.33024 13.1522 6.56037 13.6866 6.90186 14.1476C6.98239 14.2563 7.03205 14.2841 7.16656 14.2972C7.70402 14.3494 8.29432 14.3495 8.83354 14.2972C8.96805 14.2841 9.01771 14.2563 9.09824 14.1476C9.43944 13.687 9.66985 13.1522 10.0115 12.6908C10.3133 12.2834 10.7224 12.0518 11.2269 12.0028C11.8244 11.9447 12.4271 12.0275 13.0243 11.9694C13.1596 11.9563 13.208 11.9283 13.2889 11.8189C13.5891 11.4131 13.872 10.942 14.0861 10.4863C14.1471 10.3564 14.1472 10.2982 14.0861 10.1681C13.8513 9.66861 13.5017 9.23061 13.2667 8.73044C13.0397 8.24717 13.0407 7.7515 13.2677 7.26854C13.5026 6.7689 13.8513 6.33106 14.0861 5.8319C14.1472 5.7018 14.1471 5.64359 14.0861 5.51366ZM15.3035 6.40373C15.0685 6.90359 14.7188 7.34119 14.4841 7.84037C14.4231 7.97025 14.423 8.02855 14.4841 8.15861C14.7189 8.65833 15.0685 9.09611 15.3035 9.59626C15.5308 10.0801 15.5308 10.5744 15.3035 11.0582C15.052 11.5933 14.7225 12.1426 14.37 12.6191C14.0685 13.0265 13.6581 13.259 13.1536 13.3081C12.5566 13.366 11.9541 13.2835 11.3573 13.3414C11.2228 13.3545 11.1731 13.3823 11.0926 13.491C10.7511 13.9521 10.521 14.4864 10.1793 14.9478C9.87828 15.3542 9.46719 15.5869 8.96387 15.6358C8.34008 15.6964 7.66194 15.6966 7.03623 15.6358C6.53291 15.5869 6.12182 15.3542 5.82084 14.9478C5.47911 14.4863 5.24878 13.9517 4.90753 13.491C4.82701 13.3823 4.77734 13.3545 4.64284 13.3414C4.04647 13.2835 3.44373 13.366 2.84653 13.3081C2.34201 13.259 1.93164 13.0265 1.63013 12.6191C1.27867 12.144 0.948453 11.5941 0.696621 11.0582C0.469315 10.5744 0.469279 10.0801 0.696621 9.59626C0.931628 9.09613 1.2813 8.65807 1.51597 8.15861C1.57708 8.02855 1.57702 7.97025 1.51597 7.84037C1.28117 7.34095 0.931635 6.9036 0.696621 6.40373C0.469213 5.91992 0.469367 5.42562 0.696621 4.94183C0.948441 4.40587 1.27868 3.85598 1.63013 3.38092C1.93164 2.97349 2.34201 2.74095 2.84653 2.6919C3.44353 2.63397 4.04599 2.71649 4.64284 2.65856C4.77734 2.64549 4.82701 2.61774 4.90753 2.50904C5.24905 2.04792 5.47913 1.51362 5.82084 1.05219C6.12182 0.645806 6.53291 0.413119 7.03623 0.364178C7.66002 0.303556 8.33816 0.303369 8.96387 0.364178C9.46719 0.413119 9.87828 0.645806 10.1793 1.05219C10.521 1.51365 10.7513 2.04828 11.0926 2.50904C11.1731 2.61774 11.2228 2.64549 11.3573 2.65856C11.9541 2.71649 12.5566 2.63397 13.1536 2.6919C13.6581 2.74095 14.0685 2.97349 14.37 3.38092C14.7214 3.85598 15.0517 4.40587 15.3035 4.94183C15.5307 5.42562 15.5309 5.91992 15.3035 6.40373Z',
      'M9.13764 7.99999C9.13764 7.3715 8.62855 6.8624 8.00005 6.8624C7.37155 6.8624 6.86246 7.3715 6.86246 7.99999C6.86246 8.62849 7.37155 9.13759 8.00005 9.13759C8.62855 9.13759 9.13764 8.62849 9.13764 7.99999ZM10.4834 7.99999C10.4834 9.37126 9.37132 10.4833 8.00005 10.4833C6.62878 10.4833 5.51674 9.37126 5.51674 7.99999C5.51674 6.62873 6.62878 5.51669 8.00005 5.51669C9.37132 5.51669 10.4834 6.62873 10.4834 7.99999Z',
    ] },
    panelLeft16: { vb: 16, paths: [
      'M9.67272 0.522841C10.8339 0.522841 11.76 0.522714 12.4963 0.602493C13.2453 0.683657 13.8789 0.854248 14.4264 1.25197C14.7504 1.48739 15.0355 1.77247 15.2709 2.0965C15.6686 2.64394 15.8392 3.27758 15.9204 4.02655C16.0002 4.7629 16 5.68895 16 6.85014V9.14986C16 10.3111 16.0002 11.2371 15.9204 11.9735C15.8392 12.7224 15.6686 13.3561 15.2709 13.9035C15.0355 14.2275 14.7504 14.5126 14.4264 14.748C13.8789 15.1458 13.2453 15.3163 12.4963 15.3975C11.76 15.4773 10.8339 15.4772 9.67272 15.4772H6.3273C5.16611 15.4772 4.24006 15.4773 3.50371 15.3975C2.75474 15.3163 2.1211 15.1458 1.57366 14.748C1.24963 14.5126 0.964549 14.2275 0.729131 13.9035C0.331407 13.3561 0.160817 12.7224 0.0796529 11.9735C-0.000126137 11.2371 1.25338e-09 10.3111 1.25338e-09 9.14986V6.85014C1.25329e-09 5.68895 -0.000126137 4.7629 0.0796529 4.02655C0.160817 3.27758 0.331407 2.64394 0.729131 2.0965C0.964549 1.77247 1.24963 1.48739 1.57366 1.25197C2.1211 0.854248 2.75474 0.683657 3.50371 0.602493C4.24006 0.522714 5.16611 0.522841 6.3273 0.522841H9.67272ZM5.54303 1.88715V14.1118C5.78636 14.1128 6.04709 14.1169 6.3273 14.1169H9.67272C10.8639 14.1169 11.7032 14.1164 12.3493 14.0465C12.9824 13.9779 13.3497 13.8494 13.6268 13.6482C13.8354 13.4966 14.0195 13.3125 14.1711 13.1039C14.3723 12.8268 14.5007 12.4595 14.5693 11.8264C14.6393 11.1803 14.6398 10.341 14.6398 9.14986V6.85014C14.6398 5.65896 14.6393 4.81967 14.5693 4.1736C14.5007 3.54048 14.3723 3.17318 14.1711 2.89609C14.0195 2.68747 13.8354 2.50337 13.6268 2.35179C13.3497 2.1506 12.9824 2.02212 12.3493 1.95353C11.7032 1.88358 10.8639 1.88307 9.67272 1.88307H6.3273C6.04709 1.88307 5.78636 1.8862 5.54303 1.88715ZM4.1828 1.91166C3.99125 1.9216 3.8148 1.93577 3.65076 1.95353C3.01764 2.02212 2.65034 2.1506 2.37325 2.35179C2.16463 2.50337 1.98052 2.68747 1.82895 2.89609C1.62776 3.17318 1.49928 3.54048 1.43069 4.1736C1.36074 4.81967 1.36023 5.65896 1.36023 6.85014V9.14986C1.36023 10.341 1.36074 11.1803 1.43069 11.8264C1.49928 12.4595 1.62776 12.8268 1.82895 13.1039C1.98052 13.3125 2.16463 13.4966 2.37325 13.6482C2.65034 13.8494 3.01764 13.9779 3.65076 14.0465C3.81478 14.0642 3.99127 14.0774 4.1828 14.0873V1.91166Z',
    ] },
    check14: { vb: 14, paths: [
      'M11.5635 4.58984L7.61426 9.07715C7.35154 9.37561 7.11346 9.64812 6.89453 9.84668C6.66593 10.054 6.38519 10.2506 6.01465 10.3164C5.82079 10.3508 5.62207 10.3529 5.42773 10.3213C5.0561 10.2609 4.77266 10.0674 4.54102 9.86328C4.31926 9.66791 4.07752 9.39911 3.81055 9.10449L2.44531 7.59863L3.55664 6.59082L4.92188 8.09766C5.21256 8.41844 5.38878 8.61191 5.53223 8.73828C5.61022 8.80699 5.65253 8.83192 5.66895 8.83984C5.69648 8.84429 5.72449 8.84467 5.75195 8.83984C5.72657 8.84451 5.75564 8.85422 5.88672 8.73535C6.02833 8.60692 6.20225 8.41088 6.48828 8.08594L10.4385 3.59961L11.5635 4.58984Z',
    ] },
    chevronLeft14: { vb: 14, paths: [
      'M8.5 2.15137L8.07617 2.57617L5.34863 5.30273C5.09294 5.55843 4.86618 5.78438 4.70215 5.98828C4.53117 6.20088 4.38244 6.44405 4.33398 6.75C4.30778 6.91565 4.30778 7.08435 4.33398 7.25C4.38244 7.55595 4.53117 7.79912 4.70215 8.01172C4.86618 8.21561 5.09294 8.44157 5.34863 8.69727L8.07617 11.4238L8.5 11.8486L9.34863 11L8.92383 10.5762L6.19727 7.84863C5.92268 7.57405 5.75151 7.40124 5.6377 7.25977C5.53096 7.12709 5.52187 7.07728 5.51953 7.0625C5.51297 7.02105 5.51297 6.97895 5.51953 6.9375C5.52187 6.92272 5.53096 6.87291 5.6377 6.74023C5.75152 6.59876 5.92268 6.42595 6.19727 6.15137L8.92383 3.42383L9.34863 3L8.5 2.15137Z',
    ] },
    chevronRight14: { vb: 14, paths: [
      'M5.5 2.15137L5.92383 2.57617L8.65137 5.30273C8.90706 5.55843 9.13382 5.78438 9.29785 5.98828C9.46883 6.20088 9.61756 6.44405 9.66602 6.75C9.69222 6.91565 9.69222 7.08435 9.66602 7.25C9.61756 7.55595 9.46883 7.79912 9.29785 8.01172C9.13382 8.21561 8.90706 8.44157 8.65137 8.69727L5.92383 11.4238L5.5 11.8486L4.65137 11L5.07617 10.5762L7.80273 7.84863C8.07732 7.57405 8.24849 7.40124 8.3623 7.25977C8.46904 7.12709 8.47813 7.07728 8.48047 7.0625C8.48703 7.02105 8.48703 6.97895 8.48047 6.9375C8.47813 6.92272 8.46904 6.87291 8.3623 6.74023C8.24848 6.59876 8.07732 6.42595 7.80273 6.15137L5.07617 3.42383L4.65137 3L5.5 2.15137Z',
    ] },
    triangleRight14: { vb: 14, paths: [
      'M4.25 2.82782L4.25 11.1722C4.25 11.6622 4.84243 11.9076 5.18891 11.5611L9.36109 7.38891C9.57588 7.17412 9.57588 6.82588 9.36109 6.61109L5.18891 2.43891C4.84243 2.09243 4.25 2.33782 4.25 2.82782Z',
    ] },
    chevronUp: { vb: 14, paths: [
      'M2.15137 8.5L2.57617 8.07617L5.30273 5.34863C5.55843 5.09294 5.78438 4.86618 5.98828 4.70215C6.20088 4.53117 6.44405 4.38244 6.75 4.33398C6.91565 4.30778 7.08435 4.30778 7.25 4.33398C7.55595 4.38244 7.79912 4.53117 8.01172 4.70215C8.21561 4.86618 8.44157 5.09294 8.69727 5.34863L11.4238 8.07617L11.8486 8.5L11 9.34863L10.5762 8.92383L7.84863 6.19727C7.57405 5.92269 7.40124 5.75152 7.25977 5.6377C7.12709 5.53096 7.07728 5.52187 7.0625 5.51953C7.02105 5.51297 6.97895 5.51297 6.9375 5.51953C6.92272 5.52187 6.87291 5.53096 6.74023 5.6377C6.59876 5.75152 6.42595 5.92268 6.15137 6.19727L3.42383 8.92383L3 9.34863L2.15137 8.5Z',
    ] },
    close16: { vb: 16, paths: [
      'M14.1168 13.197L13.197 14.1167L1.8833 2.80303L2.80309 1.88324L14.1168 13.197Z',
      'M13.197 1.88326L14.1168 2.80305L2.80309 14.1168L1.8833 13.197L13.197 1.88326Z',
    ] },
    close14: { vb: 14, paths: [
      'M10.6074 4.40278L8.00975 6.99973L10.6074 9.59739L9.59736 10.6074L6.9997 8.00978L4.40274 10.6074L3.3927 9.59739L5.98966 6.99973L3.3927 4.40278L4.40274 3.39273L6.9997 5.98969L9.59736 3.39273L10.6074 4.40278Z',
    ] },
    copy16: { vb: 16, paths: [
      'M6.14929 4.02032C7.11197 4.02032 7.87983 4.02016 8.49597 4.07598C9.12128 4.13269 9.65792 4.25188 10.1415 4.53106C10.7202 4.8653 11.2008 5.3459 11.535 5.92462C11.8142 6.40818 11.9334 6.94481 11.9901 7.57012C12.0459 8.18625 12.0458 8.95419 12.0458 9.9168C12.0458 10.8795 12.0459 11.6473 11.9901 12.2635C11.9334 12.8888 11.8142 13.4254 11.535 13.909C11.2008 14.4877 10.7202 14.9683 10.1415 15.3025C9.65792 15.5817 9.12128 15.7009 8.49597 15.7576C7.87984 15.8134 7.11196 15.8133 6.14929 15.8133C5.18667 15.8133 4.41874 15.8134 3.80261 15.7576C3.1773 15.7009 2.64067 15.5817 2.1571 15.3025C1.5784 14.9683 1.09778 14.4877 0.76355 13.909C0.484366 13.4254 0.365184 12.8888 0.308472 12.2635C0.252649 11.6473 0.252808 10.8795 0.252808 9.9168C0.252808 8.95418 0.252664 8.18625 0.308472 7.57012C0.365184 6.94481 0.484366 6.40818 0.76355 5.92462C1.09777 5.34589 1.57839 4.86529 2.1571 4.53106C2.64067 4.25188 3.1773 4.13269 3.80261 4.07598C4.41874 4.02017 5.18666 4.02032 6.14929 4.02032ZM6.14929 5.37774C5.16181 5.37774 4.46634 5.37761 3.92566 5.42657C3.39434 5.47472 3.07859 5.56574 2.83582 5.70587C2.4632 5.92106 2.15354 6.2307 1.93835 6.60333C1.79823 6.8461 1.70721 7.16185 1.65906 7.69317C1.6101 8.23385 1.61023 8.92933 1.61023 9.9168C1.61023 10.9043 1.61009 11.5998 1.65906 12.1404C1.70721 12.6717 1.79823 12.9875 1.93835 13.2303C2.15356 13.6029 2.46321 13.9126 2.83582 14.1277C3.07859 14.2679 3.39434 14.3589 3.92566 14.407C4.46634 14.456 5.16182 14.4559 6.14929 14.4559C7.13682 14.4559 7.83224 14.456 8.37292 14.407C8.90425 14.3589 9.21999 14.2679 9.46277 14.1277C9.83535 13.9126 10.145 13.6029 10.3602 13.2303C10.5004 12.9875 10.5914 12.6717 10.6395 12.1404C10.6885 11.5998 10.6884 10.9043 10.6884 9.9168C10.6884 8.92934 10.6885 8.23384 10.6395 7.69317C10.5914 7.16185 10.5004 6.8461 10.3602 6.60333C10.1451 6.23071 9.83536 5.92107 9.46277 5.70587C9.21999 5.56574 8.90424 5.47472 8.37292 5.42657C7.83224 5.3776 7.13682 5.37774 6.14929 5.37774ZM9.80164 0.367975C10.7638 0.367975 11.5314 0.36788 12.1473 0.423639C12.7726 0.480307 13.3093 0.598759 13.7928 0.877741C14.3717 1.21192 14.8521 1.69355 15.1864 2.27227C15.4655 2.75574 15.5857 3.29164 15.6425 3.9168C15.6983 4.53301 15.6971 5.3016 15.6971 6.26446V7.82989C15.6971 8.29264 15.6989 8.58993 15.6649 8.84844C15.4668 10.3525 14.401 11.5738 12.9833 11.9988V10.5467C13.6973 10.1903 14.2105 9.49662 14.3192 8.67169C14.3387 8.52347 14.3407 8.3358 14.3407 7.82989V6.26446C14.3407 5.27706 14.3398 4.58149 14.2909 4.04083C14.2428 3.50968 14.1526 3.19372 14.0126 2.95098C13.7974 2.57849 13.4876 2.26869 13.1151 2.05352C12.8724 1.91347 12.5564 1.82237 12.0253 1.77423C11.4847 1.72528 10.7888 1.7254 9.80164 1.7254H7.71472C6.7562 1.72558 5.92665 2.27697 5.52332 3.07891H4.07019C4.54221 1.51132 5.9932 0.368186 7.71472 0.367975H9.80164Z',
    ] },
    refresh16: { vb: 16, paths: [
      'M7.92136 0.349152C10.3744 0.349234 12.5564 1.5052 13.9557 3.29894L15.1281 2.12759C15.3303 1.92546 15.6767 2.06943 15.6767 2.35538V5.53923C15.6766 5.71626 15.5329 5.85976 15.3559 5.86002H12.171C11.8854 5.8597 11.7426 5.51465 11.9443 5.31249L12.9641 4.29056C11.8237 2.74305 9.98908 1.74106 7.92136 1.74097C4.46436 1.74097 1.66233 4.543 1.66233 8C1.66233 11.457 4.46436 14.259 7.92136 14.259C11.3782 14.2589 14.1804 11.4569 14.1804 8H15.5722C15.5722 12.2251 12.1465 15.6507 7.92136 15.6508C3.69614 15.6508 0.270508 12.2252 0.270508 8C0.270508 3.77478 3.69614 0.349152 7.92136 0.349152Z',
    ] },
    refresh14: { vb: 14, paths: [
      'M1.272 6.21348C1.70645 3.08888 4.59169 0.908064 7.71634 1.34239C8.95495 1.51469 10.0438 2.07331 10.8814 2.87755L11.9458 1.81407C12.1347 1.6255 12.4572 1.75911 12.4575 2.02598V5.08751C12.4574 5.25303 12.3233 5.38731 12.1577 5.38731H9.0972C8.82993 5.38731 8.69629 5.06361 8.88528 4.87462L10.0327 3.72618C9.3732 3.09994 8.52006 2.66569 7.5513 2.53087C5.08313 2.18779 2.80376 3.91044 2.46048 6.37852C2.11747 8.84665 3.84009 11.1261 6.30814 11.4693C8.77612 11.8121 11.0557 10.0896 11.399 7.62169L11.9937 7.70372L12.5874 7.78673C12.153 10.9112 9.26756 13.0919 6.1431 12.6578C3.01854 12.2234 0.837738 9.33809 1.272 6.21348Z',
    ] },
    like16: { vb: 16, paths: [
      'M8.27868 0.811572C8.81991 0.142194 9.79022 0.0421835 10.4538 0.557601L10.5823 0.669306L10.6066 0.693544L10.6097 0.695652L10.6392 0.725159C11.355 1.44679 11.6337 2.49468 11.3716 3.47669L11.3706 3.48091L11.3611 3.51674L11.3601 3.51885L10.889 5.22604C10.8796 5.25997 10.8707 5.29157 10.8627 5.32088C10.8934 5.32095 10.927 5.32194 10.9628 5.32194H11.9007C12.4264 5.32194 12.7831 5.319 13.0651 5.36725C14.8182 5.66719 15.9851 7.34568 15.6565 9.09357C15.6036 9.37487 15.477 9.7092 15.294 10.2022L14.3371 12.7798C14.1402 13.3104 13.9774 13.7518 13.8102 14.1024C13.6376 14.4645 13.4386 14.7793 13.1442 15.0424C12.9712 15.197 12.7802 15.3303 12.5751 15.4386C12.226 15.6231 11.8608 15.7 11.4612 15.7358C11.0743 15.7705 10.6035 15.7695 10.0375 15.7695H4.87377C4.08053 15.7695 3.42928 15.7702 2.90734 15.7137C2.37212 15.6557 1.88991 15.5311 1.46676 15.2237C1.22415 15.0474 1.01078 14.8339 0.834466 14.5914C0.527021 14.1682 0.401373 13.686 0.343384 13.1508C0.286822 12.6287 0.287531 11.9769 0.287531 11.1833V9.51405C0.287531 8.84778 0.281347 8.36714 0.399237 7.9565C0.671152 7.00935 1.41115 6.26832 2.35829 5.99638C2.76894 5.87849 3.24958 5.88573 3.91585 5.88573C4.11983 5.88573 4.14548 5.88319 4.16244 5.88046C4.23532 5.86863 4.30409 5.83663 4.35845 5.78667C4.3711 5.77504 4.38761 5.75604 4.51442 5.59488L8.25655 0.838972L8.2576 0.837918L8.27868 0.811572ZM1.69122 11.1833C1.69122 12.0082 1.69217 12.5711 1.73865 13.0001C1.78371 13.4157 1.86473 13.6221 1.96943 13.7662C2.0592 13.8898 2.16733 13.9989 2.29085 14.0887C2.43501 14.1934 2.64216 14.2744 3.05803 14.3195C3.45897 14.3629 3.97637 14.3656 4.7157 14.3659C4.30801 13.8053 4.06453 13.1171 4.06444 12.371V8.59406H5.46813V12.371C5.46838 13.4733 6.36166 14.3669 7.46407 14.3669H10.0375C10.6286 14.3669 11.0269 14.3663 11.3369 14.3385C11.6339 14.3118 11.7956 14.2638 11.9196 14.1983C12.0241 14.1431 12.1213 14.0747 12.2094 13.996C12.314 13.9025 12.4151 13.7678 12.5435 13.4986C12.6774 13.2176 12.8162 12.845 13.0219 12.2909L13.9788 9.71322C14.1848 9.15816 14.2531 8.96731 14.2781 8.83433C14.4618 7.85692 13.8093 6.91895 12.8291 6.75092C12.6957 6.7281 12.4928 6.72458 11.9007 6.72458H10.9628C10.7737 6.72458 10.5693 6.72657 10.4 6.70666C10.2211 6.68562 9.96702 6.63024 9.74771 6.43161C9.64454 6.33811 9.55957 6.2261 9.4969 6.10177C9.3639 5.83784 9.37799 5.57899 9.40521 5.40097C9.431 5.23261 9.48672 5.03616 9.53694 4.85404L10.008 3.14579L10.0175 3.11102C10.1488 2.61338 10.0078 2.08338 9.64654 1.71681L9.6086 1.67887L9.55064 1.64304C9.48795 1.62043 9.41425 1.63814 9.36938 1.69362L9.35779 1.70627L9.35884 1.70732L5.61672 6.46217C5.51822 6.58735 5.42237 6.7133 5.30689 6.81942C5.05075 7.05471 4.73126 7.20939 4.38796 7.26519C4.23315 7.29032 4.07513 7.28837 3.91585 7.28837C3.15356 7.28837 2.91916 7.2957 2.7461 7.34528C2.26364 7.48379 1.88564 7.86081 1.74708 8.34325C1.69738 8.51636 1.69122 8.7511 1.69122 9.51405V11.1833Z',
    ] },
    like16: { vb: 16, paths: [
      'M14.0593 12.922L15.0976 10.1247C15.3087 9.5559 15.4143 9.27138 15.4566 9.04658C15.7349 7.56751 14.7472 6.14737 13.2637 5.89357C13.0382 5.85499 12.7348 5.85499 12.1281 5.85499H11.1099C10.6615 5.85499 10.4372 5.85499 10.3034 5.73376C10.2607 5.69508 10.2255 5.64885 10.1995 5.5974C10.1182 5.43613 10.1778 5.21997 10.297 4.78765L10.8081 2.93419L10.819 2.89456C11.0336 2.09024 10.8051 1.23244 10.2189 0.64139L10.1898 0.612405L10.1692 0.592068C9.77357 0.210076 9.13559 0.249344 8.78983 0.676966L8.77186 0.699678L4.71076 5.86083C4.52965 6.09101 4.38573 6.35138 4.38573 6.64427V12.7431C4.38573 14.3601 5.69654 15.6709 7.31351 15.6709L10.1068 15.6709C11.3628 15.6709 11.9908 15.6709 12.5043 15.3995C12.6723 15.3107 12.8289 15.2018 12.9706 15.0752C13.4037 14.6882 13.6222 14.0995 14.0593 12.922Z',
      'M2.91388 13.2113C2.91388 14.6907 4.08499 15.5536 4.08499 15.5536H2.65606C1.46328 15.5536 0.496338 14.5866 0.496338 13.3938V8.34439C0.496338 7.15161 1.46328 6.18467 2.65606 6.18467H2.91388V13.2113Z',
    ] },
    dislike16: { vb: 16, paths: [
      'M7.72451 15.1086C7.18929 15.7705 6.22975 15.8694 5.57357 15.3597L5.44643 15.2492L5.42247 15.2253L5.41934 15.2232L5.39016 15.194C4.68239 14.4804 4.40679 13.4441 4.66589 12.473L4.66693 12.4689L4.67631 12.4334L4.67735 12.4314L5.14318 10.7431C5.15243 10.7096 5.1613 10.6783 5.16923 10.6493C5.13878 10.6493 5.10558 10.6483 5.07023 10.6483H4.14274C3.62288 10.6483 3.27015 10.6512 2.9912 10.6035C1.25757 10.3069 0.103662 8.64702 0.42863 6.91854C0.480965 6.64037 0.606164 6.30975 0.787119 5.82223L1.73336 3.27321C1.92812 2.74852 2.08912 2.31209 2.25442 1.96535C2.42515 1.60724 2.62191 1.29594 2.91304 1.03578C3.08408 0.882951 3.273 0.751121 3.47579 0.643944C3.82102 0.461504 4.18214 0.38551 4.57731 0.350066C4.95993 0.315784 5.42553 0.316718 5.98521 0.316718H11.0916C11.876 0.316718 12.52 0.31607 13.0362 0.37195C13.5655 0.429293 14.0423 0.552534 14.4608 0.856536C14.7007 1.03085 14.9117 1.24193 15.086 1.48181C15.3901 1.90027 15.5143 2.37709 15.5717 2.90638C15.6276 3.42269 15.6269 4.06721 15.6269 4.85202V6.50274C15.6269 7.1616 15.633 7.6369 15.5164 8.04299C15.2475 8.97962 14.5158 9.71242 13.5791 9.98133C13.173 10.0979 12.6977 10.0908 12.0389 10.0908C11.8372 10.0908 11.8118 10.0933 11.795 10.096C11.723 10.1077 11.6549 10.1393 11.6012 10.1887C11.5887 10.2002 11.5724 10.219 11.447 10.3784L7.74639 15.0815L7.74535 15.0825L7.72451 15.1086ZM14.2388 4.85202C14.2388 4.03628 14.2379 3.47965 14.1919 3.05541C14.1473 2.64443 14.0672 2.4403 13.9637 2.29779C13.8749 2.17562 13.768 2.06769 13.6458 1.9789C13.5033 1.87532 13.2984 1.79523 12.8872 1.75067C12.4907 1.70773 11.979 1.70511 11.2479 1.70482C11.6511 2.25917 11.8918 2.93968 11.8919 3.67755V7.41251H10.5038V3.67755C10.5036 2.58745 9.62023 1.70378 8.53007 1.70378H5.98521C5.40065 1.70378 5.00679 1.70442 4.70028 1.73192C4.40651 1.7583 4.24662 1.80571 4.12399 1.87052C4.02069 1.92511 3.92452 1.99276 3.8374 2.07061C3.73401 2.16306 3.634 2.2962 3.50705 2.56249C3.37462 2.84027 3.23734 3.20873 3.03393 3.75675L2.08768 6.30578C1.88395 6.85467 1.81646 7.0434 1.79172 7.1749C1.61005 8.14146 2.25533 9.06902 3.22464 9.23517C3.35654 9.25774 3.55717 9.26123 4.14274 9.26123H5.07023C5.25717 9.26123 5.4593 9.25926 5.62672 9.27894C5.80364 9.29975 6.05492 9.35452 6.27179 9.55094C6.37381 9.6434 6.45784 9.75417 6.51982 9.87712C6.65133 10.1381 6.6374 10.3941 6.61048 10.5701C6.58498 10.7366 6.52988 10.9309 6.48022 11.111L6.01439 12.8003L6.00501 12.8347C5.87513 13.3268 6.01464 13.8509 6.37184 14.2134L6.40935 14.2509L6.46667 14.2863C6.52866 14.3087 6.60155 14.2912 6.64591 14.2363L6.65738 14.2238L6.65633 14.2228L10.3569 9.52072C10.4543 9.39693 10.5491 9.27238 10.6633 9.16744C10.9166 8.93476 11.2325 8.7818 11.572 8.72662C11.7251 8.70177 11.8814 8.70369 12.0389 8.70369C12.7927 8.70369 13.0245 8.69645 13.1956 8.64742C13.6727 8.51045 14.0465 8.13761 14.1836 7.66053C14.2327 7.48935 14.2388 7.25721 14.2388 6.50274V4.85202Z',
    ] },
    dislike16: { vb: 16, paths: [
      'M1.92838 3.06811L0.88799 5.87104C0.676449 6.44097 0.570628 6.72606 0.52825 6.95131C0.249414 8.43336 1.2391 9.85637 2.72555 10.1107C2.95149 10.1493 3.25549 10.1493 3.86348 10.1493H4.88371C5.33306 10.1493 5.55774 10.1493 5.69187 10.2708C5.73467 10.3096 5.76994 10.3559 5.79593 10.4074C5.87738 10.569 5.81766 10.7856 5.69821 11.2188L5.18609 13.076L5.17522 13.1157C4.9602 13.9217 5.1891 14.7812 5.7765 15.3735L5.80568 15.4025L5.82635 15.4229C6.22273 15.8056 6.862 15.7663 7.20846 15.3378L7.22647 15.315L11.2958 10.1435C11.4772 9.91284 11.6214 9.65195 11.6214 9.35847V3.24734C11.6214 1.62711 10.308 0.313655 8.68776 0.313655L5.88886 0.313654C4.63032 0.313654 4.00105 0.313654 3.48649 0.585577C3.31815 0.674536 3.16127 0.783647 3.01929 0.910507C2.58531 1.29828 2.36633 1.88824 1.92838 3.06811Z',
      'M13.0963 2.77815C13.0963 1.29585 11.9228 0.431205 11.9228 0.431205H13.3546C14.5498 0.431205 15.5187 1.4001 15.5187 2.59529V7.65491C15.5187 8.8501 14.5498 9.81899 13.3546 9.81899H13.0963V2.77815Z',
    ] },
    share16: { vb: 16, paths: [
      'M7.95889 1.52285C7.95888 0.826234 8.76055 0.467983 9.27669 0.875208L9.37524 0.967191L15.1317 7.18358C15.5582 7.64419 15.5582 8.35614 15.1317 8.81676L9.37524 15.0331C8.87034 15.578 7.95888 15.2205 7.95889 14.4775V10.8207C7.10614 10.8432 6.31361 10.9316 5.45468 11.2515C4.39484 11.6463 3.18248 12.413 1.64676 13.9425C1.4533 14.135 1.18329 14.1696 0.969086 14.0908C0.74748 14.0091 0.547307 13.7879 0.54859 13.4844L0.55516 13.1315C0.618924 11.3494 1.11153 9.29838 2.27656 7.63787C3.45289 5.96147 5.29554 4.71635 7.95889 4.54797V1.52285ZM9.20911 5.13366C9.20899 5.50567 8.9031 5.77687 8.56523 5.77755C5.99383 5.78282 4.33736 6.8762 3.29964 8.35496C2.54519 9.43014 2.10739 10.7283 1.9152 11.9939C3.04749 11.0323 4.0569 10.4385 5.01917 10.0801C6.29638 9.60449 7.4406 9.56343 8.56429 9.56295C8.9178 9.5628 9.20894 9.84909 9.20911 10.2068L9.20817 13.3737L14.1837 8.00017L9.20817 2.62571L9.20911 5.13366Z',
    ] },
    think14: { vb: 14, paths: [
      'M7.06431 5.93342C7.68763 5.93342 8.19307 6.43904 8.19322 7.06233C8.19322 7.68573 7.68772 8.19123 7.06431 8.19123C6.44099 8.19113 5.9354 7.68567 5.9354 7.06233C5.93555 6.43911 6.44108 5.93353 7.06431 5.93342Z',
      'M8.6815 0.963693C10.1169 0.447019 11.6266 0.374829 12.5633 1.31135C13.5 2.24805 13.4277 3.75776 12.911 5.19319C12.7126 5.74431 12.4386 6.31796 12.0965 6.89729C12.4969 7.54638 12.8141 8.19018 13.036 8.80647C13.5527 10.2419 13.6251 11.7516 12.6883 12.6883C11.7516 13.625 10.242 13.5527 8.8065 13.036C8.19022 12.8141 7.54641 12.4969 6.89732 12.0965C6.31797 12.4386 5.74435 12.7125 5.19322 12.911C3.75777 13.4276 2.2481 13.5 1.31138 12.5633C0.374859 11.6266 0.447049 10.1168 0.963724 8.68147C1.17185 8.10338 1.46321 7.50063 1.82896 6.8924C1.52182 6.35711 1.27235 5.82825 1.08872 5.31819C0.572068 3.88278 0.499714 2.37306 1.43638 1.43635C2.37308 0.499655 3.8828 0.572044 5.31822 1.08869C5.82828 1.27232 6.35715 1.5218 6.89243 1.82893C7.50066 1.46318 8.10341 1.17181 8.6815 0.963693ZM11.3573 8.01154C10.9083 8.62253 10.3901 9.22873 9.80943 9.8094C9.22877 10.3901 8.62255 10.9083 8.01158 11.3572C8.4257 11.5841 8.8287 11.7688 9.21275 11.9071C10.5456 12.3868 11.4246 12.2547 11.8397 11.8397C12.2548 11.4246 12.3869 10.5456 11.9071 9.21272C11.7688 8.82866 11.5841 8.42568 11.3573 8.01154ZM2.56529 8.02912C2.37344 8.39322 2.21495 8.74796 2.09263 9.08772C1.61291 10.4204 1.74512 11.2995 2.16001 11.7147C2.57505 12.1297 3.45415 12.2618 4.78697 11.7821C5.11057 11.6656 5.44786 11.5164 5.7938 11.3367C5.249 10.9223 4.70922 10.4533 4.19029 9.9344C3.57578 9.31987 3.03169 8.67633 2.56529 8.02912ZM6.90708 3.2469C6.24065 3.70479 5.5646 4.26321 4.91392 4.91389C4.26325 5.56456 3.70482 6.24063 3.24693 6.90705C3.72674 7.63325 4.32777 8.37459 5.03892 9.08576C5.64943 9.69627 6.28183 10.2265 6.90806 10.6678C7.59368 10.2025 8.2908 9.63076 8.96079 8.96076C9.6308 8.29075 10.2025 7.59366 10.6678 6.90803C10.2265 6.2818 9.69631 5.6494 9.08579 5.03889C8.37462 4.32773 7.63328 3.72672 6.90708 3.2469ZM11.7147 2.15998C11.2996 1.74509 10.4204 1.61288 9.08775 2.0926C8.74835 2.21479 8.39382 2.37271 8.03013 2.56428C8.67728 3.03065 9.31995 3.5758 9.93443 4.19026C10.4534 4.7092 10.9223 5.24896 11.3368 5.79377C11.5164 5.44785 11.6656 5.11052 11.7821 4.78694C12.2618 3.45416 12.1297 2.57502 11.7147 2.15998ZM4.91197 2.2176C3.57922 1.73788 2.70004 1.86995 2.28501 2.28498C1.87001 2.70003 1.73791 3.5792 2.21763 4.91194C2.31709 5.18822 2.44112 5.47427 2.58677 5.7674C3.01931 5.1887 3.51474 4.6158 4.06529 4.06526C4.61584 3.5147 5.18872 3.01928 5.76743 2.58674C5.47431 2.4411 5.18824 2.31706 4.91197 2.2176Z',
    ] },
    think16: { vb: 16, paths: [
      'M8.00192 6.64454C8.75026 6.64454 9.35732 7.25169 9.35739 8.00001C9.35739 8.74838 8.7503 9.35548 8.00192 9.35548C7.25367 9.35533 6.64743 8.74829 6.64743 8.00001C6.6475 7.25178 7.25371 6.64468 8.00192 6.64454Z',
      'M9.97165 1.29981C11.5853 0.718916 13.271 0.642197 14.3144 1.68555C15.3577 2.72902 15.2811 4.41466 14.7002 6.02833C14.4707 6.66561 14.1504 7.32937 13.75 8.00001C14.1504 8.67062 14.4707 9.33444 14.7002 9.97169C15.2811 11.5854 15.3578 13.271 14.3144 14.3145C13.271 15.3579 11.5854 15.2811 9.97165 14.7002C9.3344 14.4708 8.67059 14.1505 7.99997 13.75C7.32933 14.1505 6.66558 14.4708 6.02829 14.7002C4.41461 15.2811 2.72899 15.3578 1.68552 14.3145C0.642155 13.271 0.71887 11.5854 1.29977 9.97169C1.52915 9.33454 1.84865 8.67049 2.24899 8.00001C1.84866 7.32953 1.52915 6.66544 1.29977 6.02833C0.718852 4.41459 0.64207 2.729 1.68552 1.68555C2.72897 0.642112 4.41456 0.718887 6.02829 1.29981C6.66541 1.52918 7.32949 1.8487 7.99997 2.24903C8.67045 1.84869 9.33451 1.52919 9.97165 1.29981ZM12.9404 9.2129C12.4391 9.893 11.8616 10.5681 11.2148 11.2149C10.568 11.8616 9.89296 12.4391 9.21286 12.9404C9.62532 13.1579 10.0271 13.338 10.4121 13.4766C11.9146 14.0174 12.9172 13.8738 13.3955 13.3955C13.8737 12.9173 14.0174 11.9146 13.4765 10.4121C13.3379 10.0271 13.1578 9.62535 12.9404 9.2129ZM3.05856 9.2129C2.84121 9.62523 2.66197 10.0272 2.52341 10.4121C1.98252 11.9146 2.12627 12.9172 2.60446 13.3955C3.08278 13.8737 4.08544 14.0174 5.58786 13.4766C5.97264 13.338 6.37389 13.1577 6.7861 12.9404C6.10624 12.4393 5.43168 11.8614 4.78513 11.2149C4.13823 10.5679 3.55992 9.89313 3.05856 9.2129ZM7.99899 3.792C7.23179 4.31419 6.45306 4.95512 5.70407 5.70411C4.95509 6.45309 4.31415 7.23184 3.79196 7.99903C4.3143 8.76666 4.95471 9.54653 5.70407 10.2959C6.45309 11.0449 7.23271 11.6848 7.99997 12.207C8.76725 11.6848 9.54683 11.0449 10.2959 10.2959C11.0449 9.54686 11.6848 8.76729 12.207 8.00001C11.6848 7.23275 11.0449 6.45312 10.2959 5.70411C9.5465 4.95475 8.76662 4.31434 7.99899 3.792ZM5.58786 2.52344C4.08533 1.98255 3.08272 2.12625 2.60446 2.6045C2.12621 3.08275 1.98252 4.08536 2.52341 5.5879C2.66189 5.97253 2.8414 6.37409 3.05856 6.78614C3.55983 6.10611 4.1384 5.43189 4.78513 4.78516C5.43186 4.13843 6.10606 3.55987 6.7861 3.0586C6.37405 2.84144 5.97249 2.66192 5.58786 2.52344ZM13.3955 2.6045C12.9172 2.12631 11.9146 1.98257 10.4121 2.52344C10.0272 2.66201 9.62519 2.84125 9.21286 3.0586C9.8931 3.55996 10.5679 4.13827 11.2148 4.78516C11.8614 5.43172 12.4392 6.10627 12.9404 6.78614C13.1577 6.37393 13.338 5.97267 13.4765 5.5879C14.0174 4.08549 13.8736 3.08281 13.3955 2.6045Z',
    ] },
    agentPreset16: { vb: 16, paths: [
      'M12.2881 11.0425C12.6002 11.3723 13.0413 11.5786 13.5312 11.5786L13.5342 11.5776C13.1476 12.3233 12.6119 12.9785 11.9639 13.5005C10.9327 14.3309 9.6199 14.8286 8.19336 14.8286C7.29864 14.8285 6.45056 14.6313 5.6875 14.2808C6.08309 14.0281 6.36707 13.6189 6.45215 13.1392C6.99022 13.3561 7.57767 13.476 8.19336 13.4761C9.30019 13.4761 10.3157 13.0915 11.1152 12.4478C11.5935 12.0626 11.9924 11.5848 12.2881 11.0425ZM4.14746 4.36475C4.25569 4.83228 4.55488 5.2247 4.95898 5.4585C4.07956 6.30639 3.53144 7.49605 3.53125 8.81396C3.53125 9.69534 3.77613 10.5202 4.20117 11.2231C3.74959 11.3817 3.38395 11.7232 3.19531 12.1597C2.5541 11.2032 2.17969 10.052 2.17969 8.81396C2.17989 7.05087 2.93868 5.4646 4.14746 4.36475ZM8.19336 2.80029C8.85717 2.80029 9.49784 2.90834 10.0967 3.10791C12.3237 3.85044 13.9725 5.86061 14.1846 8.28369C13.9832 8.20048 13.7627 8.15382 13.5312 8.15381C13.2802 8.15381 13.042 8.20907 12.8271 8.30615C12.6281 6.47264 11.3666 4.95616 9.66895 4.39014C9.2063 4.236 8.70989 4.15186 8.19336 4.15186C7.96112 4.15189 7.7329 4.16981 7.50977 4.20264C7.51947 4.12886 7.52637 4.05348 7.52637 3.97705C7.52628 3.56604 7.3811 3.18914 7.13965 2.89404C7.48183 2.83352 7.83381 2.80033 8.19336 2.80029Z',
      'M9.1123 3.28271C9.11205 2.66858 8.61322 2.17041 7.99902 2.17041C7.38504 2.17067 6.88697 2.66874 6.88672 3.28271C6.88672 3.89691 7.38489 4.39574 7.99902 4.396C8.61338 4.396 9.1123 3.89707 9.1123 3.28271ZM10.3115 3.28271C10.3115 4.55981 9.27612 5.59521 7.99902 5.59521C6.72214 5.59496 5.6875 4.55965 5.6875 3.28271C5.68776 2.00599 6.7223 0.971447 7.99902 0.971191C9.27596 0.971191 10.3113 2.00584 10.3115 3.28271Z',
      'M4.62402 11.385C4.62377 10.7709 4.12494 10.2727 3.51074 10.2727C2.89676 10.273 2.39869 10.771 2.39844 11.385C2.39844 11.9992 2.89661 12.498 3.51074 12.4983C4.1251 12.4983 4.62402 11.9994 4.62402 11.385ZM5.82324 11.385C5.82324 12.6621 4.78784 13.6975 3.51074 13.6975C2.23386 13.6973 1.19922 12.6619 1.19922 11.385C1.19947 10.1083 2.23402 9.07374 3.51074 9.07349C4.78768 9.07349 5.82299 10.1081 5.82324 11.385Z',
      'M13.6006 11.385C13.6003 10.7709 13.1015 10.2727 12.4873 10.2727C11.8733 10.273 11.3753 10.771 11.375 11.385C11.375 11.9992 11.8732 12.498 12.4873 12.4983C13.1017 12.4983 13.6006 11.9994 13.6006 11.385ZM14.7998 11.385C14.7998 12.6621 13.7644 13.6975 12.4873 13.6975C11.2104 13.6973 10.1758 12.6619 10.1758 11.385C10.176 10.1083 11.2106 9.07374 12.4873 9.07349C13.7642 9.07349 14.7995 10.1081 14.7998 11.385Z',
    ] },
    browse16: { vb: 16, paths: [
      'M11.2426 4.80473V6.10551H4.75819V4.80473H11.2426Z',
      'M9.40858 7.84478V9.14557H4.75819V7.84478H9.40858Z',
      'M9.23438 0.546389C10.1941 0.546389 10.9683 0.544914 11.5859 0.611819C12.2161 0.680096 12.7634 0.825745 13.2393 1.17139C13.5172 1.3733 13.7619 1.61812 13.9639 1.896C14.3096 2.37183 14.4551 2.91922 14.5234 3.54932C14.5903 4.16686 14.5889 4.94133 14.5889 5.90088V10.0981C14.5889 11.0576 14.5903 11.8321 14.5234 12.4497C14.4552 13.0798 14.3094 13.6272 13.9639 14.103C13.7619 14.381 13.5172 14.6257 13.2393 14.8276C12.7633 15.1734 12.2163 15.3189 11.5859 15.3872C10.9683 15.4541 10.1942 15.4536 9.23438 15.4536H6.76563C5.80591 15.4536 5.03168 15.4541 4.41407 15.3872C3.78385 15.3189 3.23665 15.1734 2.76074 14.8276C2.48291 14.6257 2.23802 14.3809 2.03614 14.103C1.69066 13.6272 1.54483 13.0798 1.47657 12.4497C1.40973 11.8321 1.41114 11.0576 1.41114 10.0981V5.90088C1.41113 4.94132 1.40966 4.16686 1.47657 3.54932C1.54488 2.91921 1.69042 2.37184 2.03614 1.896C2.2381 1.61807 2.4828 1.37333 2.76074 1.17139C3.23665 0.825682 3.78386 0.680109 4.41407 0.611819C5.03168 0.544905 5.80591 0.546389 6.76563 0.546389H9.23438ZM6.76563 1.896C5.77586 1.896 5.0876 1.89738 4.55957 1.95459C4.0443 2.01043 3.76214 2.11349 3.55469 2.26416C3.39135 2.38284 3.24761 2.52662 3.12891 2.68994C2.97821 2.89736 2.8752 3.17967 2.81934 3.69483C2.76214 4.22279 2.76075 4.91131 2.76074 5.90088V10.0981C2.76074 11.0876 2.76221 11.7762 2.81934 12.3042C2.87516 12.8194 2.97829 13.1026 3.12891 13.3101C3.24754 13.4733 3.39147 13.6172 3.55469 13.7358C3.76213 13.8865 4.04438 13.9896 4.55957 14.0454C5.0876 14.1026 5.77586 14.103 6.76563 14.103H9.23438C10.2242 14.103 10.9124 14.1026 11.4404 14.0454C11.9556 13.9896 12.2379 13.8865 12.4453 13.7358C12.6086 13.6172 12.7525 13.4733 12.8711 13.3101C13.0217 13.1026 13.1248 12.8195 13.1807 12.3042C13.2378 11.7762 13.2393 11.0876 13.2393 10.0981V5.90088C13.2393 4.91131 13.2379 4.22279 13.1807 3.69483C13.1248 3.17969 13.0218 2.89736 12.8711 2.68994C12.7524 2.52667 12.6086 2.38281 12.4453 2.26416C12.2379 2.11355 11.9556 2.01041 11.4404 1.95459C10.9124 1.8974 10.2241 1.896 9.23438 1.896H6.76563Z',
    ] },
    link14: { vb: 14, paths: [
      'M8.19727 5.86969C9.2092 6.90067 9.20969 8.55271 8.19727 9.58338L6.88871 10.8919C5.85801 11.9039 4.20584 11.9037 3.17502 10.8919L3.10873 10.8243C2.09622 9.7934 2.09626 8.14148 3.10873 7.11058L4.36757 5.85174C4.28261 6.33758 4.30355 6.84354 4.44077 7.33362L3.89249 7.88053C3.30043 8.48348 3.30108 9.4507 3.89318 10.0536L3.94566 10.1061C4.54861 10.698 5.51521 10.6981 6.11808 10.1061L7.41283 8.81275C8.00484 8.21002 8.00504 7.24267 7.41352 6.63964L7.35966 6.58716C7.21975 6.44976 7.05995 6.34434 6.89009 6.27089L7.70009 5.4609C7.85176 5.55768 7.99607 5.67091 8.1296 5.80202L8.19727 5.86969Z',
      'M5.80913 8.12648C4.79584 7.09547 4.79591 5.44245 5.80913 4.41141C5.81733 4.40304 5.82707 4.39209 5.8409 4.37826L7.07833 3.14082C7.09224 3.12693 7.10311 3.11729 7.11148 3.10906C8.14253 2.09591 9.79557 2.09579 10.8266 3.10906L10.8908 3.17328C11.9041 4.20425 11.9039 5.85727 10.8908 6.88835L9.63193 8.14581C9.70566 7.66581 9.67564 7.16895 9.53456 6.68948L10.1063 6.11772C10.6989 5.51458 10.6992 4.54691 10.1063 3.94391L10.0552 3.8942C9.45215 3.30157 8.48446 3.30151 7.88142 3.8942L6.59358 5.18204C6.00081 5.78507 6.00092 6.75274 6.59358 7.35584L6.6433 7.40694C6.77998 7.54132 6.93555 7.64528 7.10112 7.71837L6.29251 8.52699C6.14446 8.43127 6.00395 8.31906 5.87335 8.1907L5.80913 8.12648Z',
    ] },
    link16: { vb: 16, paths: [
      'M9.94133 6.50173C11.3218 7.99603 11.3218 10.3011 9.94128 11.7954C9.88691 11.8542 9.82125 11.9196 9.72099 12.0198L7.75707 13.9838C7.65709 14.0838 7.592 14.1491 7.53334 14.2034C6.03906 15.5843 3.7327 15.5854 2.23827 14.2048C2.17933 14.1503 2.11374 14.0844 2.01315 13.9838C1.91318 13.8839 1.84922 13.8188 1.79495 13.7601C0.413857 12.2657 0.413909 9.95948 1.795 8.46503C1.84923 8.4064 1.91335 8.34115 2.01321 8.24129L3.79275 6.46313C3.71814 7.08101 3.75236 7.71445 3.90115 8.33518L3.00344 9.23151C2.89398 9.34097 2.8535 9.38307 2.82251 9.41658C1.93771 10.3744 1.93704 11.8514 2.82179 12.8092C2.85279 12.8427 2.89383 12.884 3.0034 12.9936C3.11272 13.1029 3.15429 13.1442 3.18777 13.1752C4.14561 14.0603 5.62381 14.0608 6.58178 13.1758C6.61532 13.1448 6.65722 13.1032 6.76685 12.9935L8.73077 11.0296C8.83999 10.9204 8.88142 10.8787 8.91238 10.8452C9.79744 9.88728 9.7969 8.40911 8.91173 7.45124C8.88074 7.41775 8.83944 7.3762 8.73011 7.26687C8.62082 7.15757 8.58061 7.11623 8.54712 7.08526C8.37347 6.92477 8.18243 6.79361 7.98088 6.69165L9.00289 5.66964C9.17506 5.78373 9.34035 5.91265 9.49663 6.05703C9.55538 6.11135 9.62026 6.17652 9.72036 6.27662C9.82094 6.3772 9.88686 6.4428 9.94133 6.50173Z',
      'M6.06816 9.49196C4.68626 7.99724 4.68667 5.68942 6.06885 4.19487C6.12268 4.13671 6.18789 4.07306 6.28706 3.9739L8.24541 2.01416C8.34478 1.91479 8.41018 1.85055 8.46845 1.79665C9.96301 0.414902 12.2689 0.414922 13.7635 1.79665C13.8217 1.85051 13.8866 1.91559 13.9858 2.01486C14.0849 2.11394 14.1502 2.17769 14.204 2.23583C15.5861 3.7304 15.5866 6.03823 14.2047 7.53291C14.1508 7.59125 14.0854 7.65638 13.9858 7.75595L12.1994 9.54098C12.2614 8.92982 12.2185 8.30587 12.0634 7.69657L12.9956 6.76573C13.1044 6.65692 13.1458 6.61529 13.1765 6.58205C14.0621 5.62404 14.0621 4.1454 13.1765 3.18738C13.1458 3.15419 13.104 3.1135 12.9956 3.00508C12.8877 2.89716 12.8471 2.85551 12.814 2.82485C11.8559 1.9389 10.376 1.93886 9.41794 2.82485C9.38479 2.85554 9.34381 2.89622 9.23564 3.00439L7.27728 4.96413C7.16875 5.07265 7.12708 5.11322 7.09636 5.14643C6.21074 6.10441 6.21153 7.58236 7.09705 8.5404C7.12775 8.57357 7.16826 8.61575 7.27659 8.72408C7.38456 8.83205 7.42647 8.87227 7.45958 8.90293C7.62849 9.0591 7.81309 9.1881 8.00856 9.28894L6.98795 10.3095C6.82111 10.1978 6.66052 10.0715 6.50872 9.93114C6.45057 9.87733 6.38547 9.81341 6.28637 9.71431C6.1871 9.61504 6.12202 9.55018 6.06816 9.49196Z',
    ] },
    rightUp14: { vb: 8, paths: [
      'M6.54199 8.62824C6.54199 8.44193 6.54146 8.28829 6.53906 8.15851L1.11719 13.5814L0.728516 13.1927L0.339844 12.803L5.76172 7.38019C5.63201 7.3778 5.47812 7.37824 5.29199 7.37824H1.43555V6.27863H5.29199C5.65471 6.27863 5.97167 6.27814 6.22852 6.30597C6.49541 6.33493 6.76232 6.3998 7.00293 6.57452C7.13452 6.67013 7.25108 6.78571 7.34668 6.9173C7.52157 7.15808 7.5863 7.4256 7.61523 7.69269C7.64305 7.94948 7.64258 8.26562 7.64258 8.62824V12.4857H6.54199V8.62824Z',
    ] },
    rightUp16: { vb: 16, paths: [
      'M13.588429 5.147807C13.588429 4.739638 13.587271 4.403003 13.582013 4.118684L1.703098 15.99968L0.85155 15.148178L0 14.294485L11.878915 2.413442C11.594721 2.408199 11.257569 2.409154 10.849776 2.409154H2.400594V0.000001H10.849776C11.644471 0.000001 12.338899 -0.001059 12.901622 0.059909C13.486363 0.123352 14.071136 0.265493 14.598303 0.648292C14.886598 0.857751 15.141981 1.110984 15.351433 1.399281C15.734578 1.926807 15.876362 2.512925 15.939743 3.098105C16.000775 3.660718 15.99968 4.353347 15.99968 5.147807V13.599133H13.588429V5.147807Z',
    ] },
    enhance16: { vb: 16, paths: [
      'M14.9943 1.92389V3.32428H1.00598V1.92389H14.9943Z',
      'M14.9943 5.50784V6.90823H1.00598V5.50784H14.9943Z',
      'M14.9943 9.09177V10.4922H1.00598V9.09177H14.9943Z',
      'M8.93274 12.6757V14.0761H1.00598V12.6757H8.93274Z',
    ] },
    warning16: { vb: 14, paths: [
      'M6.3002 3.32843L7.69986 3.32843L7.69986 7.79657H6.3002L6.3002 3.32843Z',
      'M6.3002 9.01935H7.69986V10.6711H6.3002V9.01935Z',
      'M12.6328 6.99976C12.6328 3.88874 10.111 1.36694 7 1.36694C3.88899 1.36695 1.3672 3.88875 1.36719 6.99976C1.36719 10.1108 3.88899 12.6326 7 12.6326C10.111 12.6326 12.6328 10.1108 12.6328 6.99976ZM13.8582 6.99976C13.8582 10.7873 10.7876 13.8579 7 13.8579C3.21244 13.8579 0.141846 10.7873 0.141846 6.99976C0.141857 3.2122 3.21245 0.141612 7 0.141602C10.7876 0.141602 13.8581 3.21219 13.8582 6.99976Z',
    ] },
    user16: { vb: 16, paths: [
      'M11.0307 5.46369C11.0305 3.78995 9.6734 2.43357 7.99961 2.43357C6.32601 2.43379 4.96972 3.79009 4.96949 5.46369C4.96949 7.13748 6.32587 8.49455 7.99961 8.49477C9.67354 8.49477 11.0307 7.13762 11.0307 5.46369ZM12.3163 5.46369C12.3163 7.84777 10.3837 9.78042 7.99961 9.78042C5.61572 9.7802 3.68288 7.84763 3.68288 5.46369C3.6831 3.07993 5.61586 1.14718 7.99961 1.14695C10.3836 1.14695 12.3161 3.0798 12.3163 5.46369Z',
      'M8.00002 10.3316C11.7343 10.3316 14.1864 11.8997 15.0387 14.4445L14.4292 14.6483L13.8197 14.8531C13.1955 12.9893 11.3673 11.6182 8.00002 11.6182C4.63277 11.6182 2.80455 12.9893 2.18031 14.8531L1.5708 14.6483L0.961304 14.4445C1.81368 11.8997 4.26579 10.3316 8.00002 10.3316Z',
    ] },
    send16: { vb: 16, paths: [
      'M8.3125 0.981587C8.66767 1.0545 8.97902 1.20558 9.2627 1.43374C9.48724 1.61438 9.73029 1.85933 9.97949 2.10854L14.707 6.83608L13.293 8.25014L9 3.95717V15.0431H7V3.95717L2.70703 8.25014L1.29297 6.83608L6.02051 2.10854C6.26971 1.85933 6.51277 1.61438 6.7373 1.43374C6.97662 1.24126 7.28445 1.04542 7.6875 0.981587C7.8973 0.94841 8.1031 0.956564 8.3125 0.981587Z',
    ] },
    stop16: { vb: 16, paths: [
      'M2 4.88C2 3.68009 2 3.08013 2.30557 2.65954C2.40426 2.52371 2.52371 2.40426 2.65954 2.30557C3.08013 2 3.68009 2 4.88 2H11.12C12.3199 2 12.9199 2 13.3405 2.30557C13.4763 2.40426 13.5957 2.52371 13.6944 2.65954C14 3.08013 14 3.68009 14 4.88V11.12C14 12.3199 14 12.9199 13.6944 13.3405C13.5957 13.4763 13.4763 13.5957 13.3405 13.6944C12.9199 14 12.3199 14 11.12 14H4.88C3.68009 14 3.08013 14 2.65954 13.6944C2.52371 13.5957 2.40426 13.4763 2.30557 13.3405C2 12.9199 2 12.3199 2 11.12V4.88Z',
    ] },
    paperclip16: { vb: 16, paths: [
      'M5.5498 9.75V5H6.9502V9.75C6.9502 10.3299 7.4201 10.7998 8 10.7998C8.5799 10.7998 9.0498 10.3299 9.0498 9.75V4.5C9.0498 2.9536 7.7964 1.7002 6.25 1.7002C4.7036 1.7002 3.4502 2.9536 3.4502 4.5V9.75C3.4502 12.2629 5.4871 14.2998 8 14.2998C10.5129 14.2998 12.5498 12.2629 12.5498 9.75V4H13.9502V9.75C13.9502 13.0361 11.2861 15.7002 8 15.7002C4.71391 15.7002 2.0498 13.0361 2.0498 9.75V4.5C2.04981 2.1804 3.9304 0.299806 6.25 0.299805C8.5696 0.299805 10.4502 2.1804 10.4502 4.5V9.75C10.4502 11.1031 9.3531 12.2002 8 12.2002C6.6469 12.2002 5.5498 11.1031 5.5498 9.75Z',
    ] },
    loading16: { vb: 16, paths: [
      'M2.871 13.1286C0.0387669 10.2962 0.0387669 5.70383 2.871 2.87141C5.70341 0.0390029 10.2957 0.0391154 13.1282 2.87141L12.1387 3.86094C9.85292 1.57538 6.1469 1.57596 3.86123 3.86163C1.57573 6.14732 1.57573 9.85269 3.86123 12.1384C6.1469 14.424 9.85292 14.4246 12.1387 12.1391L13.1282 13.1286C10.2957 15.9609 5.70341 15.961 2.871 13.1286Z',
    ] },
    download16: { vb: 16, paths: [
      'M15.3695 11.411L15.1234 12.8866C14.8869 14.3042 13.6603 15.3436 12.223 15.3436H3.77673C2.33958 15.3434 1.1128 14.3042 0.876343 12.8866L0.630249 11.411L2.05408 11.1747L2.29919 12.6493C2.41973 13.3713 3.04475 13.9001 3.77673 13.9003H12.223C12.9551 13.9002 13.58 13.3713 13.7006 12.6493L13.9457 11.1747L15.3695 11.411ZM8.72205 8.994C8.77717 8.93934 8.83792 8.88106 8.90271 8.81627L12.4828 5.23424L13.5043 6.25572L9.92224 9.8358C9.6395 10.1185 9.38763 10.3732 9.15857 10.5575C8.91892 10.7503 8.63953 10.9224 8.2865 10.9784C8.09711 11.0083 7.90363 11.0083 7.71423 10.9784C7.36106 10.9224 7.0809 10.7503 6.84119 10.5575C6.61215 10.3732 6.36022 10.1185 6.07751 9.8358L2.49646 6.25572L3.51697 5.23424L7.09705 8.81627C7.16219 8.88142 7.22331 8.94006 7.27869 8.99498V1.3065H8.72205V8.994Z',
    ] },
    play16: { vb: 16, paths: [
      'M14.1446 8C14.1446 4.6062 11.3938 1.85539 8 1.85539C4.6062 1.85539 1.85539 4.6062 1.85539 8C1.85539 11.3938 4.6062 14.1446 8 14.1446C11.3938 14.1446 14.1446 11.3938 14.1446 8ZM15.511 8C15.511 12.148 12.148 15.511 8 15.511C3.85202 15.511 0.489014 12.148 0.489014 8C0.489014 3.85202 3.85202 0.489014 8 0.489014C12.148 0.489014 15.511 3.85202 15.511 8Z',
      'M10.5617 8.42578C10.852 8.21614 10.852 7.78386 10.5617 7.57422L7.25708 5.18751C6.90974 4.93666 6.42436 5.18484 6.42436 5.61329V10.3867C6.42436 10.8152 6.90974 11.0633 7.25708 10.8125L10.5617 8.42578Z',
    ] },
    pause16: { vb: 16, paths: [
      'M14.1448 8.00024C14.1448 4.60644 11.394 1.85563 8.00024 1.85563C4.60644 1.85563 1.85563 4.60644 1.85563 8.00024C1.85563 11.394 4.60644 14.1448 8.00024 14.1448C11.394 14.1448 14.1448 11.394 14.1448 8.00024ZM15.5112 8.00024C15.5112 12.1482 12.1482 15.5112 8.00024 15.5112C3.85226 15.5112 0.489258 12.1482 0.489258 8.00024C0.489258 3.85226 3.85226 0.489258 8.00024 0.489258C12.1482 0.489258 15.5112 3.85226 15.5112 8.00024Z',
      'M7.14244 5.14258V10.8569H5.71387V5.14258H7.14244Z',
      'M10.286 5.14258V10.8569H8.85742V5.14258H10.286Z',
    ] },
    fullscreen16: { vb: 16, paths: [
      'M2.58875 12.3407L6.59167 8.33777L7.66296 9.40808L3.66003 13.411H7.99988V14.8065H3.05457C2.02633 14.8065 1.19324 13.9734 1.19324 12.9452V7.99988H2.58875V12.3407Z',
      'M12.9452 1.19324C13.9734 1.19324 14.8065 2.02633 14.8065 3.05457V7.99988H13.411V3.66003L9.40808 7.66296L8.33777 6.59167L12.3407 2.58875H7.99988V1.19324H12.9452Z',
    ] },
    code16: { vb: 16, paths: [
      'M12.3368 1.53569L11.931 4.43172H14.8086V5.79673H11.7404L11.1962 9.67859H14.2839V11.0436H11.0056L10.4994 14.6529L9.14873 14.4643L9.62731 11.0436H5.75876L5.25252 14.6529L3.90186 14.4643L4.38043 11.0436H1.69141V9.67859H4.57104L5.11417 5.79673H2.21609V4.43172H5.30581L5.73724 1.34713L7.08995 1.53569L6.68414 4.43172H10.5527L10.9841 1.34713L12.3368 1.53569ZM5.94937 9.67859H9.81791L10.361 5.79673H6.49353L5.94937 9.67859Z',
    ] },
    cordisPlugin14: { vb: 14, paths: [
      'M3.03426 5.66661L1.70084 7.00003L3.0315 8.33069L2.14762 9.21457L-0.0669245 7.00003L2.15038 4.78273L3.03426 5.66661ZM7 14.067L4.77924 11.8462L5.66313 10.9623L7 12.2992L8.33342 10.9658L9.2173 11.8496L7 14.067ZM11.8489 9.21803L10.965 8.33414L12.2992 7.00003L10.9623 5.66316L11.8462 4.77927L14.0669 7.00003L11.8489 9.21803ZM8.33066 3.03153L7 1.70087L5.66589 3.03498L4.782 2.1511L7 -0.0668945L9.21454 2.14765L8.33066 3.03153Z',
    ] },
    api14: { vb: 14, paths: [
      { transform: 'translate(0.6689 1.073)', d: 'M11.4818 5.57813C11.4818 4.45301 11.4807 3.66237 11.4075 3.05908C11.3359 2.46953 11.2024 2.13852 10.9939 1.89441C10.9247 1.81341 10.8493 1.73801 10.7683 1.66882C10.5242 1.46033 10.1932 1.32686 9.60364 1.25525C9.00034 1.18198 8.20974 1.18091 7.0846 1.18091L5.57813 1.18091C4.45301 1.18091 3.66238 1.18198 3.05908 1.25525C2.46953 1.32686 2.13852 1.46033 1.89441 1.66882C1.81341 1.73801 1.73801 1.81341 1.66882 1.89441C1.46033 2.13852 1.32686 2.46953 1.25525 3.05908C1.18198 3.66238 1.18091 4.45301 1.18091 5.57813L1.18091 6.2771C1.18091 7.40218 1.18197 8.19288 1.25525 8.79614C1.32687 9.38553 1.46036 9.71674 1.66882 9.96082C1.73797 10.0417 1.81347 10.1173 1.89441 10.1864C2.13851 10.3948 2.46965 10.5275 3.05908 10.5991C3.66238 10.6724 4.45298 10.6735 5.57813 10.6735L7.0846 10.6735C8.20977 10.6735 9.00033 10.6724 9.60364 10.5991C10.1931 10.5275 10.5242 10.3948 10.7683 10.1864C10.8493 10.1173 10.9247 10.0417 10.9939 9.96082C11.2024 9.71674 11.3358 9.38553 11.4075 8.79614C11.4808 8.19288 11.4818 7.40218 11.4818 6.2771L11.4818 5.57813ZM12.6627 6.2771C12.6627 7.37222 12.6637 8.247 12.5798 8.93799C12.4942 9.64284 12.3133 10.2359 11.8928 10.7282C11.7834 10.8562 11.6637 10.9751 11.5356 11.0845C11.0434 11.5049 10.4511 11.6867 9.74634 11.7723C9.05525 11.8563 8.17999 11.8552 7.0846 11.8552L5.57813 11.8552C4.48273 11.8552 3.60747 11.8563 2.91638 11.7723C2.21157 11.6867 1.61933 11.5049 1.12708 11.0845C0.99901 10.9751 0.879281 10.8562 0.769898 10.7282C0.349454 10.2359 0.168506 9.64284 0.0828864 8.93799C-0.00101964 8.247 4.88512e-07 7.37222 6.47206e-07 6.2771L6.47206e-07 5.57813C6.47206e-07 4.48273 -0.00106163 3.60747 0.0828864 2.91638C0.168502 2.21168 0.349594 1.61928 0.769898 1.12708C0.879302 0.998981 0.998981 0.879302 1.12708 0.769898C1.61928 0.349594 2.21168 0.168502 2.91638 0.0828864C3.60747 -0.00106163 4.48273 6.47206e-07 5.57813 6.47206e-07L7.0846 6.47206e-07C8.17999 6.47206e-07 9.05525 -0.00106163 9.74634 0.0828864C10.451 0.168505 11.0434 0.349587 11.5356 0.769898C11.6637 0.879302 11.7834 0.998981 11.8928 1.12708C12.3131 1.61928 12.4942 2.21169 12.5798 2.91638C12.6638 3.60747 12.6627 4.48273 12.6627 5.57813L12.6627 6.2771Z' },
      { transform: 'translate(0.6689 1.073)', d: 'M6.02607 5.50955L6.44306 5.9274L3.84284 8.52762L3.425 8.11063L3.00715 7.69278L4.77253 5.9274L3.00715 4.16202L3.84284 3.32633L6.02607 5.50955Z' },
      { transform: 'translate(0.6689 1.073)', d: 'M9.23789 7.35397L9.23789 8.53488L6.96238 8.53488L6.96238 7.35397L9.23789 7.35397Z' },
    ] },
    personalization16: { vb: 16, paths: [
      { transform: 'translate(1.292 1.3)', d: 'M10.3232 9.18164C11.2868 9.18164 12.0985 9.82833 12.3506 10.7109L13.415 10.7109L13.415 11.8711L12.3496 11.8711C12.0971 12.7532 11.2864 13.3994 10.3232 13.3994C9.36031 13.3992 8.55012 12.7531 8.29785 11.8711L0 11.8711L0 10.7109L8.29688 10.7109C8.54876 9.82845 9.35988 9.18186 10.3232 9.18164ZM10.3232 10.3418C9.7999 10.3421 9.37534 10.7667 9.375 11.29C9.375 11.8137 9.79969 12.239 10.3232 12.2393C10.847 12.2393 11.2725 11.8138 11.2725 11.29C11.2721 10.7666 10.8468 10.3418 10.3232 10.3418ZM12.4326 11.291C12.4326 11.3549 12.4284 11.418 12.4229 11.4805C12.4287 11.4181 12.4326 11.355 12.4326 11.291ZM8.21484 11.2832C8.21484 11.2856 8.21484 11.2886 8.21484 11.291L8.21484 11.29C8.21484 11.2878 8.21484 11.2855 8.21484 11.2832ZM3.08301 4.59082C4.04605 4.59095 4.85696 5.23717 5.10938 6.11914L13.415 6.11914L13.415 7.2793L5.11035 7.2793C4.85833 8.16202 4.04648 8.80846 3.08301 8.80859C2.11972 8.80843 1.30963 8.16179 1.05762 7.2793L0 7.2793L0 6.11914L1.05762 6.11914C1.30994 5.23728 2.12006 4.59098 3.08301 4.59082ZM3.08301 5.75098C2.55962 5.75117 2.13512 6.17587 2.13477 6.69922C2.13477 7.22287 2.5594 7.64824 3.08301 7.64844C3.60665 7.64828 4.03223 7.2229 4.03223 6.69922C4.03187 6.17585 3.60643 5.75113 3.08301 5.75098ZM5.19238 6.69922C5.19238 6.763 5.18816 6.82633 5.18262 6.88867C5.18846 6.82629 5.19238 6.76313 5.19238 6.69922C5.19236 6.63495 5.18853 6.57152 5.18262 6.50879C5.18826 6.57154 5.19236 6.635 5.19238 6.69922ZM0.982422 6.52344C0.977382 6.58136 0.97463 6.63999 0.974609 6.69922C0.974609 6.75775 0.977496 6.81579 0.982422 6.87305C0.977758 6.81579 0.974609 6.75767 0.974609 6.69922C0.974628 6.64 0.977618 6.58142 0.982422 6.52344ZM10.3232 0C11.2869 0 12.0986 0.646596 12.3506 1.5293L13.415 1.5293L13.415 2.68945L12.3496 2.68945C12.363 2.64266 12.3754 2.59488 12.3857 2.54688C12.1838 3.50118 11.3376 4.21777 10.3232 4.21777C9.36037 4.21756 8.55018 3.57139 8.29785 2.68945L0 2.68945L0 1.5293L8.29688 1.5293C8.5487 0.646717 9.35981 0.00021854 10.3232 0ZM10.3232 1.16016C9.79984 1.16042 9.37524 1.58499 9.375 2.1084C9.375 2.63201 9.79969 3.05735 10.3232 3.05762C10.847 3.05762 11.2725 2.63217 11.2725 2.1084C11.2722 1.58483 10.8469 1.16016 10.3232 1.16016ZM12.4229 2.29883C12.4287 2.23641 12.4326 2.17331 12.4326 2.10938C12.4326 2.17327 12.4284 2.23638 12.4229 2.29883ZM8.21484 2.10938L8.21484 2.1084L8.21484 2.10938ZM8.22266 1.93359C8.21785 1.98897 8.21506 2.04499 8.21484 2.10156C8.21503 2.04501 8.2181 1.98902 8.22266 1.93359ZM8.22266 11.1162C8.2179 11.1713 8.21507 11.227 8.21484 11.2832C8.21504 11.227 8.21814 11.1713 8.22266 11.1162Z' },
    ] },
    folderOpen16: { vb: 16, paths: [
      'M5.19629 1.57104C5.81144 1.5711 6.38623 1.8786 6.72754 2.39038L7.19922 3.09839C7.28454 3.22635 7.42824 3.30344 7.58203 3.30347H12.1699C13.5039 3.30348 14.5859 4.38548 14.5859 5.71948V6.62671C15.2694 7.02689 15.6605 7.85012 15.4385 8.68726L14.3848 12.658C14.1037 13.7164 13.1449 14.4527 12.0498 14.4529H2.91699C1.51651 14.4529 0.451662 13.2814 0.501954 11.9519V3.98706C0.501954 2.65305 1.58396 1.57104 2.91797 1.57104H5.19629ZM3.7793 7.75562C3.30994 7.75562 2.89883 8.07153 2.77832 8.52515L1.91602 11.7722C1.74167 12.4291 2.23734 13.073 2.91699 13.073H12.0498C12.5191 13.0728 12.9304 12.757 13.0508 12.3035L14.1045 8.33374C14.1819 8.04202 13.9619 7.756 13.6602 7.75562H3.7793ZM2.91797 2.9519C2.34625 2.9519 1.88281 3.41534 1.88281 3.98706V7.2937C2.33068 6.7269 3.02249 6.37476 3.7793 6.37476H13.2051V5.71948C13.2051 5.14777 12.7416 4.68434 12.1699 4.68433H7.58203C6.96675 4.6843 6.39209 4.37595 6.05078 3.86401L5.5791 3.15601C5.49379 3.02821 5.34995 2.95196 5.19629 2.9519H2.91797Z',
    ] },
    folderOpen16: { vb: 16, paths: [
      'M5.19629 1.57104C5.81144 1.5711 6.38623 1.8786 6.72754 2.39038L7.19922 3.09839C7.28454 3.22635 7.42824 3.30344 7.58203 3.30347H12.1699C13.5039 3.30348 14.5859 4.38548 14.5859 5.71948V6.62671C15.2694 7.02689 15.6605 7.85012 15.4385 8.68726L14.3848 12.658C14.1037 13.7164 13.1449 14.4527 12.0498 14.4529H2.91699C1.51651 14.4529 0.451662 13.2814 0.501954 11.9519V3.98706C0.501954 2.65305 1.58396 1.57104 2.91797 1.57104H5.19629ZM3.7793 7.75562C3.30994 7.75562 2.89883 8.07153 2.77832 8.52515L1.91602 11.7722C1.74167 12.4291 2.23734 13.073 2.91699 13.073H12.0498C12.5191 13.0728 12.9304 12.757 13.0508 12.3035L14.1045 8.33374C14.1819 8.04202 13.9619 7.756 13.6602 7.75562H3.7793ZM2.91797 2.9519C2.34625 2.9519 1.88281 3.41534 1.88281 3.98706V7.2937C2.33068 6.7269 3.02249 6.37476 3.7793 6.37476H13.2051V5.71948C13.2051 5.14777 12.7416 4.68434 12.1699 4.68433H7.58203C6.96675 4.6843 6.39209 4.37595 6.05078 3.86401L5.5791 3.15601C5.49379 3.02821 5.34995 2.95196 5.19629 2.9519H2.91797Z',
      'M13.6602 7.75525C13.9618 7.7556 14.1815 8.04179 14.1045 8.33337L13.0508 12.3031C12.9304 12.7567 12.5191 13.0725 12.0498 13.0726H2.91701C2.23744 13.0725 1.7417 12.4287 1.91603 11.7719L2.77834 8.52478C2.89898 8.07146 3.31018 7.75532 3.77931 7.75525H13.6602ZM5.1963 2.95154C5.34985 2.95159 5.49377 3.02803 5.57912 3.15564L6.0508 3.86365C6.39205 4.37553 6.96685 4.68385 7.58205 4.68396H12.1699C12.7416 4.68396 13.2049 5.14754 13.2051 5.71912V6.37439H3.77931C3.02267 6.37444 2.33067 6.72671 1.88283 7.29333V3.98669C1.88299 3.4152 2.34649 2.95168 2.91798 2.95154H5.1963Z',
    ] },
    light16: { vb: 16, paths: [
      'M11.3496 8C11.3496 6.14985 9.85015 4.65039 8 4.65039C6.14985 4.65039 4.65039 6.14985 4.65039 8C4.65039 9.85015 6.14985 11.3496 8 11.3496C9.85015 11.3496 11.3496 9.85015 11.3496 8ZM12.6504 8C12.6504 10.5681 10.5681 12.6504 8 12.6504C5.43188 12.6504 3.34961 10.5681 3.34961 8C3.34961 5.43188 5.43188 3.34961 8 3.34961C10.5681 3.34961 12.6504 5.43188 12.6504 8Z',
      'M8.65039 0.5V2.5H7.34961V0.5H8.65039Z',
      'M8.65039 13.5V15.5H7.34961V13.5H8.65039Z',
      'M3.15808 2.24035L4.57229 3.65456L3.6525 4.57435L2.23829 3.16014L3.15808 2.24035Z',
      'M12.3505 11.4327L13.7647 12.8469L12.8449 13.7667L11.4307 12.3525L12.3505 11.4327Z',
      'M2.24537 12.8469L3.65958 11.4327L4.57937 12.3525L3.16516 13.7667L2.24537 12.8469Z',
      'M11.4377 3.65455L12.852 2.24033L13.7718 3.16012L12.3575 4.57434L11.4377 3.65455Z',
      'M0.5 7.35461H2.5V8.6554H0.5L0.5 7.35461Z',
      'M13.5 7.35461H15.5V8.6554H13.5V7.35461Z',
    ] },
    dark16: { vb: 16, paths: [
      'M13.2764 9.52324C12.5607 9.97754 11.7177 10.242 10.7812 10.242C8.11386 10.2419 5.95042 8.07997 5.9502 5.41289C5.9502 4.48128 6.21453 3.61071 6.67188 2.87285C4.30332 3.4658 2.54992 5.60845 2.5498 8.16093C2.5498 11.1712 4.99103 13.6102 8 13.6102C10.5383 13.6102 12.6709 11.8724 13.2764 9.52324ZM7.05078 5.41289C7.051 7.47224 8.72116 9.1423 10.7812 9.14238C11.9248 9.14238 12.887 8.63397 13.5781 7.8084C13.7266 7.63106 13.9701 7.56547 14.1875 7.64433C14.4049 7.72329 14.5497 7.9297 14.5498 8.16093C14.5498 11.7766 11.6161 14.7098 8 14.7098C4.38402 14.7098 1.4502 11.7792 1.4502 8.16093C1.45033 4.54322 4.3812 1.61015 8 1.61015C8.23027 1.61015 8.43585 1.75352 8.51562 1.96953C8.59536 2.18554 8.53241 2.42829 8.35742 2.57793C7.55573 3.26311 7.05078 4.27876 7.05078 5.41289Z',
    ] },
    followsystem16: { vb: 16, paths: [
      'M12.1665 13.5811V14.7803H3.66651V13.5811H12.1665Z',
      'M13.4453 7.02379C13.4453 6.04702 13.4452 5.3616 13.3887 4.83434C13.3333 4.31828 13.2302 4.02378 13.0723 3.80309C12.9446 3.62475 12.7877 3.46883 12.6094 3.34117C12.3887 3.18328 12.0942 3.08007 11.5781 3.02477C11.0508 2.96829 10.3655 2.96715 9.38867 2.96715H6.61035C5.63359 2.96715 4.94816 2.96827 4.4209 3.02477C3.90486 3.0801 3.61034 3.18321 3.38965 3.34117C3.21143 3.46878 3.05534 3.62487 2.92774 3.80309C2.76977 4.02377 2.66667 4.3183 2.61133 4.83434C2.55483 5.3616 2.55371 6.04702 2.55371 7.02379C2.55371 8.0006 2.55485 8.68596 2.61133 9.21324C2.66663 9.72936 2.76983 10.0238 2.92774 10.2445C3.0554 10.4228 3.21131 10.5797 3.38965 10.7074C3.61034 10.8654 3.90484 10.9685 4.4209 11.0238C4.94816 11.0803 5.63359 11.0804 6.61035 11.0804H9.38867C10.3654 11.0804 11.0508 11.0803 11.5781 11.0238C12.0941 10.9685 12.3887 10.8652 12.6094 10.7074C12.7877 10.5797 12.9446 10.4229 13.0723 10.2445C13.2301 10.0238 13.3334 9.72927 13.3887 9.21324C13.4452 8.68596 13.4453 8.00058 13.4453 7.02379ZM14.6455 7.02379C14.6455 7.97428 14.646 8.73509 14.5811 9.34117C14.5149 9.95828 14.3756 10.4858 14.0479 10.9437C13.8436 11.229 13.5938 11.4788 13.3086 11.683C12.8507 12.0108 12.3232 12.15 11.7061 12.2162C11.1 12.2811 10.3391 12.2806 9.38867 12.2806H6.61035C5.66018 12.2806 4.89991 12.2811 4.29395 12.2162C3.67684 12.15 3.14935 12.0108 2.69141 11.683C2.40613 11.4788 2.15639 11.229 1.95215 10.9437C1.62436 10.4858 1.4841 9.95828 1.41797 9.34117C1.35305 8.73511 1.35449 7.97424 1.35449 7.02379C1.35449 6.07366 1.35308 5.31333 1.41797 4.70738C1.4841 4.09028 1.62436 3.56279 1.95215 3.10485C2.15638 2.81956 2.40613 2.56982 2.69141 2.36559C3.14935 2.03779 3.67684 1.89753 4.29395 1.83141C4.8999 1.76652 5.66022 1.76793 6.61035 1.76793H9.38867C10.3391 1.76793 11.1 1.76649 11.7061 1.83141C12.3232 1.89753 12.8507 2.03779 13.3086 2.36559C13.5939 2.56982 13.8436 2.81957 14.0479 3.10485C14.3756 3.56279 14.5149 4.09028 14.5811 4.70738C14.646 5.31335 14.6455 6.07362 14.6455 7.02379Z',
    ] },
    data16: { vb: 16, paths: [
      'M12.0997 8.54554C12.2905 8.54989 12.3541 8.58056 12.4535 8.74614L12.8849 9.46387C12.9851 9.63071 13.0464 9.66013 13.2388 9.66447H14.1138C14.3417 9.66448 14.3512 9.66937 14.4686 9.86507L14.892 10.5717C14.9942 10.7422 14.9948 10.8247 14.892 10.9961L14.4756 11.6906C14.3741 11.8677 14.3694 11.9379 14.4756 12.115L14.892 12.8096C14.9942 12.9801 14.9947 13.0625 14.892 13.234L14.4686 13.9406C14.3643 14.1028 14.3063 14.1354 14.1138 14.1412H13.2388C13.0465 14.1456 12.985 14.1752 12.8849 14.3418L12.4535 15.0595C12.353 15.2195 12.2895 15.2558 12.0997 15.2601H11.2237C10.9962 15.2601 10.9871 15.2548 10.8699 15.0595L10.4384 14.3418C10.3383 14.175 10.2767 14.1456 10.0846 14.1412H9.2096C9.01854 14.1355 8.95761 14.1006 8.85477 13.9406L8.43139 13.234C8.32562 13.0576 8.33148 12.9862 8.43139 12.8096L8.84771 12.115C8.95165 11.9416 8.94659 11.863 8.84771 11.6906L8.43139 10.9961C8.32767 10.8232 8.33411 10.7437 8.43139 10.5717L8.85477 9.86507C8.95447 9.69891 9.01875 9.67017 9.2096 9.66447H10.0846C10.2741 9.66441 10.3414 9.62547 10.4384 9.46387L10.8699 8.74614C10.987 8.55106 10.9963 8.54554 11.2237 8.54554H12.0997ZM11.6612 10.232C11.3326 10.7798 10.8155 11.0948 10.1743 11.106C10.4443 11.61 10.4425 12.1976 10.1743 12.6987C10.803 12.7096 11.3391 13.0359 11.6612 13.5727C11.9855 13.0323 12.5131 12.7098 13.148 12.6987C12.879 12.196 12.8789 11.6086 13.148 11.106C12.5076 11.0948 11.9894 10.7794 11.6612 10.232Z',
      'M7.51205 0.790627C9.19055 0.790649 10.7401 1.0691 11.892 1.54364C12.4664 1.78029 12.9719 2.07885 13.3436 2.4408C13.7171 2.80467 13.9916 3.27253 13.9918 3.82384V7.90442C13.6067 7.69532 13.1907 7.53597 12.7529 7.43366V5.66454C12.4928 5.82898 12.2028 5.97601 11.892 6.10405C10.74 6.57865 9.19071 6.85706 7.51205 6.85706C5.8337 6.85703 4.285 6.57852 3.13309 6.10405C2.82215 5.97593 2.53164 5.8291 2.27121 5.66454V7.4135C2.27134 7.75678 2.6066 8.27106 3.62502 8.73405C4.58641 9.17097 5.95762 9.45591 7.50499 9.45681C7.24582 9.83133 7.03684 10.2434 6.88706 10.6826C5.44388 10.6162 4.12516 10.3216 3.11192 9.86104C2.81708 9.72698 2.53185 9.56866 2.27121 9.38928V11.2542C2.27158 11.5974 2.60697 12.1109 3.62502 12.5737C4.41933 12.9347 5.4937 13.1898 6.71569 13.2693C6.80349 13.7128 6.9513 14.1345 7.14814 14.5273C5.60324 14.4862 4.18593 14.1889 3.11192 13.7007C2.01039 13.1998 1.03366 12.3814 1.03333 11.2542V3.82384C1.03352 3.27273 1.30721 2.80461 1.68049 2.4408C2.05211 2.07893 2.55887 1.78026 3.13309 1.54364C4.28492 1.06926 5.83393 0.790683 7.51205 0.790627ZM7.51205 2.02851C5.95492 2.02857 4.57354 2.29079 3.60486 2.68979C3.11958 2.88977 2.76667 3.11253 2.5454 3.32788C2.32671 3.54101 2.2714 3.7089 2.27121 3.82384C2.27121 3.93882 2.32624 4.10625 2.5454 4.3198C2.76667 4.53527 3.11927 4.75781 3.60486 4.9579C4.5736 5.35699 5.95467 5.61914 7.51205 5.61918C9.06942 5.61918 10.4505 5.35695 11.4192 4.9579C11.9051 4.75773 12.2584 4.53536 12.4797 4.3198C12.6988 4.10627 12.7529 3.93882 12.7529 3.82384C12.7527 3.70889 12.6984 3.54104 12.4797 3.32788C12.2584 3.11239 11.9049 2.88989 11.4192 2.68979C10.4505 2.29079 9.06925 2.02853 7.51205 2.02851Z',
    ] },
    send14: { vb: 14, paths: [
      'M7.24707 1.01771C7.52897 1.07653 7.77619 1.19694 8.00391 1.38001C8.19202 1.53136 8.39884 1.73784 8.61914 1.95814L12.6396 5.9806L11.6299 6.99134L7.71484 3.0763V13.0001H6.28516V3.0763L2.36914 6.99134L1.35938 5.9806L5.38086 1.95814C5.60116 1.73784 5.80798 1.53136 5.99609 1.38001C6.19476 1.22027 6.4385 1.06739 6.75195 1.01771C6.91296 0.992304 7.07471 0.997504 7.24707 1.01771Z',
    ] },
    queue14: { vb: 14, paths: [
      'M7.00049 0.199829C3.24488 0.199829 0.199952 3.24408 0.199707 6.99963C0.199707 8.0414 0.434087 9.03061 0.854004 9.91467L1.11279 10.4576L2.19775 9.94202L1.94092 9.39905L1.81787 9.12268C1.5498 8.46885 1.40186 7.75171 1.40186 6.99963C1.4021 3.90808 3.90888 1.40198 7.00049 1.40198C10.0919 1.40219 12.5979 3.90821 12.5981 6.99963C12.5981 10.0913 10.0921 12.5981 7.00049 12.5983C6.36734 12.5983 5.90348 12.5535 5.49268 12.4401C5.08803 12.3283 4.7041 12.1414 4.24463 11.8209C3.57111 11.3511 2.60588 11.1855 1.81006 11.6881L1.79736 11.6959L1.78467 11.7047L1.25537 12.0778L1.65381 13.2672L2.46045 12.6989C2.75029 12.5214 3.18004 12.5442 3.55615 12.8063C4.10063 13.1861 4.60863 13.4423 5.17334 13.5983C5.73194 13.7525 6.31665 13.8004 7.00049 13.8004C10.7561 13.8002 13.8003 10.7553 13.8003 6.99963C13.8 3.24421 10.7559 0.200041 7.00049 0.199829ZM3.81201 7.47327V8.67542H7.11572V7.47327H3.81201ZM3.81201 6.34924H10.2173V5.14709H3.81201V6.34924Z',
    ] },
    listPen16: { vb: 16, paths: [
      'M10.8239 3.54733V4.78443H4.63437V3.54733H10.8239Z',
      'M10.8239 6.12629V7.36338H4.63437V6.12629H10.8239Z',
      'M9.073 8.70524V9.94234H4.63437V8.70524H9.073Z',
      'M9.13321 0.573526C10.0076 0.573525 10.7179 0.572522 11.285 0.63397C11.8645 0.696791 12.3743 0.831648 12.8193 1.1548C13.0776 1.34246 13.3056 1.57047 13.4933 1.82875C13.8164 2.2737 13.9513 2.7836 14.0141 3.36303C14.0755 3.93015 14.0745 4.64049 14.0745 5.51485V6.1757L12.7327 7.5629V5.51485C12.7327 4.61092 12.732 3.9862 12.6803 3.5081C12.6298 3.0427 12.5379 2.79497 12.4083 2.61654C12.3033 2.47211 12.176 2.34472 12.0315 2.23977C11.8531 2.11016 11.6054 2.01823 11.14 1.96777C10.6618 1.91601 10.0372 1.91539 9.13321 1.91539H6.32658C5.42262 1.91539 4.79796 1.91604 4.31983 1.96777C3.85451 2.01819 3.60672 2.11029 3.42827 2.23977C3.28392 2.34465 3.15643 2.47223 3.0515 2.61654C2.9219 2.79496 2.82997 3.04274 2.7795 3.5081C2.72774 3.9862 2.72712 4.61092 2.72712 5.51485V10.023C2.72712 10.9273 2.72773 11.5525 2.7795 12.0307C2.82992 12.4959 2.92205 12.7429 3.0515 12.9213C3.15645 13.0657 3.28384 13.1931 3.42827 13.2981C3.60676 13.4277 3.85408 13.5206 4.31983 13.5711C4.79797 13.6228 5.42259 13.6234 6.32658 13.6234H6.87057L5.57707 14.9593C5.03527 14.9556 4.57031 14.9467 4.17476 14.9039C3.59508 14.841 3.08558 14.7063 2.64048 14.383C2.38215 14.1953 2.15422 13.9684 1.96653 13.7101C1.64319 13.2649 1.50851 12.7546 1.4457 12.1748C1.38432 11.6076 1.38525 10.8974 1.38525 10.023V5.51485C1.38525 4.64049 1.38426 3.93015 1.4457 3.36303C1.50853 2.78363 1.64341 2.27368 1.96653 1.82875C2.15417 1.57059 2.38228 1.34239 2.64048 1.1548C3.08544 0.831805 3.59533 0.696762 4.17476 0.63397C4.74193 0.572552 5.45218 0.573525 6.32658 0.573526H9.13321Z',
      'M14.2193 14.9553H10.0124L11.3744 13.6134H14.2193V14.9553Z',
      'M8.24493 13.3711L7.49015 14.8806C7.40148 15.058 7.58961 15.2461 7.76695 15.1574L9.27651 14.4027L14.6147 9.09934L13.5832 8.06775L8.24493 13.3711Z',
    ] },
    goal16: { vb: 16, paths: [
      'M8 0C8.31451 0 8.62464 0.019379 8.92969 0.0546875C8.48228 0.403371 8.0952 0.825758 7.78809 1.30469C4.18586 1.41664 1.2998 4.37061 1.2998 8C1.2998 11.7003 4.29969 14.7002 8 14.7002C11.6297 14.7002 14.5829 11.8136 14.6943 8.21094C15.1734 7.90377 15.5956 7.51688 15.9443 7.06934C15.9797 7.37473 16 7.68512 16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0ZM7.0166 3.6084C7.00658 3.73765 7 3.86817 7 4C7 4.31845 7.03098 4.62973 7.08789 4.93164C5.76489 5.32438 4.7998 6.54958 4.7998 8C4.7998 9.76731 6.23269 11.2002 8 11.2002C9.45065 11.2002 10.6749 10.2345 11.0674 8.91113C11.3696 8.96818 11.6812 9 12 9C12.1315 9 12.2617 8.99239 12.3906 8.98242C11.9423 10.995 10.1477 12.5 8 12.5C5.51472 12.5 3.5 10.4853 3.5 8C3.5 5.85255 5.00435 4.05702 7.0166 3.6084Z',
      { s: 1, d: 'M7.5 8.62109L9.12109 7' },
      { s: 1, d: 'M9.08245 3.35798L11.8651 0.575334C11.895 0.545384 11.9463 0.56391 11.9502 0.606086L12.2362 3.69859C12.2384 3.72259 12.2574 3.74159 12.2814 3.74378L15.3697 4.02583C15.4119 4.02968 15.4305 4.08101 15.4005 4.11098L12.618 6.89351C12.6086 6.90289 12.5959 6.90816 12.5826 6.90816L9.11781 6.90815C9.09019 6.90816 9.06781 6.88577 9.06781 6.85816L9.06781 3.39333C9.06781 3.38007 9.07308 3.36735 9.08245 3.35798Z' },
    ] },
    play16: { vb: 16, paths: [
      'M14.1446 8C14.1446 4.6062 11.3938 1.85539 8 1.85539C4.6062 1.85539 1.85539 4.6062 1.85539 8C1.85539 11.3938 4.6062 14.1446 8 14.1446C11.3938 14.1446 14.1446 11.3938 14.1446 8ZM15.511 8C15.511 12.148 12.148 15.511 8 15.511C3.85202 15.511 0.489014 12.148 0.489014 8C0.489014 3.85202 3.85202 0.489014 8 0.489014C12.148 0.489014 15.511 3.85202 15.511 8Z',
      'M10.5617 8.42578C10.852 8.21614 10.852 7.78386 10.5617 7.57422L7.25708 5.18751C6.90974 4.93666 6.42436 5.18484 6.42436 5.61329V10.3867C6.42436 10.8152 6.90974 11.0633 7.25708 10.8125L10.5617 8.42578Z',
    ] },
    pause16: { vb: 16, paths: [
      'M14.1448 8.00024C14.1448 4.60644 11.394 1.85563 8.00024 1.85563C4.60644 1.85563 1.85563 4.60644 1.85563 8.00024C1.85563 11.394 4.60644 14.1448 8.00024 14.1448C11.394 14.1448 14.1448 11.394 14.1448 8.00024ZM15.5112 8.00024C15.5112 12.1482 12.1482 15.5112 8.00024 15.5112C3.85226 15.5112 0.489258 12.1482 0.489258 8.00024C0.489258 3.85226 3.85226 0.489258 8.00024 0.489258C12.1482 0.489258 15.5112 3.85226 15.5112 8.00024Z',
      'M7.14244 5.14258V10.8569H5.71387V5.14258H7.14244Z',
      'M10.286 5.14258V10.8569H8.85742V5.14258H10.286Z',
    ] },
    sparkle16: { vb: 16, paths: [
      'M6.1 3.1Q6.6 7.8 11.3 8.3Q6.6 8.8 6.1 13.5Q5.6 8.8 0.9 8.3Q5.6 7.8 6.1 3.1Z',
      'M11.9 1Q12.2 3.7 14.9 4Q12.2 4.3 11.9 7Q11.6 4.3 8.9 4Q11.6 3.7 11.9 1Z',
      'M12.5 9.4Q12.7 11.4 14.7 11.6Q12.7 11.8 12.5 13.8Q12.3 11.8 10.3 11.6Q12.3 11.4 12.5 9.4Z',
    ] },
    inspect12: { vb: 16, paths: [
      'M16 8L10.8571 12V10.552L14.1383 8L10.8571 5.448V4L16 8ZM5.14286 10.552L1.86171 8L5.14286 5.448V4L0 8L5.14286 12V10.552ZM9.02514 4L5.59657 12H6.84057L10.2691 4H9.02514Z',
    ] },
    skill16: { vb: 16, paths: [
      'M12.5113 15.4067C12.4395 15.6249 12.1308 15.6249 12.059 15.4067L11.643 14.1416C11.454 13.567 11.0033 13.1164 10.4288 12.9274L9.16369 12.5113C8.94544 12.4395 8.94544 12.1308 9.16369 12.059L10.4288 11.643C11.0033 11.454 11.454 11.0033 11.643 10.4288L12.059 9.16369C12.1308 8.94544 12.4395 8.94544 12.5113 9.16369L12.9274 10.4288C13.1164 11.0033 13.567 11.454 14.1416 11.643L15.4067 12.059C15.6249 12.1308 15.6249 12.4395 15.4067 12.5113L14.1416 12.9274C13.567 13.1164 13.1164 13.567 12.9274 14.1416L12.5113 15.4067Z',
      'M9.02246 0.546878C9.9822 0.546878 10.7564 0.545403 11.374 0.612307C12.0042 0.680586 12.5515 0.826244 13.0273 1.17188C13.3052 1.37376 13.5501 1.61868 13.752 1.89649C14.0975 2.37225 14.2432 2.91984 14.3115 3.54981C14.3784 4.16727 14.377 4.94206 14.377 5.90137V8.51367C13.9611 8.29533 13.5071 8.13985 13.0273 8.06055V5.90137C13.0273 4.9121 13.0259 4.22322 12.9688 3.69532C12.9129 3.18044 12.8098 2.89782 12.6592 2.69043C12.5406 2.52724 12.3966 2.38326 12.2334 2.26465C12.026 2.11404 11.7437 2.0109 11.2285 1.95508C10.7005 1.89789 10.0122 1.89649 9.02246 1.89649H6.55371C5.56395 1.89649 4.87569 1.89787 4.34766 1.95508C3.83242 2.01092 3.55022 2.11398 3.34278 2.26465C3.17953 2.38329 3.03564 2.52719 2.91699 2.69043C2.76642 2.89782 2.66325 3.18042 2.60742 3.69532C2.55027 4.22322 2.54883 4.9121 2.54883 5.90137V10.0986C2.54883 11.0878 2.55031 11.7768 2.60742 12.3047C2.66326 12.8196 2.76642 13.1032 2.91699 13.3105C3.03558 13.4736 3.17966 13.6178 3.34278 13.7363C3.5502 13.8869 3.83265 13.9901 4.34766 14.0459C4.87568 14.1031 5.56398 14.1035 6.55371 14.1035H8.08399C8.27443 14.6025 8.55077 15.0585 8.89551 15.4541H6.55371C5.59402 15.4541 4.81976 15.4546 4.20215 15.3877C3.57204 15.3194 3.02468 15.1738 2.54883 14.8281C2.27111 14.6263 2.02606 14.3813 1.82422 14.1035C1.47883 13.6278 1.33293 13.08 1.26465 12.4502C1.19783 11.8327 1.19922 11.0579 1.19922 10.0986V5.90137C1.19922 4.94206 1.1978 4.16727 1.26465 3.54981C1.33295 2.91984 1.47867 2.37225 1.82422 1.89649C2.02613 1.61864 2.27098 1.37379 2.54883 1.17188C3.02472 0.826181 3.57197 0.6806 4.20215 0.612307C4.81976 0.545393 5.594 0.546877 6.55371 0.546878H9.02246ZM9.19629 9.14649H4.5459V7.84571H9.19629V9.14649ZM11.0303 6.10645H4.5459V4.80567H11.0303V6.10645Z',
    ] },
    question14: { vb: 14, paths: [
      'M12.5757 7.00012C12.5757 3.92085 10.0794 1.42463 7.00012 1.42456C3.9208 1.42456 1.42456 3.9208 1.42456 7.00012C1.42463 10.0794 3.92085 12.5757 7.00012 12.5757C10.0793 12.5756 12.5756 10.0793 12.5757 7.00012ZM13.8002 7.00012C13.8001 10.7559 10.7559 13.8001 7.00012 13.8002C3.2443 13.8002 0.199291 10.7559 0.199219 7.00012C0.199219 3.24426 3.24426 0.199219 7.00012 0.199219C10.7559 0.199291 13.8002 3.2443 13.8002 7.00012Z',
      'M6.18042 8.68184C6.18043 8.09153 6.32893 7.34655 6.92127 6.8481C7.28566 6.54148 7.76104 6.27318 8.0022 6.10811C8.28964 5.91137 8.42234 5.76562 8.48328 5.58944C8.57774 5.31609 8.53121 5.00904 8.34912 4.76741C8.17409 4.53522 7.83879 4.32222 7.28186 4.32222C5.99668 4.32225 5.46969 5.11832 5.46949 5.78939H4.24414C4.24436 4.39942 5.36327 3.09691 7.28186 3.09688C8.17773 3.09688 8.89489 3.45606 9.32752 4.02999C9.75287 4.59438 9.86938 5.32775 9.64026 5.99019C9.44847 6.5444 9.04722 6.87743 8.69434 7.11898C8.29506 7.39226 8.02318 7.52192 7.70996 7.78548C7.51943 7.94582 7.40577 8.24899 7.40577 8.68184V8.75533H6.18042V8.68184Z',
      'M7.39455 9.44026V10.8109H6.16921V9.44026H7.39455Z',
    ] },
  }
  // ---------- 非原生图标（src: 'custom'，lucide 风格 path，无原生对应时使用） ----------
  const CUSTOM = {
    panelRightOpen: { vb: 24, paths: ['M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M15 3v18', 'm10 15-3-3 3-3'] },
    panelRightClose: { vb: 24, paths: ['M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M15 3v18', 'm8 9 3 3-3 3'] },
    maximize2: { vb: 24, paths: ['M15 3h6v6', 'm21 3-7 7', 'm3 21 7-7', 'M9 21H3v-6'] },
    minimize2: { vb: 24, paths: ['m14 10 7-7', 'M20 10h-6V4', 'm3 21 7-7', 'M4 14h6v6'] },
    messageSquare: { vb: 24, paths: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'] },
    activity: { vb: 24, paths: ['M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2'] },
    brain: { vb: 24, paths: ['M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z', 'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z', 'M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4'] },
    terminal: { vb: 24, paths: ['m4 17 6-6-6-6', 'M12 19h8'] },
    files: { vb: 24, paths: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4'] },
    download: { vb: 24, paths: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'] },
    chevronUp: { vb: 24, paths: ['m18 15-6-6-6 6'] },
    // 子代理：「两人重叠」人形图标（lucide users）
    users: { vb: 24, paths: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'] },
  }

  // 合并注册表：原生优先（NATIVE 全部为 fill 精确 path，CUSTOM 为 stroke）
  const LIB = {}
  for (const name of Object.keys(NATIVE)) {
    LIB[name] = { ...NATIVE[name], type: 'fill', src: 'native' }
  }
  for (const name of Object.keys(CUSTOM)) {
    if (name in LIB) continue // NATIVE 优先：同名图标使用原生版本
    LIB[name] = { ...CUSTOM[name], type: 'stroke', src: 'custom' }
  }
  const NATIVE_NAMES = new Set(Object.keys(NATIVE))

  // 图标来源查询：优先使用原生图标（src === 'native'）
  function isNative(name) {
    return NATIVE_NAMES.has(name)
  }

  function Icon({ name, size = 14 }) {
    const def = LIB[name]
    if (def === undefined) return null
    if (def.type === 'fill') {
      return React.createElement('svg', {
        width: size, height: size, viewBox: `0 0 ${def.vb} ${def.vb}`, fill: 'none', 'aria-hidden': true,
      }, def.paths.map((p, i) => {
        // stroke 子 path（s:1）：如 IconGoalOutline16 的内部线条，以 currentColor 描边绘制
        if (typeof p === 'object' && p.s === 1) {
          return React.createElement('path', {
            key: i,
            d: p.d,
            transform: p.transform === undefined ? undefined : p.transform,
            stroke: 'currentColor',
            strokeWidth: 1,
            fill: 'none',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
          })
        }
        return React.createElement('path', {
          key: i,
          d: typeof p === 'string' ? p : p.d,
          transform: typeof p === 'string' ? undefined : p.transform,
          fill: 'currentColor',
        })
      }))
    }
    return React.createElement('svg', {
      width: size, height: size, viewBox: `0 0 ${def.vb} ${def.vb}`, fill: 'none',
      stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': true,
    }, def.paths.map((d, i) => React.createElement('path', { key: i, d })))
  }

  return { LIB, Icon, isNative, NATIVE_NAMES }
}

    const { Icon, isNative, LIB } = createIconLibrary(React)

    // 可复用组件库（components-lib）：非原生的可复用 UI 组件统一由本库提供
    // ============================================================
// 可复用组件库（components-lib）
// ------------------------------------------------------------
// 存放所有非原生的可复用组件（自绘/复刻原生视觉的 UI 组件）。
// 用法：本插件内直接使用 createComponentLibrary(React, Icon) 创建：
//   const comp = createComponentLibrary(React, Icon)
//   const { SectionCard, MenuItem, MenuPop, MoreMenu, DropdownList, Tag, StateDot,
//           TodoList, TodoGlyph, ProgressGlyph, normalizeTodoStatus,
//           formatDuration, fmtTime, fmtRel, fmtClock, CSS } = comp
//   for (const css of CSS) insertStyle(css)
//
// 依赖：
//   * React —— 插件闭包注入
//   * Icon  —— 来自图标库 createIconLibrary(React).Icon
// 组件样式统一使用 .bsr- 前缀，随 CSS 导出一起注入。
//
// 吸收自子插件 dsh-better-session-title：DropdownList（自绘下拉列表，原 BstList）。
// 子插件运行时仍自带实现（跨 bundle 值导入被 client-modules 禁止），本库版本是
// 其通用化（icon 改名字符串协议、样式改 .bsr- 前缀），供本插件面板与未来合并复用。
// ============================================================
function createComponentLibrary(React, Icon) {
  // ---------------- 组件样式（随库注入） ----------------
  const CSS = [
    // 通用分区卡片 SectionCard：头部（图标+标题+计数+更新时间+折叠箭头）+ 内容区
    `.bsr-section{margin-bottom:12px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;overflow:hidden}.bsr-section-head{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;padding:9px 10px;border:none;background:var(--dsw-alias-bg-layer-1);cursor:pointer;text-align:left;font:inherit;color:var(--dsw-alias-label-primary)}.bsr-section-head:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-section-title{display:flex;align-items:center;gap:6px;min-width:0;font-size:13px;font-weight:500;color:var(--dsw-alias-label-primary)}.bsr-section-title-text{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bsr-section-count{font-size:11px;font-weight:400;color:var(--dsw-alias-label-tertiary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}.bsr-section-body{padding:2px 10px 10px;overflow-y:auto;min-height:0}.bsr-section-head-right{display:flex;align-items:center;gap:8px;flex-shrink:0}.bsr-section-latest{font-size:11px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.bsr-section-extra{display:inline-flex;align-items:center;flex-shrink:0}.bsr-section-extra .bsr-log-dl{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border:none;background:transparent;border-radius:6px;color:var(--dsw-alias-label-tertiary);cursor:pointer}.bsr-section-extra .bsr-log-dl:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}`,
    // 通用文本/行/标签
    `.bsr-empty{color:var(--dsw-alias-label-tertiary);font-size:12px;padding:8px 2px}.bsr-row{display:flex;align-items:center;gap:8px;padding:4px 0;min-width:0}.bsr-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:var(--dsw-alias-label-secondary)}.bsr-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary)}.bsr-muted{color:var(--dsw-alias-label-tertiary)}.bsr-tag{display:inline-flex;align-items:center;flex:none;height:18px;padding:0 8px;border-radius:9px;font-size:11px;line-height:18px;white-space:nowrap}.bsr-tag-running{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent)}.bsr-tag-settled{color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-interactive-bg-hover)}.bsr-tag-error{color:var(--dsw-alias-state-danger-primary);background:color-mix(in srgb,var(--dsw-alias-state-danger-primary) 12%,transparent)}`,
    // 原生风格下拉菜单（MenuItem/MenuPop/MoreMenu）——对齐原生 Menu.module.css（figma MenuDropdown）：
    // r12 卡片 + inverted 边框 + specific-menu 背景 + shadow-lv3 + 4px 内边距 + 218px 最小宽；
    // 菜单项 min-h 40 / pad 8×10 / r10 / 14px；选中项为尾部对勾（label-primary），无填充高亮
    `.bsr-menu-pop{position:absolute;top:calc(100% + 4px);left:0;z-index:1100;box-sizing:border-box;display:flex;flex-direction:column;min-width:218px;max-width:360px;padding:4px;border:1px solid var(--dsw-alias-border-inverted);border-radius:12px;background:var(--dsw-specific-menu);box-shadow:var(--dsw-shadow-lv3)}.bsr-menu-pop-fixed{position:fixed;top:auto;left:auto;z-index:1100}.bsr-menu-item{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:8px 10px;border:none;border-radius:10px;background:transparent;cursor:pointer;font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);text-align:left;min-width:0}.bsr-menu-item:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.bsr-menu-item-danger{color:var(--dsw-alias-state-error-primary)}.bsr-item-disabled{opacity:.4;cursor:not-allowed}.bsr-item-icon{display:inline-flex;flex:none;width:16px;height:16px;align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary)}.bsr-item-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-item-meta{font-size:12px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.bsr-mi-check{flex:none;display:inline-flex;color:var(--dsw-alias-label-primary)}.bsr-crumb-action{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border:none;background:transparent;border-radius:6px;color:var(--dsw-alias-label-tertiary);cursor:pointer}.bsr-crumb-action:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}`,
    // DropdownList —— 自绘数据驱动下拉列表（吸收自子插件 dsh-better-session-title 的 BstList；
    // 样式逐值复刻原生 Menu.module.css，与上方 MenuPop 同规范）：fixed 定位 + 四向视口避让 /
    // 行内 meta + 悬浮「更多」按钮（触屏常显，@media hover:none）
    `.bsr-drop-list{position:fixed;z-index:1100;box-sizing:border-box;display:flex;flex-direction:column;min-width:220px;max-width:360px;max-height:calc(100vh - 24px);overflow-y:auto;padding:4px;border:1px solid var(--dsw-alias-border-inverted);border-radius:12px;background:var(--dsw-specific-menu);box-shadow:var(--dsw-shadow-lv3)}.bsr-drop-sep{height:1px;margin:4px 2px;background:var(--dsw-alias-border-l1);flex:none}.bsr-drop-item{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;padding:8px 10px;border:none;border-radius:10px;background:transparent;cursor:pointer;font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);text-align:left;box-sizing:border-box}.bsr-drop-item:hover:not(:disabled),.bsr-drop-item-selected{background:var(--dsw-alias-interactive-bg-hover)}.bsr-drop-item:disabled{opacity:.4;cursor:not-allowed}.bsr-drop-item-icon{display:inline-flex;flex:none;width:16px;height:16px;align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary)}.bsr-drop-item-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px}.bsr-drop-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-drop-item-meta{flex:none;font-size:12px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.bsr-drop-item-more{display:none;align-items:center;justify-content:center;width:24px;height:24px;flex:none;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0}.bsr-drop-item:hover:not(:disabled) .bsr-drop-item-more{display:inline-flex}.bsr-drop-item:hover:not(:disabled) .bsr-drop-item-meta{display:none}.bsr-drop-item-more:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}@media (hover:none){.bsr-drop-item-more{display:inline-flex}.bsr-drop-item-meta{display:none}}`,
    // 任务列表项（仿原生 TodoPanel 三态图标 + 文本）
    `.bsr-todo-list{display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;max-height:180px;overflow-y:auto}.bsr-todo-item{display:flex;align-items:center;gap:10px;min-width:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}.bsr-todo-glyph{display:grid;flex:none;place-items:center;width:16px;height:16px}.bsr-todo-content{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-glyph-completed{color:var(--dsw-alias-state-success-primary)}.bsr-glyph-pending{color:var(--dsw-alias-label-caption)}.bsr-glyph-progress{color:var(--dsw-alias-state-business-primary);animation:bsr-todo-spin 1s linear infinite}@keyframes bsr-todo-spin{to{transform:rotate(360deg)}}`,
    // 状态圆点 StateDot（对齐原生：外圈 10% 浅色 + 内芯实色；ongoing/done/warning/error 四态着色）
    `.bsr-state-dot{position:relative;display:inline-block;flex:none;width:10px;height:10px}.bsr-state-dot::before{content:'';position:absolute;inset:0;border-radius:50%;background:currentColor;opacity:.1}.bsr-state-dot::after{content:'';position:absolute;inset:20%;border-radius:50%;background:currentColor}.bsr-state-dot[data-state='ongoing']{color:var(--dsw-static-deepseek-450)}.bsr-state-dot[data-state='done']{color:var(--dsw-alias-state-success-primary)}.bsr-state-dot[data-state='warning']{color:var(--dsw-alias-state-warn-primary)}.bsr-state-dot[data-state='error']{color:var(--dsw-alias-state-error-primary)}`,
  ]

  // ---------------- 时间格式化（复刻原生 relativeTime 规范） ----------------
  function formatDuration(ms) {
    if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return null
    const s = ms / 1000
    if (s < 60) return `${Math.round(s * 10) / 10}s`
    const whole = Math.round(s)
    return `${Math.floor(whole / 60)}m${whole % 60}s`
  }
  function fmtTime(ms) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return '—'
    const d = new Date(ms)
    if (Number.isNaN(d.getTime())) return '—'
    const p = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
  }
  // 原生侧边栏行内相对时间（tree.ts relativeTime + locales）：
  // 刚刚 / {n}分钟 / {n}小时 / {n}天 / {n}个月 / {n}年（裸格式，无「前」后缀）
  function fmtRel(ms) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return ''
    const diff = Math.max(0, Date.now() - ms)
    const MIN = 60000, HOUR = 3600000, DAY = 86400000
    if (diff < MIN) return bsrT('rel.justNow')
    if (diff < HOUR) return bsrT('rel.minutes', { n: Math.floor(diff / MIN) })
    if (diff < DAY) return bsrT('rel.hours', { n: Math.floor(diff / HOUR) })
    if (diff < 30 * DAY) return bsrT('rel.days', { n: Math.floor(diff / DAY) })
    if (diff < 365 * DAY) return bsrT('rel.months', { n: Math.floor(diff / (30 * DAY)) })
    return bsrT('rel.years', { n: Math.floor(diff / (365 * DAY)) })
  }
  function fmtClock(ms) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return ''
    const d = new Date(ms)
    if (Number.isNaN(d.getTime())) return ''
    const p = (n) => String(n).padStart(2, '0')
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  }

  // ---------------- 状态标签 Tag ----------------
  function Tag({ kind, children }) {
    const cls = kind === 'running' ? 'bsr-tag bsr-tag-running' : kind === 'error' ? 'bsr-tag bsr-tag-error' : 'bsr-tag bsr-tag-settled'
    return React.createElement('span', { className: cls }, children)
  }

  // ---------------- 原生风格下拉菜单（复刻 Menu.module.css 规范） ----------------
  function MenuItem({ icon, label, meta, danger, disabled, active, className, onClick }) {
    const cls = 'bsr-menu-item'
      + (danger ? ' bsr-menu-item-danger' : '')
      + (disabled ? ' bsr-item-disabled' : '')
      + (className ? ' ' + className : '')
    return React.createElement('button', {
      type: 'button', className: cls, disabled, onClick,
    },
      icon ? React.createElement('span', { className: 'bsr-item-icon' }, React.createElement(Icon, { name: icon, size: 16 })) : null,
      React.createElement('span', { className: 'bsr-item-name' }, label),
      meta ? React.createElement('span', { className: 'bsr-item-meta' }, meta) : null,
      active ? React.createElement('span', { className: 'bsr-mi-check' }, React.createElement(Icon, { name: 'check', size: 16 })) : null,
    )
  }
  function MenuPop({ children, className }) {
    return React.createElement('div', {
      className: 'bsr-menu-pop' + (className ? ' ' + className : ''),
      role: 'menu',
      onClick: (e) => e.stopPropagation(),
    }, children)
  }
  function MoreMenu({ actions, title }) {
    const [open, setOpen] = React.useState(false)
    const [pos, setPos] = React.useState(null)
    const ref = React.useRef(null)
    React.useEffect(() => {
      function onClick(e) {
        if (ref.current && !ref.current.contains(e.target)) setOpen(false)
      }
      function onScroll() { setOpen(false) }
      document.addEventListener('mousedown', onClick)
      document.addEventListener('scroll', onScroll, true)
      return () => {
        document.removeEventListener('mousedown', onClick)
        document.removeEventListener('scroll', onScroll, true)
      }
    }, [])
    // 菜单定位：右侧空间足够则菜单左缘对齐按钮右缘，否则右缘对齐（避免溢出视口）
    const toggle = (e) => {
      e.stopPropagation()
      if (open) { setOpen(false); return }
      const r = e.currentTarget.getBoundingClientRect()
      const rightSpace = window.innerWidth - r.right
      const pos = rightSpace >= 240
        ? { left: r.right + 'px', top: Math.min(r.bottom + 4, window.innerHeight - 200) + 'px' }
        : { right: (window.innerWidth - r.right) + 'px', top: Math.min(r.bottom + 4, window.innerHeight - 200) + 'px' }
      setPos(pos)
      setOpen(true)
    }
    return React.createElement('span', { ref, className: 'bsr-more-wrap' },
      React.createElement('button', {
        type: 'button', className: 'bsr-crumb-action', title,
        onClick: toggle,
      },
        React.createElement(Icon, { name: 'more', size: 16 }),
      ),
      open && pos ? React.createElement('div', {
        className: 'bsr-menu-pop bsr-menu-pop-fixed',
        style: pos,
        onClick: (e) => e.stopPropagation(),
      },
        actions.map((a) => React.createElement(MenuItem, {
          key: a.id, icon: a.icon, label: a.label, danger: a.danger,
          onClick: () => { setOpen(false); a.action() },
        })),
      ) : null,
    )
  }

  // ---------------- DropdownList（自绘数据驱动下拉列表） ----------------
  // 吸收自子插件 dsh-better-session-title 的 BstList（其样式逐值复刻原生 Menu.module.css），
  // 相对 MenuPop/MenuItem/MoreMenu 的增强：
  //   * fixed 定位 + 四向视口避让（12px 边距；底部空间不足时向上展开）
  //   * 点击外部关闭必须用 click 而非 mousedown/pointerdown：后两者先于 click 派发，
  //     若此时关闭并卸载列表，行内按钮或悬浮菜单项的 click 将永远丢失（实测 bug——
  //     列表被提前卸载、更多菜单随之关闭、onSelect 不执行）。click 派发时目标元素
  //     必然还活着：行内 onClick 先执行，其 stopPropagation 阻止冒泡到 document。
  //   * Escape 关闭；行内 meta（行尾元信息）；悬浮「更多」按钮（触屏常显）
  // items 协议：[{ id, icon?, label, meta?, selected?, disabled?, separator?, actions? }]
  //   icon 为图标库名字符串（与 MenuItem 一致）；actions: [{ id, label, icon?, danger?, action }]
  // 回调：onSelect(id) / onClose() / onMore(rect, actions)（rect = 更多按钮视口位置，
  // 供上层锚定原生 Menu 等弹出层；列表不负责渲染 actions 菜单）
  function DropdownList({ open, anchorEl, items, onSelect, onClose, onMore }) {
    const [pos, setPos] = React.useState(null)
    const listRef = React.useRef(null)
    // onClose 走 ref：调用方每次渲染传新箭头函数，但监听器只在 open/anchorEl 变化时重绑，
    // 避免每渲染一次就 remove/addEventListener 一次
    const onCloseRef = React.useRef(onClose)
    onCloseRef.current = onClose
    // 定位：锚定锚元素下方，四向视口避让（12px 边距）
    React.useLayoutEffect(() => {
      if (!open || !anchorEl) { setPos(null); return }
      const r = anchorEl.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      const MARGIN = 12
      const el = listRef.current
      const lw = el ? el.offsetWidth : 0
      const lh = el ? el.offsetHeight : 0
      let x = r.left
      let y = r.bottom + 4
      // 底部空间不足时向上展开
      if (y + lh > vh - MARGIN && r.top - lh - 4 > MARGIN) y = r.top - lh - 4
      if (lw > 0) x = Math.min(Math.max(x, MARGIN), vw - lw - MARGIN)
      if (lh > 0) y = Math.min(Math.max(y, MARGIN), vh - lh - MARGIN)
      setPos({ left: x, top: y })
    }, [open, anchorEl])
    // 关闭：点击列表外 / Escape（监听 click，见组件头注释）
    React.useEffect(() => {
      if (!open) return
      function onClick(e) {
        // 列表内、锚按钮上不关闭（锚按钮由自身的 click 做 toggle）
        if (listRef.current && listRef.current.contains(e.target)) return
        if (anchorEl && anchorEl.contains(e.target)) return
        onCloseRef.current()
      }
      function onKeyDown(e) {
        if (e.key === 'Escape') onCloseRef.current()
      }
      document.addEventListener('click', onClick)
      document.addEventListener('keydown', onKeyDown)
      return () => {
        document.removeEventListener('click', onClick)
        document.removeEventListener('keydown', onKeyDown)
      }
    }, [open, anchorEl])
    if (!open || !pos) return null
    return React.createElement('div', { ref: listRef, className: 'bsr-drop-list', style: pos, role: 'menu' },
      items.map((it, idx) => it.separator
        ? React.createElement('div', { key: 'sep' + idx, className: 'bsr-drop-sep', role: 'separator' })
        : React.createElement('button', {
            key: it.id, type: 'button', role: 'menuitem',
            className: 'bsr-drop-item' + (it.selected ? ' bsr-drop-item-selected' : ''),
            disabled: it.disabled, onClick: () => onSelect(it.id),
          },
            it.icon ? React.createElement('span', { className: 'bsr-drop-item-icon' }, React.createElement(Icon, { name: it.icon, size: 16 })) : null,
            React.createElement('span', { className: 'bsr-drop-item-main' },
              React.createElement('span', { className: 'bsr-drop-item-title' }, it.label),
              it.meta ? React.createElement('span', { className: 'bsr-drop-item-meta' }, it.meta) : null,
            ),
            it.actions && it.actions.length > 0
              ? React.createElement('span', {
                  role: 'button', tabIndex: -1, className: 'bsr-drop-item-more',
                  title: 'More', 'aria-label': 'More',
                  // stopPropagation：阻止 click 冒泡到行按钮（避免触发行切换）
                  onClick: (e) => { e.stopPropagation(); onMore(e.currentTarget.getBoundingClientRect(), it.actions) },
                }, React.createElement(Icon, { name: 'ellipsis16', size: 16 }))
              : null,
          ),
      ),
    )
  }

  // ---------------- 通用分区组件 SectionCard ----------------
  // 图标+标题+计数+更新时间+折叠箭头头部 + 内容区；概览面板全部分区共用，保证视觉一致
  function SectionCard({ title, count, latest, extra, icon, expanded, onToggle, children, maxH = 260 }) {
    return React.createElement('section', { className: 'bsr-section' },
      React.createElement('button', { type: 'button', className: 'bsr-section-head', onClick: onToggle },
        React.createElement('span', { className: 'bsr-section-title' },
          icon ? React.createElement(Icon, { name: icon, size: 14 }) : null,
          React.createElement('span', { className: 'bsr-section-title-text' }, title),
          count !== undefined && count !== null ? React.createElement('span', { className: 'bsr-section-count' }, String(count)) : null,
        ),
        React.createElement('span', { className: 'bsr-section-head-right' },
          typeof latest === 'number' && !Number.isNaN(latest)
            ? React.createElement('span', { className: 'bsr-section-latest', title: fmtClock(latest) }, fmtRel(latest))
            : null,
          extra ? React.createElement('span', { className: 'bsr-section-extra', onClick: (e) => e.stopPropagation() }, extra) : null,
          React.createElement(Icon, { name: expanded ? 'chevronUp' : 'chevronDown', size: 14 }),
        ),
      ),
      expanded ? React.createElement('div', { className: 'bsr-section-body', style: { maxHeight: maxH + 'px' } }, children) : null,
    )
  }

  // ---------------- 任务列表项（仿原生 TodoPanel 三态图标 + 文本） ----------------
  // 状态归一：投影为原生三态（pending/in_progress/completed），兼容历史别名
  function normalizeTodoStatus(st) {
    if (st === 'completed' || st === 'done') return 'completed'
    if (st === 'in_progress' || st === 'running' || st === 'active') return 'in_progress'
    return 'pending'
  }
  // 进行中：business-blue 渐变环，CSS 旋转动画（复刻原生 ProgressGlyph）
  function ProgressGlyph() {
    const id = React.useId()
    return React.createElement('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true, className: 'bsr-glyph-progress' },
      React.createElement('defs', null,
        React.createElement('linearGradient', { id, x1: '2.5', y1: '12', x2: '10.5', y2: '3.5', gradientUnits: 'userSpaceOnUse' },
          React.createElement('stop', { stopColor: 'currentColor' }),
          React.createElement('stop', { offset: '1', stopColor: 'currentColor', stopOpacity: '0' }),
        ),
      ),
      React.createElement('circle', { cx: 7, cy: 7, r: 6.4, stroke: `url(#${id})`, strokeWidth: 1.2 }),
    )
  }
  function TodoGlyph({ status }) {
    if (status === 'completed') {
      // 完成：实心圆环 + 勾（复刻原生 CompletedGlyph path）
      return React.createElement('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true, className: 'bsr-glyph-completed' },
        React.createElement('circle', { cx: 7, cy: 7, r: 6.4, stroke: 'currentColor', strokeWidth: 1.2 }),
        React.createElement('path', { d: 'M10.9631 5.71411L7.70154 8.97571C7.48011 9.19714 7.27736 9.40099 7.09229 9.54993C6.89742 9.70669 6.66314 9.85279 6.3634 9.90027C6.2049 9.92534 6.04339 9.92534 5.88489 9.90027C5.58515 9.85279 5.35087 9.70669 5.15601 9.54993C4.97093 9.40099 4.76818 9.19714 4.54675 8.97571L3.03516 7.46411L3.96313 6.53613L5.47473 8.04773C5.7169 8.28989 5.86196 8.43389 5.97888 8.52795C6.08597 8.61409 6.10875 8.60701 6.08997 8.604C6.11259 8.60758 6.13571 8.60758 6.15833 8.604C6.13954 8.60701 6.16232 8.61409 6.26941 8.52795C6.38633 8.43389 6.53139 8.28989 6.77356 8.04773L10.0352 4.78613L10.9631 5.71411Z', fill: 'currentColor' }),
      )
    }
    if (status === 'in_progress') {
      return React.createElement(ProgressGlyph, null)
    }
    // 待办：虚线圆环（复刻原生 PendingGlyph，dash 2.4 2.4）
    return React.createElement('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true, className: 'bsr-glyph-pending' },
      React.createElement('circle', { cx: 7, cy: 7, r: 6.4, stroke: 'currentColor', strokeWidth: 1.2, strokeDasharray: '2.4 2.4' }),
    )
  }
  // 任务列表项（头部由通用分区组件 SectionCard 统一渲染；空态在内容区提示）
  function TodoList({ todos }) {
    const hasTodos = todos !== null && todos !== undefined && Array.isArray(todos) && todos.length > 0
    if (!hasTodos) {
      return React.createElement('div', { className: 'bsr-empty' }, bsrT('empty.todos'))
    }
    return React.createElement('ul', { className: 'bsr-todo-list' },
      todos.map((t, i) => {
        const text = t.content ?? t.text ?? t.title ?? ''
        const st = normalizeTodoStatus(t.status ?? t.state ?? 'pending')
        return React.createElement('li', { key: i, className: 'bsr-todo-item', 'data-status': st },
          React.createElement('span', { className: 'bsr-todo-glyph', 'aria-hidden': true },
            React.createElement(TodoGlyph, { status: st }),
          ),
          React.createElement('span', { className: 'bsr-todo-content' }, String(text)),
        )
      }),
    )
  }

  // 状态圆点（对齐原生 StateDot：外圈浅色 + 内芯实色，data-state 决定颜色）
  function StateDot({ state }) {
    return React.createElement('span', { className: 'bsr-state-dot', 'data-state': state, 'aria-hidden': true })
  }

  return {
    CSS,
    formatDuration, fmtTime, fmtRel, fmtClock,
    Tag, MenuItem, MenuPop, MoreMenu, DropdownList, SectionCard, StateDot,
    normalizeTodoStatus, ProgressGlyph, TodoGlyph, TodoList,
  }
}

    const componentLibrary = createComponentLibrary(React, Icon)
    const { CSS: componentCSS, formatDuration, fmtTime, fmtRel, fmtClock, Tag, MenuItem, MenuPop, MoreMenu, DropdownList, SectionCard, StateDot, normalizeTodoStatus, ProgressGlyph, TodoGlyph, TodoList } = componentLibrary
    for (const css of componentCSS) insertStyle(css)

    // 菜单/面板标签渲染时经 bsrT 求值（跟随语言切换）
    const MAIN_MENUS = [
      { key: 'function' },
      { key: 'session' },
    ]
    const PANELS = {
      function: [
        { key: 'overview' },
        { key: 'trajectory' },
      ],
      session: [
        { key: 'overview' },
      ],
    }

    // ============ 原生 StateDot 复刻 + 后台任务行 + 子代理目录树（对齐原生顶栏面板） ============
    // 崩溃占位覆盖：details 槽内无插件根元素（entry 崩溃被移除/未渲染）时，
    // 隐藏原生「详情/点击消息流中的工具行查看详情」占位，显示插件自己的崩溃占位
    // （CSS 随插件 fiber 存活，entry 崩溃后仍生效；插件正常时 bsr-root 存在，规则不命中）
    insertStyle(`[data-slot='details']:not(:has(.bsr-root))>*{display:none}[data-slot='details']:not(:has(.bsr-root))::after{content:var(--bsr-crash-text,'右侧边栏暂不可用');display:flex;align-items:center;justify-content:center;height:100%;min-height:120px;padding:16px;box-sizing:border-box;color:var(--dsw-alias-label-tertiary);font-size:13px;text-align:center}`)
    // 隐藏顶栏原生重复元素（侧栏分区已提供同等信息）：会话模式(agent-preset 标签)、子代理目录、后台任务；
    // 插件面包屑（子插件 dsh-better-session-title 的 div.bst-crumbs）不受影响
    insertStyle(`html.bsr-hide-header-extras.bsr-hide-mode [data-slot='conversation.session.header.actions']>span{display:none}html.bsr-hide-header-extras.bsr-hide-mode [data-slot='conversation.session.header.actions']>div:has(> span):not(.bsr-crumbs):not(.bst-crumbs){display:none}html.bsr-hide-header-extras.bsr-hide-subagents [data-slot='conversation.session.header.actions'] div:has(> button[aria-label*='个子代理']){display:none}html.bsr-hide-header-extras.bsr-hide-jobs [data-slot='conversation.session.header.actions'] div:has(> button[aria-label*='后台任务']){display:none}html.bsr-hide-header-extras.bsr-hide-subagents [data-slot='conversation.session.header.actions'] div:has(> button[aria-label*='subagent']){display:none}html.bsr-hide-header-extras.bsr-hide-jobs [data-slot='conversation.session.header.actions'] div:has(> button[aria-label*='background job']){display:none}`)
    // 设置开关（toggle）+ 设置行
    insertStyle(`.bsr-toggle{display:inline-flex;align-items:center;flex:none;width:32px;height:18px;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;position:relative;transition:background .16s,border-color .16s}.bsr-toggle-knob{position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:var(--dsw-alias-label-tertiary);transition:transform .16s,background .16s}.bsr-toggle-on{background:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}.bsr-toggle-on .bsr-toggle-knob{transform:translateX(14px);background:#fff}.bsr-cfg-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 2px}.bsr-cfg-row-text{display:flex;flex-direction:column;gap:1px;min-width:0}.bsr-cfg-row-label{font-size:13px;color:var(--dsw-alias-label-primary);line-height:20px}.bsr-cfg-row-desc{font-size:11px;color:var(--dsw-alias-label-tertiary);line-height:16px}.bsr-cfg-row-fail{font-size:11px;color:var(--dsw-alias-state-error-primary);line-height:16px}.bsr-cfg-sub{margin:2px 0 4px 14px;padding:8px 10px;border-left:2px solid var(--dsw-alias-border-l2);display:flex;flex-direction:column;gap:6px}.bsr-cfg-sub-title{font-size:11px;color:var(--dsw-alias-label-tertiary)}.bsr-cfg-chips{display:flex;flex-wrap:wrap;gap:6px}.bsr-cfg-chips-disabled{opacity:.5}.bsr-cfg-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-base);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);cursor:pointer;transition:border-color .12s,color .12s;white-space:nowrap}.bsr-cfg-chip:hover:not(:disabled){border-color:var(--dsw-alias-label-tertiary)}.bsr-cfg-chip-on{color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}.bsr-cfg-chip-check{font-size:11px;font-weight:700;line-height:1}.bsr-cfg-chip:disabled{cursor:not-allowed}`)
    // 计划与目标：目标行（对齐原生 GoalBar：图标 + 阶段标签 + objective + 操作按钮 + 受阻原因 + 元信息）
    insertStyle(`.bsr-goal-block{display:flex;flex-direction:column;gap:4px}.bsr-goal-row{display:flex;align-items:center;gap:8px;min-width:0}.bsr-goal-icon{flex:none;display:inline-flex;color:var(--dsw-alias-label-tertiary)}.bsr-goal-objective{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}.bsr-goal-actions{display:flex;align-items:center;gap:2px;flex:none}.bsr-goal-btn{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}.bsr-goal-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.bsr-goal-btn:disabled{opacity:.4;cursor:default}.bsr-goal-blocked{font-size:11px;line-height:16px;color:var(--dsw-alias-state-error-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-goal-meta{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary);line-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.bsr-goal-error{font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bsr-goal-input{flex:1;min-width:0;height:24px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base);font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);outline:none}.bsr-goal-input:focus{border-color:var(--dsw-alias-state-business-primary)}`)
    insertStyle(`.bsr-job-row{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;min-height:32px;padding:6px 8px;border-radius:8px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px;min-width:0}.bsr-job-row.bsr-job-settled{color:var(--dsw-alias-label-tertiary)}.bsr-job-kind{flex:none;padding:0 6px;border-radius:5px;background:var(--dsw-alias-fill-l2);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px}.bsr-job-label{flex:1;min-width:0;overflow:hidden;font-family:var(--dsw-font-mono);white-space:nowrap;text-overflow:ellipsis}.bsr-job-status{flex:none;max-width:40%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:18px}.bsr-job-duration{flex:none;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:18px;font-variant-numeric:tabular-nums}.bsr-sub-node{min-width:0}.bsr-sub-row{display:flex;align-items:flex-start;gap:8px;box-sizing:border-box;width:100%;min-height:46px;padding:6px 8px;border-radius:8px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px;text-align:left;cursor:pointer;min-width:0}.bsr-sub-row:hover{background:var(--dsw-alias-interactive-bg-hover)}.bsr-sub-row>.bsr-state-dot{margin-top:6px}.bsr-sub-disclosure,.bsr-sub-disclosure-space{flex:none;width:14px;height:18px}.bsr-sub-disclosure{display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;transition:transform 120ms ease}.bsr-sub-disclosure:hover{color:var(--dsw-alias-label-primary)}.bsr-sub-disclosure-open{transform:rotate(90deg)}.bsr-sub-content{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0}.bsr-sub-label{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-primary)}.bsr-sub-summary{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px}.bsr-sub-metrics{flex:none;display:inline-flex;align-items:baseline;gap:8px;padding-top:3px;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;white-space:nowrap}.bsr-sub-token{color:var(--dsw-alias-label-secondary)}.bsr-sub-children{padding-left:14px}.bsr-sub-error{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 2px;color:var(--dsw-alias-label-tertiary);font-size:12px}.bsr-sub-refresh{display:inline-flex;align-items:center;gap:4px;border:none;background:transparent;border-radius:6px;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;padding:2px 6px}.bsr-sub-refresh:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}`)
    // ============ 后台任务（对齐原生顶栏 job-list：StateDot + kind + label + status + 实时时长） ============
    // 数据直接读会话快照 jobsBySession（与顶栏 session/jobs 同源同形）
    function bsrJobLive(j) { return j.status === 'running' || j.status === 'stopping' }
    function bsrJobDot(status) {
      if (status === 'running') return 'ongoing'
      if (status === 'stopping' || status === 'killed') return 'warning'
      if (status === 'failed') return 'error'
      return 'done'
    }
    function bsrJobStatus(status) {
      if (status === 'running') return bsrT('status.running')
      if (status === 'stopping') return bsrT('status.stopping')
      if (status === 'completed') return bsrT('status.completed')
      if (status === 'killed') return bsrT('status.killed')
      if (status === 'failed') return bsrT('status.failed')
      return status ? String(status) : ''
    }
    function bsrJobDuration(ms) {
      const total = Math.max(0, Math.floor(ms / 1000))
      const seconds = total % 60
      const minutes = Math.floor(total / 60) % 60
      const hours = Math.floor(total / 3600)
      if (hours > 0) return bsrT('job.duration.hours', { h: hours, m: minutes })
      if (minutes > 0) return bsrT('job.duration.minutes', { m: minutes, s: seconds })
      return bsrT('job.duration.seconds', { s: seconds })
    }
    // 原生排序：live 在前（start 序），settled 新→旧
    function bsrJobOrder(jobs) {
      return [...jobs].sort((left, right) => {
        const liveLeft = bsrJobLive(left)
        if (liveLeft !== bsrJobLive(right)) return liveLeft ? -1 : 1
        if (liveLeft) return left.startedAt - right.startedAt
        const finished = (right.finishedAt ?? right.startedAt) - (left.finishedAt ?? left.startedAt)
        return finished !== 0 ? finished : left.startedAt - right.startedAt
      })
    }
    function JobsPanel({ jobs }) {
      const [now, setNow] = React.useState(() => Date.now())
      const liveCount = jobs.filter(bsrJobLive).length
      React.useEffect(() => {
        if (liveCount === 0) return
        const dispose = interval(() => setNow(Date.now()), 1000)
        return dispose
      }, [liveCount])
      if (jobs.length === 0) {
        return React.createElement('div', { className: 'bsr-empty' }, bsrT('empty.jobs'))
      }
      const sorted = bsrJobOrder(jobs)
      return React.createElement('div', null,
        sorted.map((j) => {
          const live = bsrJobLive(j)
          const elapsed = live ? now - j.startedAt : (j.finishedAt ?? j.startedAt) - j.startedAt
          const duration = bsrJobDuration(elapsed)
          const status = bsrJobStatus(j.status)
          return React.createElement('div', { key: String(j.id), className: 'bsr-job-row' + (live ? '' : ' bsr-job-settled') },
            React.createElement(StateDot, { state: bsrJobDot(j.status) }),
            React.createElement('span', { className: 'bsr-job-kind' }, String(j.kind || '') || 'job'),
            React.createElement('span', { className: 'bsr-job-label', title: j.label ? String(j.label) : undefined }, String(j.label ?? '')),
            React.createElement('span', { className: 'bsr-job-status', title: j.detail ? String(j.detail) : status }, j.detail ? String(j.detail) : status),
            React.createElement('span', { className: 'bsr-job-duration', title: (live ? bsrT('duration.title.live', { d: duration }) : bsrT('duration.title.done', { d: duration })) }, duration),
          )
        }),
      )
    }
    function PlanGoalBlock({ plan, goal, sessionId }) {
      const planBadge = plan === undefined
        ? React.createElement(Tag, { kind: 'settled' }, bsrT('plan.none'))
        : React.createElement(Tag, { kind: plan.active ? 'running' : 'settled' },
            plan.active ? bsrT('plan.active') : (plan.pending ? bsrT('plan.pending') : bsrT('plan.off')))
      const hasGoal = goal !== null && goal !== undefined
      const g = hasGoal ? (goal.goal || goal) : null
      const phase = g ? (g.phase || 'active') : null
      // ---- 目标操作（对齐原生 GoalBar actions：暂停/恢复/编辑/清除，remote 服务可用时渲染） ----
      const [pending, setPending] = React.useState(false)
      const [actionError, setActionError] = React.useState(null)
      const [editing, setEditing] = React.useState(false)
      const [draft, setDraft] = React.useState('')
      const goalRemote = goalsRemote
      // CAS ref：读取会话投影的当前 goal（id + revision），与 ui-goal 的 refOf 同源
      const goalRef = () => {
        try {
          if (!sessions) return undefined
          const binding = sessions.binding(sessionId)
          const face = binding && binding.session && binding.session.projections
            ? binding.session.projections.faceOf('goal') : undefined
          const projection = face && typeof face.getSnapshot === 'function' ? face.getSnapshot() : undefined
          const inner = projection && projection.goal ? projection.goal : projection
          if (!inner || typeof inner.id !== 'string') return undefined
          return { id: inner.id, revision: inner.revision }
        } catch { return undefined }
      }
      const runGoalAction = async (action) => {
        if (pending) return undefined
        setPending(true)
        setActionError(null)
        let result
        try {
          result = await action()
          if (result && result.ok === false) {
            setActionError((result.error && result.error.message) || bsrT('action.failed'))
          }
        } catch (err) {
          setActionError(err && err.message ? String(err.message) : bsrT('action.failed'))
        }
        setPending(false)
        return result
      }
      const act = (verb, args) => {
        const ref = goalRef()
        if (ref === undefined || goalRemote === null) return
        runGoalAction(() => goalRemote[verb](sessionId, ref, ...args))
      }
      const submitEdit = () => {
        const trimmed = draft.trim()
        if (trimmed === '') return
        const ref = goalRef()
        if (ref === undefined || goalRemote === null) return
        runGoalAction(async () => {
          const result = await goalRemote.edit(sessionId, ref, { objective: trimmed })
          if (result && result.ok) setEditing(false)
          return result
        })
      }
      const phaseLabel = phase === 'paused' ? bsrT('phase.paused')
        : phase === 'blocked' ? bsrT('phase.blocked')
          : phase === 'complete' ? bsrT('phase.complete')
            : bsrT('phase.active')
      const blockedMsg = g && g.blockedReason
        ? (typeof g.blockedReason === 'string' ? g.blockedReason : (g.blockedReason.message || ''))
        : (g && typeof g.blocked_reason === 'string' ? g.blocked_reason : null)
      const actionBtn = (title, icon, onClick, disabled) => React.createElement('button', {
        type: 'button', className: 'bsr-goal-btn',
        title, 'aria-label': title, disabled: disabled || pending, onClick,
      }, React.createElement(Icon, { name: icon, size: 14 }))
      const actions = (hasGoal && g !== null && goalRemote !== null && phase !== 'complete')
        ? React.createElement('div', { className: 'bsr-goal-actions' },
            phase === 'active'
              ? actionBtn(bsrT('action.pause'), 'pause16', () => act('pause', []), false)
              : phase === 'paused'
                ? actionBtn(bsrT('action.resume'), 'play16', () => act('resume', []), false)
                : null,
            actionBtn(bsrT('action.edit'), 'edit', () => { setDraft(g ? g.objective || '' : ''); setEditing(true) }, false),
            actionBtn(bsrT('action.clear'), 'trash', () => act('clear', []), false),
          )
        : null
      const goalRow = (hasGoal && g !== null)
        ? (editing
            ? React.createElement('div', { className: 'bsr-goal-row' },
                React.createElement('input', {
                  className: 'bsr-goal-input', type: 'text', value: draft,
                  onChange: (e) => setDraft(e.target.value),
                  onKeyDown: (e) => { if (e.key === 'Enter') submitEdit(); if (e.key === 'Escape') setEditing(false) },
                  autoFocus: true, 'aria-label': bsrT('objective.aria'),
                }),
                React.createElement('div', { className: 'bsr-goal-actions' },
                  actionBtn(bsrT('action.save'), 'check', submitEdit, draft.trim() === ''),
                  actionBtn(bsrT('action.cancel'), 'close16', () => setEditing(false), false),
                ),
              )
            : React.createElement('div', { className: 'bsr-goal-row' },
                React.createElement(Tag, { kind: phase === 'blocked' ? 'error' : (phase === 'complete' ? 'settled' : 'running') }, phaseLabel),
                React.createElement('span', { className: 'bsr-goal-objective', title: g ? g.objective || '' : '' }, g ? g.objective || '—' : '—'),
                actions,
              ))
        : null
      return React.createElement('div', null,
        React.createElement('div', { className: 'bsr-row' },
          React.createElement('span', { className: 'bsr-row-label' }, bsrT('plan.status')),
          planBadge,
        ),
        hasGoal
          ? React.createElement('div', { className: 'bsr-goal-block' },
              goalRow,
              blockedMsg
                ? React.createElement('div', { className: 'bsr-goal-blocked', title: blockedMsg }, bsrT('goal.blockedReason', { reason: blockedMsg }))
                : null,
              React.createElement('div', { className: 'bsr-goal-meta' },
                bsrT('goal.meta.rounds', {
                  rounds: g.roundsStarted ?? goal.roundsStarted ?? 0,
                  cap: g.maxGoalRounds ?? '—',
                }),
              ),
              React.createElement('div', { className: 'bsr-goal-meta', title: bsrT('goal.meta.times', {
                created: (g.createdAt ?? goal.createdAt) ? fmtTime(g.createdAt ?? goal.createdAt) : '—',
                updated: (g.updatedAt ?? goal.updatedAt) ? fmtTime(g.updatedAt ?? goal.updatedAt) : '—',
              }) },
                bsrT('goal.meta.times', {
                  created: (g.createdAt ?? goal.createdAt) ? fmtTime(g.createdAt ?? goal.createdAt) : '—',
                  updated: (g.updatedAt ?? goal.updatedAt) ? fmtTime(g.updatedAt ?? goal.updatedAt) : '—',
                }),
              ),
              actionError ? React.createElement('div', { className: 'bsr-goal-error' }, String(actionError)) : null,
            )
          : React.createElement('div', { className: 'bsr-row' },
              React.createElement('span', { className: 'bsr-row-label bsr-muted' }, bsrT('empty.goal')),
            ),
      )
    }
    // ============ 子代理目录（对齐原生顶栏 subagent-catalog：StateDot + label + summary + token/时长 + 树展开） ============
    // 数据读会话快照 subagentsByParent（catalog，refreshSubagents 拉取，与原生同源同形）
    function bsrFormatTokens(value) {
      const scaled = (next) => next >= 100 ? String(Math.round(next)) : String(Math.round(next * 10) / 10)
      if (value < 1000) return String(value)
      if (value < 1000000) return `${scaled(value / 1000)}K`
      return `${scaled(value / 1000000)}M`
    }
    function bsrTokenTotal(usage) {
      if (!usage) return undefined
      return usage.uncachedInputTokens + usage.outputTokens + usage.cacheReadTokens + usage.cacheWriteTokens
    }
    function bsrSubagentActivityDuration(summary, activity, now) {
      if (!summary) return undefined
      const timing = summary.projectionValues && summary.projectionValues.subagentTiming
      if (!timing) return undefined
      if (timing.active === undefined) return timing.settledMs
      const end = activity === 'running' ? now : timing.active.through
      return timing.settledMs + Math.max(0, end - timing.active.since)
    }
    function bsrSplitDuration(ms) {
      const totalSeconds = Math.floor(Math.max(0, ms) / 1000)
      const totalMinutes = Math.floor(totalSeconds / 60)
      const totalHours = Math.floor(totalMinutes / 60)
      return {
        seconds: totalSeconds % 60, minutes: totalMinutes % 60,
        hours: totalHours % 24, days: Math.floor(totalHours / 24),
        totalMinutes, totalHours,
      }
    }
    function bsrSubagentDuration(ms) {
      const { seconds, minutes, hours, days, totalMinutes, totalHours } = bsrSplitDuration(ms)
      if (days >= 365) {
        const years = Math.floor(days / 365)
        const months = Math.floor((days % 365) / 30)
        return months === 0
          ? bsrT('duration.years', { years })
          : bsrT('duration.yearsMonths', { years, months })
      }
      if (days >= 30) {
        const months = Math.floor(days / 30)
        const remainingDays = days % 30
        return remainingDays === 0
          ? bsrT('duration.months', { months })
          : bsrT('duration.monthsDays', { months, days: remainingDays })
      }
      if (days > 0) return hours === 0
        ? bsrT('duration.days', { days })
        : bsrT('duration.daysHours', { days, hours })
      if (totalHours > 0) return bsrT('duration.hours', {
        hours: totalHours,
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      })
      if (totalMinutes > 0) return bsrT('duration.minutes', {
        minutes: totalMinutes,
        seconds: String(seconds).padStart(2, '0'),
      })
      return bsrT('duration.seconds', { seconds })
    }
    // indexSubagentDescendants 等价实现：byId → 每个会话的 {count, runningCount}
    function bsrIndexSubagentDescendants(byId) {
      const children = new Map()
      for (const s of Object.values(byId)) {
        if (!s || s.origin !== 'subagent' || s.parentId === undefined) continue
        let list = children.get(s.parentId)
        if (list === undefined) { list = []; children.set(s.parentId, list) }
        list.push(s)
      }
      const memo = new Map()
      const visit = (id) => {
        const cached = memo.get(id)
        if (cached !== undefined) return cached
        let count = 0, runningCount = 0
        for (const s of children.get(id) ?? []) {
          count += 1
          if (s.running === true) runningCount += 1
          const sub = visit(s.id)
          count += sub.count
          runningCount += sub.runningCount
        }
        const out = { count, runningCount }
        memo.set(id, out)
        return out
      }
      return { get: visit }
    }
    function BsrCatalogRows({ parentSessionId, level, catalogs, byId, expanded, now, setExpanded }) {
      const catalog = catalogs[parentSessionId]
      const entries = catalog ? catalog.entries : []
      const reserveDisclosure = entries.some((e) => e.kind === 'child' && e.hasChildren)
      const diagnosticReason = (reason) => {
        if (reason === 'corrupt') return bsrT('diagnostic.corrupt')
        if (reason === 'unsupported') return bsrT('diagnostic.unsupported')
        return bsrT('diagnostic.unavailable')
      }
      return React.createElement('div', null,
        entries.map((entry) => {
          if (entry.kind === 'diagnostic') {
            return React.createElement('div', { key: entry.id, className: 'bsr-sub-row' },
              reserveDisclosure ? React.createElement('span', { className: 'bsr-sub-disclosure-space' }) : null,
              React.createElement(StateDot, { state: 'error' }),
              React.createElement('span', { className: 'bsr-sub-content' },
                React.createElement('span', { className: 'bsr-sub-label' }, entry.id),
                React.createElement('span', { className: 'bsr-sub-summary' }, diagnosticReason(entry.reason)),
              ),
            )
          }
          const isExpanded = expanded.has(entry.id)
          const summary = byId[entry.id]
          const label = entry.label ?? entry.id
          const mode = entry.mode === 'one-shot' ? bsrT('mode.oneShot') : bsrT('mode.continuable')
          const activity = entry.activity === 'running' ? bsrT('activity.running') : bsrT('activity.inactive')
          const secondary = [summary && summary.title, mode, activity]
            .filter((v) => v !== undefined && v !== '').join(' · ')
          const totalTokens = bsrTokenTotal(summary && summary.projectionValues
            ? summary.projectionValues.tokenUsage : undefined)
          const durationMs = bsrSubagentActivityDuration(summary, entry.activity, now)
          const tokenMetric = totalTokens === undefined ? undefined : `${bsrFormatTokens(totalTokens)} tok`
          const durationMetric = durationMs === undefined ? undefined : bsrSubagentDuration(durationMs)
          const metrics = [tokenMetric, durationMetric].filter((v) => v !== undefined).join(' · ')
          const open = () => {
            if (sessions) sessions.openSubagent({ parentSessionId, childSessionId: entry.id, mode: entry.mode })
          }
          const toggle = (e) => {
            e.preventDefault()
            e.stopPropagation()
            const next = new Set(expanded)
            if (isExpanded) next.delete(entry.id)
            else next.add(entry.id)
            setExpanded(next)
            if (!isExpanded && sessions) sessions.refreshSubagents(entry.id)
          }
          return React.createElement('div', { key: entry.id, className: 'bsr-sub-node' },
            React.createElement('div', {
              className: 'bsr-sub-row',
              onClick: open,
              title: `${label} · ${secondary}`,
            },
              entry.hasChildren
                ? React.createElement('button', {
                    type: 'button',
                    className: 'bsr-sub-disclosure' + (isExpanded ? ' bsr-sub-disclosure-open' : ''),
                    'aria-label': isExpanded ? `收起 ${label} 的下级子代理` : `展开 ${label} 的下级子代理`,
                    onClick: toggle,
                  }, React.createElement(Icon, { name: 'chevronRight14', size: 12 }))
                : (reserveDisclosure ? React.createElement('span', { className: 'bsr-sub-disclosure-space' }) : null),
              React.createElement(StateDot, { state: entry.activity === 'running' ? 'ongoing' : 'done' }),
              React.createElement('span', { className: 'bsr-sub-content' },
                React.createElement('span', { className: 'bsr-sub-label' }, label),
                React.createElement('span', { className: 'bsr-sub-summary' }, secondary),
              ),
              metrics !== ''
                ? React.createElement('span', { className: 'bsr-sub-metrics', title: metrics },
                    tokenMetric !== undefined ? React.createElement('span', { className: 'bsr-sub-token' }, tokenMetric) : null,
                    durationMetric !== undefined ? React.createElement('span', null, durationMetric) : null,
                  )
                : null,
            ),
            isExpanded && entry.hasChildren ? React.createElement('div', { className: 'bsr-sub-children' },
              React.createElement(BsrCatalogRows, { parentSessionId: entry.id, level: level + 1, catalogs, byId, expanded, now, setExpanded }),
            ) : null,
          )
        }),
      )
    }
    function SubagentsPanel({ useSessions, sessionId }) {
      const catalogs = useSessions((list) => list.subagentsByParent)
      const byId = useSessions((list) => list.byId)
      const [expanded, setExpanded] = React.useState(() => new Set())
      const [now, setNow] = React.useState(() => Date.now())
      const catalog = catalogs[sessionId]
      const entries = catalog ? catalog.entries : []
      // 目录拉取：挂载 + 每 15s 刷新（保持 activity 新鲜；展开的子树由 toggle 逐级拉取）
      React.useEffect(() => {
        if (!sessions) return
        sessions.refreshSubagents(sessionId)
        const dispose = interval(() => sessions.refreshSubagents(sessionId), 15000)
        return dispose
      }, [sessionId])
      const anyRunning = entries.some((e) => e.kind === 'child' && e.activity === 'running')
      React.useEffect(() => {
        if (!anyRunning) return
        const dispose = interval(() => setNow(Date.now()), 1000)
        return dispose
      }, [anyRunning])
      if (entries.length === 0) {
        return React.createElement('div', { className: 'bsr-empty' }, bsrT('empty.subagents'))
      }
      return React.createElement('div', null,
        catalog && catalog.state === 'error'
          ? React.createElement('div', { className: 'bsr-sub-error' },
              React.createElement('span', null, (catalog.error && catalog.error.message) || bsrT('load.error')),
              React.createElement('button', {
                type: 'button', className: 'bsr-sub-refresh',
                onClick: () => { if (sessions) sessions.refreshSubagents(sessionId) },
              }, bsrT('retry')),
            )
          : null,
        React.createElement(BsrCatalogRows, { parentSessionId: sessionId, level: 1, catalogs, byId, expanded, now, setExpanded }),
      )
    }

    // ============ 功能区/概览：计划与目标 / 任务列表 / 并行监测（子代理 + 后台任务两个独立分区） ============
    function OverviewFunction({ useSession, useProjection, useSessions, sessionId }) {
      const plan = useProjection('plan')
      const goal = useProjection('goal')
      const todosProj = useProjection('todos')
      // todos 投影为 per-turn 语义（turn/start 清空）：空时回退到最后写入快照（日志来源，跨轮持久）
      const lastTodosState = useLastTodos(sessionId)
      const lastTodosArr = lastTodosState.todos
      const todos = (Array.isArray(todosProj) && todosProj.length > 0)
        ? todosProj
        : ((Array.isArray(lastTodosArr) && lastTodosArr.length > 0) ? lastTodosArr : todosProj)
      const todoLatest = typeof lastTodosState.time === 'number' ? lastTodosState.time : null
      // 子代理：后代计数（原生 indexSubagentDescendants 语义）+ 最新更新时间
      const byId = useSessions((list) => list.byId)
      const subsCount = bsrIndexSubagentDescendants(byId).get(sessionId) ?? { count: 0, runningCount: 0 }
      const subsLatest = Object.values(byId).reduce((m, s) => (s && s.origin === 'subagent'
        && (s.parentId === undefined || s.parentId === sessionId)
        && typeof s.updatedAt === 'number' && s.updatedAt > m ? s.updatedAt : m), 0) || null
      // 后台任务：快照直读 jobsBySession（与顶栏 session/jobs 同源同形）
      const jobsArr = useSessions((list) => list.jobsBySession[sessionId]) ?? []
      const runningJobs = jobsArr.filter(bsrJobLive).length
      const totalJobs = jobsArr.length
      const jobsLatest = jobsArr.reduce((m, j) => Math.max(m,
        typeof j.startedAt === 'number' ? j.startedAt : 0,
        typeof j.finishedAt === 'number' ? j.finishedAt : 0), 0) || null
      // 任务列表：进行中/总数（与子代理/后台任务计数同构）+ 最后写入时间
      const todoRunning = Array.isArray(todos)
        ? todos.filter((t) => normalizeTodoStatus(t.status) === 'in_progress').length
        : 0
      const [open, setOpen] = React.useState({ plan: true, todos: true, subs: true, jobs: true })
      const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }))
      return React.createElement('div', null,
        React.createElement(SectionCard, {
          title: bsrT('section.planGoal'), icon: 'goal16',
          count: goal ? '1' : undefined,
          latest: goal && typeof goal.updatedAt === 'number' ? goal.updatedAt : null,
          expanded: open.plan, onToggle: () => toggle('plan'),
        },
          React.createElement(PlanGoalBlock, { plan, goal, sessionId }),
        ),
        React.createElement(SectionCard, {
          title: bsrT('section.todos'), icon: 'checklist',
          count: Array.isArray(todos) && todos.length > 0 ? `${todoRunning}/${todos.length}` : undefined,
          latest: todoLatest,
          expanded: open.todos, onToggle: () => toggle('todos'),
        },
          React.createElement(TodoList, { todos }),
        ),
        React.createElement(SectionCard, {
          title: bsrT('section.subagents'), icon: 'users',
          count: subsCount.count > 0 ? `${subsCount.runningCount}/${subsCount.count}` : undefined,
          latest: subsLatest,
          expanded: open.subs, onToggle: () => toggle('subs'), maxH: 260,
        },
          React.createElement(SubagentsPanel, { useSessions, sessionId }),
        ),
        React.createElement(SectionCard, {
          title: bsrT('section.jobs'), icon: 'terminal',
          count: totalJobs > 0 ? `${runningJobs}/${totalJobs}` : undefined,
          latest: jobsLatest,
          expanded: open.jobs, onToggle: () => toggle('jobs'), maxH: 260,
        },
          React.createElement(JobsPanel, { jobs: jobsArr }),
        ),
      )
    }

    // ============ 功能区/轨迹：内嵌的 DSH 官方轨迹视图（与原生界面一致，懒加载） ============
    // 通过 __bsrLoadTrajectoryModule() 懒加载内嵌的轨迹模块（factory 顶层注入的 vendored bundle），
    // 组件与样式均来自原生构建产物，与 DSH 原生轨迹界面完全一致；不依赖 __dshComponents 组件桥。
    function TrajectoryPanel({ useSession, sessionId }) {
      const _trMod = __bsrLoadTrajectoryModule()
      const TV = (_trMod !== null && _trMod.TrajectoryView !== undefined)
        ? _trMod.TrajectoryView
        : undefined
      if (TV === undefined) {
        return React.createElement('div', { className: 'bsr-empty' }, bsrT('loading.trajectory'))
      }
      const loadOlder = async () => {
        try {
          const binding = sessions.binding(sessionId)
          const session = binding && binding.session
          if (session === undefined) return false
          const before = session.getSnapshot().views.get('trajectory')
          await session.loadOlder()
          return session.getSnapshot().views.get('trajectory') !== before
        } catch { return false }
      }
      return React.createElement('div', { className: 'bsr-tr-host' },
        React.createElement(TV, {
          useSession,
          useDuration,
          loadOlder,
          setActualDuration: (v) => {
            durationState.value = !!v
            for (const fn of [...durationState.listeners]) fn()
          },
          inspect: undefined,
          onInspectDone: undefined,
          t: localeT,
        }),
      )
    }

    // ============ 会话管理/概览：会话日志统计 / 代理预设名 / 任务快照 ============
    // 代理预设显示名（会话模式）：请求 agentPreset.list（原生同款 RPC）并按 id 缓存名称
    let _bsrPresetNames = null
    let _bsrPresetNamesLoading = false
    function bsrLoadPresetNames() {
      if (_bsrPresetNames !== null) return Promise.resolve(_bsrPresetNames)
      if (_bsrPresetNamesLoading) return new Promise((resolve) => {
        const poll = setInterval(() => {
          if (_bsrPresetNames !== null) { clearInterval(poll); resolve(_bsrPresetNames) }
        }, 100)
      })
      _bsrPresetNamesLoading = true
      const rpcId = 'bsr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
      return fetch(window.location.origin + '/api/agentPreset.list', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'client-request', rpcId, method: 'agentPreset.list', payload: {} }),
      }).then((r) => r.json()).then((full) => {
        const map = {}
        if (full && full.result && full.result.ok && full.result.value && Array.isArray(full.result.value.presets)) {
          for (const p of full.result.value.presets) {
            if (p && typeof p.id === 'string') {
              map[p.id] = (typeof p.name === 'string' && p.name !== '') ? p.name : p.id
            }
          }
        }
        _bsrPresetNames = map
        return map
      }).catch(() => { _bsrPresetNames = {}; return _bsrPresetNames })
    }
    // 最后写入的 todo 快照（跨轮持久；todos 投影为 per-turn 语义，turn/start 清空）
    function useLastTodos(sessionId) {
      const [state, setState] = React.useState({ todos: null, time: null, error: null })
      React.useEffect(() => {
        let alive = true
        const refresh = () => {
          callHost('basrs-todos-last', { sessionId }).then((res) => {
            if (!alive) return
            setState({
              todos: res && Array.isArray(res.todos) ? res.todos : null,
              time: res && typeof res.time === 'number' ? res.time : null,
              error: null,
            })
          }).catch((err) => {
            if (!alive) return
            setState((s) => ({ todos: s.todos, time: s.time, error: (err && err.message) ? String(err.message) : String(err) }))
          })
        }
        refresh()
        const dispose = interval(refresh, 15000)
        return () => { alive = false; dispose() }
      }, [sessionId])
      return state
    }
    function useSessionLogStats(sessionId) {
      const [state, setState] = React.useState({ stats: null, error: null })
      React.useEffect(() => {
        let alive = true
        const refresh = () => {
          callHost('basrs-session-log-stats', { sessionId }).then((res) => {
            if (!alive) return
            setState({ stats: res, error: null })
          }).catch((err) => {
            if (!alive) return
            setState((s) => ({ stats: s.stats, error: (err && err.message) ? String(err.message) : String(err) }))
          })
        }
        refresh()
        const dispose = interval(refresh, 15000)
        return () => { alive = false; dispose() }
      }, [sessionId])
      return state
    }
    function SessionLogPanel({ stats, error }) {
      if (error) return React.createElement('div', { className: 'bsr-empty' }, bsrT('log.unavailable', { error: String(error) }))
      if (stats === null) return React.createElement('div', { className: 'bsr-empty' }, bsrT('loading'))
      const c = stats.counts || {}
      const rows = [
        [bsrT('log.user'), c['user/message'] || 0],
        [bsrT('log.assistant'), c['assistant/message'] || 0],
        [bsrT('log.tool'), c['tool/call'] || 0],
        [bsrT('log.toolResult'), c['tool/result'] || 0],
        [bsrT('log.step'), c['step/start'] || 0],
        [bsrT('log.turn'), c['turn/start'] || 0],
      ]
      const accounted = rows.reduce((s, r) => s + r[1], 0)
      const other = Math.max(0, (stats.eventLines || 0) - accounted)
      const bytes = typeof stats.bytes === 'number' ? stats.bytes : 0
      const sizeText = bytes >= 1048576
        ? `${Math.round((bytes / 1048576) * 10) / 10}MB`
        : `${Math.max(1, Math.round(bytes / 1024))}KB`
      const span = (typeof stats.firstTime === 'number' && typeof stats.lastTime === 'number')
        ? `${fmtTime(stats.firstTime)} – ${fmtTime(stats.lastTime)}`
        : '—'
      return React.createElement('div', { className: 'bsr-log-grid' },
        rows.map(([label, value]) => React.createElement('div', { key: label, className: 'bsr-log-item' },
          React.createElement('span', { className: 'bsr-log-lbl' }, label),
          React.createElement('span', { className: 'bsr-log-val' }, String(value)),
        )),
        React.createElement('div', { key: 'other', className: 'bsr-log-item' },
          React.createElement('span', { className: 'bsr-log-lbl' }, bsrT('log.other')),
          React.createElement('span', { className: 'bsr-log-val' }, String(other)),
        ),
        React.createElement('div', { key: 'size', className: 'bsr-log-item' },
          React.createElement('span', { className: 'bsr-log-lbl' }, bsrT('log.size')),
          React.createElement('span', { className: 'bsr-log-val' }, sizeText),
        ),
        React.createElement('div', { key: 'span', className: 'bsr-log-item bsr-log-full' },
          React.createElement('span', { className: 'bsr-log-lbl' }, bsrT('log.span')),
          React.createElement('span', { className: 'bsr-log-val', title: span }, span),
        ),
      )
    }

    // ============ 会话管理/概览：元信息 + 会话日志 ============
    function OverviewSession({ sessionId, useSessions, useWorkspaces }) {
      const summary = useSessions((list) => list.byId[sessionId])
      const items = useWorkspaces((list) => list.items)
      const recentWsId = useWorkspaces((list) => list.recentWorkspaceId)
      const currentWs = items.find((w) => w.sessionIds.includes(sessionId))
        || items.find((w) => w.workspaceId === recentWsId)
        || null
      // 会话日志：统计来自持久化 session.jsonl（与原生下载同一份日志）
      const logState = useSessionLogStats(sessionId)
      const logStats = logState.stats
      // 创建时间：SessionSummary 快照无 createdAt 字段 → 取日志 header 的 createdAt（Host 返回）；
      // header 缺失（旧日志）或服务不可用时回退到最早事件时间 firstTime
      const createdTs = (logStats && typeof logStats.createdAt === 'number')
        ? logStats.createdAt
        : (logStats && typeof logStats.firstTime === 'number' ? logStats.firstTime : null)
      // 代理预设显示名（会话模式中文化）：挂载时拉取 roster，缓存于模块级
      const [presetNames, setPresetNames] = React.useState(null)
      React.useEffect(() => {
        let alive = true
        bsrLoadPresetNames().then((map) => { if (alive) setPresetNames(map) })
        return () => { alive = false }
      }, [])
      // 会话模式显示名：内置 preset 走字典翻译（与原生 PRESET_DISPLAY_KEYS 同款），自定义 preset 用发布名
      const presetName = (id) => {
        const builtin = { standard: 'preset.standard', code: 'preset.code', minimal: 'preset.minimal', cordis: 'preset.cordis' }[id]
        if (builtin !== undefined) return bsrT(builtin)
        return (presetNames && presetNames[id]) || id
      }
      const metaRows = [
        [bsrT('meta.id'), sessionId],
        [bsrT('meta.title'), (summary && summary.displayTitle) || '—'],
        // 会话模式：与原生顶栏 agent-preset 标签同源（SessionSummary.agentPreset）
        [bsrT('meta.mode'), (summary && summary.agentPreset) ? presetName(summary.agentPreset) : '—'],
        [bsrT('meta.workspace'), currentWs ? currentWs.title : '—'],
        [bsrT('meta.cwd'), (summary && summary.cwd) || '—'],
        [bsrT('meta.created'), createdTs !== null ? fmtTime(createdTs) : '—'],
        [bsrT('meta.updated'), summary && summary.updatedAt ? fmtTime(summary.updatedAt) : '—'],
        [bsrT('meta.state'), summary && summary.blank ? bsrT('meta.blank') : bsrT('meta.active')],
      ]
      const eventCount = logStats && typeof logStats.eventLines === 'number' ? logStats.eventLines : null
      const lastTime = logStats && typeof logStats.lastTime === 'number' ? logStats.lastTime : null
      const [logOpen, setLogOpen] = React.useState(true)
      // 与原生头部下载按钮同路径：GET /api/session.export → 浏览器下载管理器
      const downloadLog = () => {
        try {
          const safe = String(sessionId).replace(/[^A-Za-z0-9_-]/g, '_')
          const href = window.location.origin + '/api/session.export?sessionId=' + safe + '&includeDescendants=true'
          const a = document.createElement('a')
          a.href = href
          a.download = 'dsh-session-' + safe + '.zip'
          a.click()
        } catch { /* ignore */ }
      }
      return React.createElement('div', null,
        React.createElement('div', { className: 'bsr-section', style: { padding: '10px' } },
          React.createElement('div', null,
            metaRows.map(([label, value]) => React.createElement('div', { key: label, className: 'bsr-meta' },
              React.createElement('span', { className: 'bsr-meta-label' }, label),
              React.createElement('span', { className: 'bsr-meta-value', title: String(value) }, String(value)),
            )),
          ),
        ),
        React.createElement(SectionCard, {
          title: bsrT('log.title'), icon: 'listPen16',
          count: eventCount !== null ? String(eventCount) : undefined,
          latest: lastTime,
          extra: React.createElement('button', {
            type: 'button', className: 'bsr-log-dl',
            title: bsrT('log.download'), 'aria-label': bsrT('log.download'),
            onClick: downloadLog,
          },
            React.createElement(Icon, { name: 'download16', size: 13 }),
          ),
          expanded: logOpen, onToggle: () => setLogOpen((o) => !o),
        },
          React.createElement(SessionLogPanel, { stats: logState.stats, error: logState.error }),
        ),
      )
    }

    function RightSidebar(props) {
      useBsrLocale()
      const { sessionId, useSession, useSessions, useProjection } = props
      const useWorkspaces = props.useWorkspaces
      const [mainMenu, setMainMenu] = React.useState('function')
      const [innerMenu, setInnerMenu] = React.useState('overview')
      const [mainOpen, setMainOpen] = React.useState(false)
      const [innerOpen, setInnerOpen] = React.useState(false)
      const [fullscreen, setFullscreen] = React.useState(false)
      const headRef = React.useRef(null)
      const rootRef = React.useRef(null)
      // 窄模式兜底：顶栏「展开」被布局让步拒绝时，转为全屏打开
      React.useEffect(() => {
        const onFs = (e) => {
          if (e.detail && e.detail.sessionId === sessionId) setFullscreen(true)
        }
        window.addEventListener('dsh:basicsidebar-fs', onFs)
        return () => window.removeEventListener('dsh:basicsidebar-fs', onFs)
      }, [sessionId])
      React.useEffect(() => {
        function onClick(e) {
          if (headRef.current && !headRef.current.contains(e.target)) {
            setMainOpen(false)
            setInnerOpen(false)
          }
        }
        document.addEventListener('mousedown', onClick)
        return () => document.removeEventListener('mousedown', onClick)
      }, [])
      // 卡顿优化：仅当打开/收起状态翻转时才派发事件，动画期间不再每帧 dispatch
      React.useEffect(() => {
        const el = rootRef.current
        if (!el) return
        let lastOpen = null
        const update = () => {
          const open = el.offsetWidth > 0
          if (open === lastOpen) return
          lastOpen = open
          window.dispatchEvent(new CustomEvent('dsh:basicsidebar', { detail: { open, sessionId } }))
        }
        update()
        const ro = new ResizeObserver(update)
        ro.observe(el)
        return () => ro.disconnect()
      }, [sessionId])
      const panels = PANELS[mainMenu]
      const active = panels.find((p) => p.key === innerMenu) || panels[0]
      let body
      if (mainMenu === 'function' && innerMenu === 'overview') {
        body = React.createElement(OverviewFunction, { useSession, useProjection, useSessions, sessionId })
      } else if (mainMenu === 'function' && innerMenu === 'trajectory') {
        body = React.createElement(TrajectoryPanel, { useSession, sessionId })
      } else if (mainMenu === 'session') {
        body = React.createElement(OverviewSession, { sessionId, useSessions, useWorkspaces })
      } else {
        body = null
      }
      return React.createElement('div', { ref: rootRef, className: 'bsr-root' + (fullscreen ? ' bsr-fullscreen' : '') },
        React.createElement('div', { ref: headRef, className: 'bsr-header' },
          React.createElement('div', { className: 'bsr-menu' },
            React.createElement('button', {
              type: 'button', className: 'bsr-menu-btn',
              onClick: () => { setMainOpen((o) => !o); setInnerOpen(false) },
            },
              React.createElement('span', null, bsrT('menu.' + mainMenu)),
              React.createElement(Icon, { name: mainOpen ? 'chevronUp' : 'chevronDown', size: 14 }),
            ),
            mainOpen ? React.createElement(MenuPop, null,
              MAIN_MENUS.map((m) => React.createElement(MenuItem, {
                key: m.key, label: bsrT('menu.' + m.key), active: m.key === mainMenu,
                onClick: () => { setMainMenu(m.key); setInnerMenu('overview'); setMainOpen(false) },
              })),
            ) : null,
          ),
          React.createElement('span', { className: 'bsr-sep', 'aria-hidden': true }, '/'),
          React.createElement('div', { className: 'bsr-menu' },
            React.createElement('button', {
              type: 'button', className: 'bsr-menu-btn bsr-menu-btn-sub',
              onClick: () => { setInnerOpen((o) => !o); setMainOpen(false) },
            },
              React.createElement('span', null, bsrT('panel.' + active.key)),
              React.createElement(Icon, { name: innerOpen ? 'chevronUp' : 'chevronDown', size: 14 }),
            ),
            innerOpen ? React.createElement(MenuPop, null,
              panels.map((p) => React.createElement(MenuItem, {
                key: p.key, label: bsrT('panel.' + p.key), active: p.key === innerMenu,
                onClick: () => { setInnerMenu(p.key); setInnerOpen(false) },
              })),
            ) : null,
          ),
          React.createElement('div', { className: 'bsr-spacer' }),
          // 全屏按钮：全屏/退出全屏（Maximize2/Minimize2），激活时品牌色
          React.createElement('button', {
            type: 'button',
            className: 'bsr-icon-btn' + (fullscreen ? ' bsr-icon-btn-active' : ''),
            title: fullscreen ? bsrT('sidebar.exitFullscreen') : bsrT('sidebar.fullscreen'),
            'aria-label': fullscreen ? bsrT('sidebar.exitFullscreen') : bsrT('sidebar.fullscreen'),
            onClick: () => setFullscreen((f) => !f),
          },
            React.createElement(Icon, { name: fullscreen ? 'minimize2' : 'maximize2', size: 14 }),
          ),
          React.createElement('button', {
            type: 'button', className: 'bsr-icon-btn', title: bsrT('sidebar.collapse'), 'aria-label': bsrT('sidebar.collapse'),
            onClick: () => {
              if (fullscreen) setFullscreen(false)
              if (layout) layout.closeDetails()
            },
          },
            React.createElement(Icon, { name: 'panelRightClose', size: 14 }),
          ),
        ),
        React.createElement('div', { className: 'bsr-body' }, body),
      )
    }

    // 顶栏侧栏开关：直接读 AppFrame 的 data-details-collapsed（权威状态）＋ timer 服务轮询兜底。
    // 窄视口下布局让步链会拒绝打开 details（center>=640 优先）→ 200ms 后仍未打开则转全屏。
    function SidebarToggle(props) {
      useBsrLocale()
      const { sessionId } = props
      const [open, setOpen] = React.useState(undefined)
      let openTimer = null
      React.useEffect(() => {
        const check = () => {
          try {
            const collapsed = document.querySelector('[data-details-collapsed]') !== null
            setOpen(!collapsed)
          } catch { /* ignore */ }
        }
        check()
        const dispose = interval(check, 300)
        const onState = (e) => {
          if (e.detail && e.detail.sessionId === sessionId) setOpen(!!e.detail.open)
        }
        window.addEventListener('dsh:basicsidebar', onState)
        return () => {
          dispose()
          window.removeEventListener('dsh:basicsidebar', onState)
        }
      }, [sessionId])
      const tryOpen = () => {
        if (!layout) return
        layout.openDetails()
        if (openTimer) openTimer()
        openTimer = timeout(() => {
          try {
            // 过渡结束后列仍未打开 → 布局让步拒绝（窄视口）→ 转全屏打开
            const stillCollapsed = document.querySelector('[data-details-collapsed]') !== null
            if (stillCollapsed) {
              window.dispatchEvent(new CustomEvent('dsh:basicsidebar-fs', { detail: { sessionId } }))
            }
          } catch { /* ignore */ }
        }, 200)
      }
      // 侧栏开关：侧栏打开时无按钮（收起按钮在侧栏头部）；折叠时显示「展开侧栏」
      if (open === true) return null
      return React.createElement('button', {
        type: 'button', className: 'bsr-hbtn',
        title: bsrT('sidebar.expand'), 'aria-label': bsrT('sidebar.expand'),
        onClick: tryOpen,
      },
        React.createElement(Icon, { name: 'panelRightOpen', size: 16 }),
      )
    }

    // ============ 设置 → 插件 → Basic Right Sidebar 配置卡片（settings.plugin.item 槽） ============
    // 3 个子配置：1.插件说明  2.图标库（原生/非原生）  3.可复用组件库（另含 4.设置）
    // 设计说明：本配置卡片是插件自绘的非原生样式（.bsr-config 系列），刻意与 DSH
    // 原生插件配置界面（PluginCard）区分——原生卡由系统渲染，样式固定；插件自绘卡
    // 才能承载图标库/组件库/自定义设置等原生表单表达不了的内容。UI 文案也明确声明了
    // 这一点（config.customNote），避免用户误认为系统配置。
    const COMPONENT_INVENTORY = [
      ['SectionCard', 'config.comp.0'],
      ['MenuItem / MenuPop / MoreMenu', 'config.comp.1'],
      ['DropdownList', 'config.comp.8'],
      ['Tag', 'config.comp.2'],
      ['TodoList / TodoGlyph / ProgressGlyph', 'config.comp.3'],
      ['normalizeTodoStatus', 'config.comp.4'],
      ['StateDot', 'config.comp.7'],
      ['formatDuration / fmtTime / fmtRel / fmtClock', 'config.comp.5'],
      ['CSS ×6', 'config.comp.6'],
    ]
    function BasicRightSidebarConfig() {
      useBsrLocale()
      // 整体展开/收起（对齐原生插件配置卡片 PluginCard：头部=标题+副标题+chevron，点击切换整个主体）
      const [open, setOpen] = React.useState(false)
      const [subs, setSubs] = React.useState({ about: true, icons: false, components: false, setting: false })
      const toggleSub = (k) => setSubs((o) => ({ ...o, [k]: !o[k] }))
      const nativeNames = Object.keys(LIB).filter((n) => LIB[n].src === 'native')
      const customNames = Object.keys(LIB).filter((n) => LIB[n].src === 'custom')
      const iconChip = (name) => React.createElement('span', {
        key: name, className: 'bsr-cfg-icon',
        title: `${name}（${LIB[name].src === 'native' ? bsrT('config.iconNative') : bsrT('config.iconCustom')}）`,
      },
        React.createElement(Icon, { name, size: 14 }),
        React.createElement('span', { className: 'bsr-cfg-icon-name' }, name),
      )
      return React.createElement('div', { className: 'bsr-config' },
        React.createElement('button', {
          type: 'button', className: 'bsr-config-head',
          'aria-expanded': open,
          'aria-label': (open ? bsrT('config.collapseAll') : bsrT('config.expandAll')) + '：' + bsrT('config.title'),
          onClick: () => setOpen((o) => !o),
        },
          React.createElement('span', { className: 'bsr-config-head-left' },
            React.createElement('span', { className: 'bsr-config-title' }, bsrT('config.title')),
            React.createElement('span', { className: 'bsr-config-sub' }, bsrT('config.sub')),
          ),
          React.createElement(Icon, {
            className: 'bsr-config-chevron' + (open ? ' bsr-config-chevron-open' : ''),
            name: 'chevronDown', size: 14,
          }),
        ),
        open ? React.createElement('div', { className: 'bsr-config-body' },
        // 子配置 1：插件说明
        React.createElement(SectionCard, {
          title: bsrT('config.about'), icon: 'messageSquare',
          expanded: subs.about, onToggle: () => toggleSub('about'),
        },
          React.createElement('div', { className: 'bsr-config-about' },
            React.createElement('p', null, bsrT('config.aboutP1')),
            React.createElement('p', null, bsrT('config.aboutP2')),
            React.createElement('ul', null,
              React.createElement('li', null, bsrT('config.li1')),
              React.createElement('li', null, bsrT('config.li2')),
              React.createElement('li', null, bsrT('config.li3')),
              React.createElement('li', null, bsrT('config.li4')),
            ),
            // 自绘样式声明：本配置界面是插件自绘的非原生样式，刻意与原生插件配置区分
            React.createElement('div', { className: 'bsr-config-note' }, bsrT('config.customNote')),
          ),
        ),
        // 子配置 2：图标库（原生优先）
        React.createElement(SectionCard, {
          title: bsrT('config.icons'), icon: 'checklist',
          count: String(Object.keys(LIB).length),
          expanded: subs.icons, onToggle: () => toggleSub('icons'),
        },
          React.createElement('div', { className: 'bsr-cfg-group' },
            // 图标清单说明：插件使用 + 二次开发参考（图标库允许未使用图标，见 createIconLibrary 头部）
            React.createElement('div', { className: 'bsr-config-note' }, bsrT('config.iconsNote')),
            React.createElement('div', { className: 'bsr-group-title' }, bsrT('config.iconsNative', { n: nativeNames.length })),
            React.createElement('div', { className: 'bsr-cfg-icons' }, nativeNames.map(iconChip)),
          ),
          React.createElement('div', { className: 'bsr-cfg-group' },
            React.createElement('div', { className: 'bsr-group-title' }, bsrT('config.iconsCustom', { n: customNames.length })),
            React.createElement('div', { className: 'bsr-cfg-icons' }, customNames.map(iconChip)),
          ),
        ),
        // 子配置 3：可复用组件库
        React.createElement(SectionCard, {
          title: bsrT('config.components'), icon: 'branch',
          count: String(COMPONENT_INVENTORY.length),
          expanded: subs.components, onToggle: () => toggleSub('components'),
        },
          React.createElement('ul', { className: 'bsr-cfg-comp' },
            COMPONENT_INVENTORY.map(([name, desc]) => React.createElement('li', { key: name },
              React.createElement('span', { className: 'bsr-cfg-comp-name' }, name),
              React.createElement('span', { className: 'bsr-cfg-comp-desc' }, bsrT(desc)),
            )),
          ),
        ),
        // 子配置 4：设置（自持持久化：GET/POST /bsrs-settings，JSON 文件；官方 settings 线有白名单不可用）
        React.createElement(SectionCard, {
          title: bsrT('config.setting'), icon: 'settings16',
          expanded: subs.setting, onToggle: () => toggleSub('setting'),
        },
          React.createElement(BsrSettingRow, {
            label: bsrT('config.setting.defaultOpen'),
            desc: bsrT('config.setting.defaultOpen.desc'),
            checked: bsrSettingsState.defaultOpen,
            onChange: (v) => bsrSetSetting('defaultOpen', v),
          }),
          React.createElement(BsrSettingRow, {
            label: bsrT('config.setting.hideExtras'),
            desc: bsrT('config.setting.hideExtras.desc'),
            checked: bsrSettingsState.hideHeaderExtras,
            onChange: (v) => bsrSetSetting('hideHeaderExtras', v),
          }),
          React.createElement(BsrHideItemList, null),
          React.createElement(BsrSettingRow, {
            label: bsrT('config.setting.showBreadcrumb'),
            desc: bsrT('config.setting.showBreadcrumb.desc'),
            checked: bsrSettingsState.showBreadcrumb,
            onChange: (v) => bsrSetSetting('showBreadcrumb', v),
          }),
        ),
        ) : null,
      )
    }

    slots.inject('details', () => slots.register(
      { name: 'details', priority: -1, registrant: 'basic-right-sidebar' },
      RightSidebar,
    ))
    // 顶栏工作区/会话面包屑：由子插件 dsh-better-session-title 提供（其 client 半
    // 注册 conversation.session.header.actions，order -20 → 顶栏最左侧）。
    // 本插件只通过 bsrPublishSettingsBridge 把 showBreadcrumb 设置桥接给它。
    slots.inject('conversation.session.header.utilities', () => slots.register(
      { name: 'conversation.session.header.utilities', id: 'basic-rs-utilities', order: 10, label: () => bsrT('slot.toggle'), registrant: 'basic-right-sidebar' },
      SidebarToggle,
    ))
    // 设置 → 插件 → 可配置：Basic Right Sidebar 配置卡片（插件说明 / 图标库 / 可复用组件库）
    slots.inject('settings.plugin.item', () => slots.register(
      { name: 'settings.plugin.item', id: 'basic-right-sidebar', order: 30, registrant: 'basic-right-sidebar' },
      BasicRightSidebarConfig,
    ))
  },
}
  return module.exports;
  } });
