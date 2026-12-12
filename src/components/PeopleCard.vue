<script lang="ts" setup>
import { tr } from '@l10n';
import { People } from 'src/lib/structs';

defineProps<{ people: People }>();
</script>
<template>
	<div class="people">
		<img class="avatar">
		{{ tr({ key: people.name }) }}
	</div>
</template>
<style scoped>
.people {
	display: inline-block;
	border-radius: 15px;
	padding: 20px;
	background-color: rgba(0, 0, 0, 0.2);
}

.avatar {
	width: 100px;
	height: 100px;
	border-radius: 50%;
	box-shadow: 0 0 10 black;
}
</style>
