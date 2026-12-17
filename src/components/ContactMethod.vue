<script setup lang="ts">
import path from 'path-browserify';
import { computed } from 'vue';

const props = defineProps<{ url: string }>();
const iconType = computed(() => new URL(props.url).hostname);
const cast: Record<string, string> = {
	"x.com": "x.ico",
	"qm.qq.com": "qq.png",
	"github.com": "gh.svg",
	"www.douyin.com": "dy.png",
	"space.bilibili.com": "bl.ico",
	"t.me": "tg.png"
};
const iconUrls = Object.fromEntries(
	Object.entries(import.meta.glob("../assets/platforms/*", { eager: true }))
		.map(([key, value]) => [path.basename(key), (value as { default: string }).default])
);
</script>
<template>
	<a class="contact" target="_blank" :href="url">
		<img class="icon" :src="iconUrls[cast[iconType]]">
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