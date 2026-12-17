<script lang="ts">
import path from "path-browserify";

const avatarMap = Object.fromEntries(
	Object
		.entries(import.meta.glob("../assets/peoples/*", { eager: true }))
		.map(([key, mod]) => {
			key = path.basename(key);
			return [
				key,
				(mod as { default: string }).default
			]
		})
);
</script>
<script lang="ts" setup>
import { tr } from '@l10n';
import { People } from 'src/lib/structs';
import ContactMethod from './ContactMethod.vue';

defineProps<{ people: People, index: number }>();
const emit = defineEmits(["select"]);
const avatars = avatarMap;
</script>
<template>
	<div class="people" :style="{ '--i': index }" @click="emit('select')">
		<a class="website" :href="`https://${people.website}`" target="_blank" v-if="people.website">
			{{ people.website }}
		</a>
		<span class="hole"></span>
		<div class="info">
			<img class="avatar" :src="avatars[people.avatar]">
			<div class="text">
				<span class="name">{{ tr({ key: people.name }) }}</span>
				<span class="job">{{people.jobs.map(key => tr({ key })).join(" / ")}}</span>
			</div>
			<div class="desc" v-if="people.desc">{{ tr({ key: people.desc }) }}</div>
		</div>
		<div class="contacts">
			<ContactMethod v-if="people.contacts" v-for="url in people.contacts" :url="url" />
		</div>
	</div>
</template>
<style scoped>
.people {
	--c: translate(-50%, -50%);
	display: inline-flex;
	border-radius: 15px;
	padding: 20px;
	background-color: rgb(43, 43, 43);
	justify-content: center;
	flex-direction: column;
	align-items: center;
	width: 275px;
	height: 400px;
	position: absolute;
	box-shadow: none;
	transform: var(--c) scale(1) translateY(0);
	transition: transform 0.2s ease-out, box-shadow 0.2s ease-out, border-color 0.2s ease-out;
	will-change: transform;
	border: transparent 3px solid;
}

.people:hover {
	box-shadow: 10px 10px 20px rgb(28, 28, 28);
	transform: var(--c) scale(1.05) translateY(60px);
	border-color: white;
}

.contacts {
	margin-top: auto;
	display: flex;
	gap: 5px;
}

.website {
	position: absolute;
	left: 20px;
	top: 20px;
	font-size: 12px;
	color: gray;
	width: fit-content;
}

.website:hover {
	cursor: pointer;
}

.hole {
	position: absolute;
	left: 50%;
	transform: translateX(-50%) scale(1);
	top: 20px;
	width: 20px;
	height: 20px;
	border-radius: 50%;
	border: 2px solid white;
	background-color: black;
	transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
}

.hole:hover {
	box-shadow: 0 0 10px white;
	transform: translateX(-50%) scale(1.1);
}

.info {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 15px;
	margin-top: auto;
}

.text {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 5px;
}

.name {
	font-size: 20px;
	font-weight: bold;
}

.desc {
	text-align: center;
}

.desc::after,
.desc::before {
	font-size: 14px;
	color: gray;
	display: inline-block;
}

.desc::after {
	content: "」";
	margin-left: 5px;
}

.desc::before {
	content: "「";
	margin-right: 5px;
}

.job {
	font-size: 14px;
	color: rgb(182, 182, 182);
}

.avatar {
	width: 100px;
	height: 100px;
	border-radius: 50%;
	box-shadow: 0 0 10px rgba(255, 255, 255, 0.537);
	object-fit: cover;
}
</style>
