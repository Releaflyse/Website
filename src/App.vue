<script setup lang="ts">
import { ref } from "vue";
import LocalizatedText from "./components/l10n/LocalizatedText.vue";
import { cr } from "@l10n";
import PeopleCard from "./components/PeopleCard.vue";
import peoples from "./assets/peoples";

if (!import.meta.env.SSR) {
	window.lang = ref("zh-cn");
}
</script>
<template>
	<div class="bg">
		<LocalizatedText :reference="cr({ key: 'title' })" />
		<div>
			<PeopleCard v-for="people in peoples" :people="people" />
		</div>
	</div>
</template>
<style scoped></style>
