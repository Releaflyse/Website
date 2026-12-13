<script setup lang="ts">
import { onMounted, ref } from "vue";
import PeopleCard from "./components/PeopleCard.vue";
import peoples from "./assets/peoples";

if (!import.meta.env.SSR) {
	window.lang = ref("zh-cn");
}

const MAXANGLE = 90;
const offset = ref(15);
const dragging = ref(false);

onMounted(() => {
	window.addEventListener("mousedown", e => {
		e.preventDefault();
		dragging.value = true;
	});
	window.addEventListener("mouseup", e => {
		e.preventDefault();
		dragging.value = false;
	});
	window.addEventListener("mousemove", e => {
		if (!dragging.value) return;
		offset.value = Math.min(MAXANGLE, offset.value - e.movementX * 0.1);
	});
});
</script>
<template>
	<div class="peoples">
		<div class="anchor">
			<div v-for="people, i in peoples" class="tracker"
				:style="{ '--i': i, '--o': `${offset}deg`, '--d': `${MAXANGLE / (peoples.length - 1)}deg` }">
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

.line {
	--e: 370px;
	border: rgb(255, 255, 255) 10px solid;
	position: absolute;
	left: 0;
	top: 0;
	transform: translate(-50%, -50%);
	width: calc(var(--r) + var(--e));
	height: calc(var(--r) + var(--e));
	border-radius: 50%;
	animation: breath infinite 3s linear;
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
	--r: 700px;
	transform: translateY(calc(var(--r) * -1));
}

.tracker {
	--i: 0;
	--o: 0deg;
	--d: 0deg;
	position: relative;
	transform: rotate(calc(var(--i) * var(--d) + var(--o))) translateY(var(--r));
}
</style>
