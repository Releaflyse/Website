<script lang="ts" setup>
import { tr } from '@l10n';
import { People } from 'src/lib/structs';
import path from "path-browserify";

defineProps<{ people: People }>();
const avatars = Object.fromEntries(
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
<template>
	<div class="people">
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
			<div class="desc">{{ tr({ key: people.desc }) }}</div>
		</div>
	</div>
</template>
<style scoped>
.people {
	display: inline-flex;
	border-radius: 15px;
	padding: 20px;
	background-color: rgba(0, 0, 0, 0.2);
	justify-content: center;
	align-items: center;
	width: 275px;
	height: 400px;
	position: relative;
	box-shadow: 2px 2px rgb(77, 77, 77), 2px 2px 15px rgb(23, 23, 23);
}

.website {
	position: absolute;
	left: 20px;
	top: 20px;
	font-size: 12px;
	color: gray;
}

.website:hover {
	cursor: pointer;
}

.hole {
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	top: 20px;
	width: 20px;
	height: 20px;
	border-radius: 50%;
	border: 2px solid white;
	box-shadow: 2px 1px 0 rgb(100, 100, 100);
	background-color: black;
}

.info {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 15px;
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
	box-shadow: 0 0 10 black;
	object-fit: cover;
}
</style>
