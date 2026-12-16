<script setup lang="ts">
import type { GroupData } from '../types'

defineProps<{ data: GroupData }>()
</script>

<template>
	<div
		class="cat-group"
		:class="{ dimmed: data.dimmed }"
		:style="{ borderColor: `${data.stroke}66`, background: `${data.stroke}12` }"
	>
		<span class="cat-label" :style="{ background: data.stroke }">{{ data.label }} · {{ data.members.length }}</span>
	</div>
</template>
