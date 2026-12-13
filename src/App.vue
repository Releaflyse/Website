<script setup lang="ts">
import { ref } from "vue";
import PeopleCard from "./components/PeopleCard.vue";
import peoples from "./assets/peoples";

if (!import.meta.env.SSR) {
	window.lang = ref("zh-cn");
}
</script>
<template>
	<div class="bg">
		<PeopleCard v-for="people in peoples" :people="people" />
	</div>
</template>
<style scoped>
.bg {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100vh;
}
</style>
