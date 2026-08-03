<template>
  <div id="app">
    <BoostTableDemo v-if="demoMode === 'features'" />
    <BoostTablePerfDemo v-else />
  </div>
</template>

<script>
import BoostTableDemo from './components/BoostTableDemo.vue';
import BoostTablePerfDemo from './components/BoostTablePerfDemo.vue';

export default {
  name: 'App',
  components: { BoostTableDemo, BoostTablePerfDemo },
  data() {
    const query = new URLSearchParams(window.location.search);
    return {
      demoMode: query.get('demo') || 'performance',
    };
  },
};
</script>
