/// <reference types="@cloudflare/workers-types" />

import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

// 上游 v1.5.0 起模板重新导出协作编辑房间类；开启 coEditing 时
// 对应 wrangler.jsonc 的 Durable Object 绑定（本站未启用，导出无副作用）
export { EmDashRoom, EmDashRoomSite, PluginBridge };

export default {
	...handler,
	// 与 wrangler.jsonc 的 triggers.crons 保持一致；不一致的触发会被记录并忽略
	scheduled: createScheduledHandler({ generalCron: "0 * * * *" }),
} satisfies ExportedHandler;
