<script setup lang="ts">
import { defineComponent, h, vShow, withDirectives } from 'vue'

const RenderProbe = defineComponent(() => () => withDirectives(
  h('div', { id: 'render-show', style: '' }, 'Render function'),
  [[vShow, false]],
))
</script>

<template>
  <main>
    <div v-show="false" id="template-show">Template</div>
    <RenderProbe />
  </main>
</template>
