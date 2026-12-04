<script setup lang="ts">
import type { GroupData } from '../types'

defineProps<{ data: GroupData }>()
</script>

<template>
	<div
		class="cat-group"
		:class="{ dimmed: data.dimmed }"
		:style="{ borderColor: data.stroke, background: `${data.fill}59` }"
	>
		<span class="cat-label" :style="{ background: data.stroke }">{{ data.label }}</span>
	</div>
</template>
