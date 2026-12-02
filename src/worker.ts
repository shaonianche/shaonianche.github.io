/// <reference types="@cloudflare/workers-types" />

// 上游 1.7.0：EmDashWorker 作为默认导出，定时清除 Workers Cache 才能生效
// （legacy object export 仍兼容但没有 cron purge RPC）。
// EmDashWorker.scheduled 处理所有 cron 触发，wrangler.jsonc 只有每小时一条，
// 不再需要本地的 generalCron 过滤。
export {
	EmDashWorker as default,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";
