<script lang="ts">
import path from 'path-browserify';

const cast: Record<string, string> = {
	"x.com": "x.ico",
	"qm.qq.com": "qq.png",
	"github.com": "gh.svg",
	"www.douyin.com": "dy.png",
	"space.bilibili.com": "bl.ico",
	"t.me": "tg.png"
};
const platformIcons = Object.fromEntries(
	Object.entries(import.meta.glob("../assets/platforms/*", { eager: true }))
		.map(([key, value]) => [path.basename(key), (value as { default: string }).default])
);
</script>
<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ url: string }>();
const icon = computed(() => {
	const host = new URL(props.url).hostname;
	return platformIcons[cast[host] ?? ""];
});
</script>
<template>
	<a class="contact" target="_blank" :href="url">
		<img class="icon" :src="icon">
	</a>
</template>
<style scoped>
.icon {
	--size: 25px;
	width: var(--size);
	height: var(--size);
	object-fit: contain;
}
</style>
