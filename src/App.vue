<script setup lang="ts">
import { ref } from "vue";
import PeopleCard from "./components/PeopleCard.vue";
import peoples from "./assets/peoples";

if (!import.meta.env.SSR) {
	window.lang = ref("zh-cn");
}
</script>
<template>
	<div class="peoples">
		<div class="anch">
			<PeopleCard v-for="people, i in peoples" :people="people" :index="i" />
		</div>
	</div>
</template>
<style scoped>
.peoples {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100vh;
}

.anch {
	position: relative;
}
</style>
