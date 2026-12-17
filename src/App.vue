<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import PeopleCard from "./components/PeopleCard.vue";
import peoples from "./assets/peoples";

if (!import.meta.env.SSR) {
	window.lang = ref("zh-cn");
}

let offset = 15;
let dragging = false;
let frame = 0;
const root = ref<HTMLElement>();
const anchor = ref<HTMLElement>();

function renderOffset() {
	frame = 0;
	anchor.value?.style.setProperty("--o", `${offset}deg`);
}

function onMouseDown(e: MouseEvent) {
	e.preventDefault();
	dragging = true;
	root.value?.classList.add("dragging");
}

function onMouseUp(e: MouseEvent) {
	if (!dragging) return;
	e.preventDefault();
	dragging = false;
	root.value?.classList.remove("dragging");
}

function onMouseMove(e: MouseEvent) {
	if (!dragging) return;
	offset -= e.movementX * 0.1;
	if (!frame) frame = requestAnimationFrame(renderOffset);
}

onMounted(() => {
	renderOffset();
	window.addEventListener("mousedown", onMouseDown);
	window.addEventListener("mouseup", onMouseUp);
	window.addEventListener("mousemove", onMouseMove);
});

onUnmounted(() => {
	cancelAnimationFrame(frame);
	window.removeEventListener("mousedown", onMouseDown);
	window.removeEventListener("mouseup", onMouseUp);
	window.removeEventListener("mousemove", onMouseMove);
});
</script>
<template>
	<div class="peoples" ref="root">
		<div class="anchor" ref="anchor" :style="{ '--d': `${360 / (peoples.length - 1)}deg` }">
			<div v-for="people, i in peoples" class="tracker" :style="{ '--i': i }">
				<PeopleCard :people="people" :index="i" />
			</div>
			<div class="line"></div>
		</div>
	</div>
</template>
<style scoped>
.peoples {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100vh;
	overflow: hidden;
}

.peoples.dragging :deep(.people) {
	pointer-events: none;
}

.line {
	--e: 1175px;
	border: rgb(255, 255, 255) 10px solid;
	position: absolute;
	left: 0;
	top: 0;
	transform: translate(-50%, -50%);
	width: calc(var(--r) + var(--e));
	height: calc(var(--r) + var(--e));
	border-radius: 50%;
	animation: breath infinite 3s linear;
	will-change: opacity;
	pointer-events: none;
}

@keyframes breath {
	0% {
		opacity: 1;
	}

	50% {
		opacity: 0.5;
	}

	100% {
		opacity: 1;
	}
}

.anchor {
	--r: 1500px;
	--o: 0deg;
	--d: 0deg;
	transform: translateY(calc(var(--r) * -1));
}

.tracker {
	--i: 0;
	position: relative;
	transform: rotate(calc(var(--i) * var(--d) + var(--o))) translateY(var(--r));
	will-change: transform;
}

.tracker:hover {
	z-index: 1;
}
</style>
