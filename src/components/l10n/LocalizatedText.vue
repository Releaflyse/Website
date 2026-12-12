<script setup lang="ts">
import { tr, TranslateReference } from "../../lib/l10n";

defineProps<{
    reference: TranslateReference;
}>();
</script>
<template>
    {{ tr(reference) }}
</template>
