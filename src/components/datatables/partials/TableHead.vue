<script setup>
import { defineProps } from "vue";
const emit = defineEmits();
const { columns } = defineProps({
  columns: {
    type: Array,
    default: [],
  },
  orderBy: {
    type: String,
    default: null,
  },
  sort: {
    type: String,
    default: "asc",
  },
});
</script>
<template>
  <thead class="align-middle">
    <tr class="text-info bg-light">
      <th
        v-for="column in columns"
        :key="column.name"
        @click="(e) => (column.sortable ? emit('reorder', column) : null)"
        :class="{
          sorting: column.sortable,
          ['sorting_asc']:
            column.sortable && orderBy === column.name && sort === 'asc',
          ['sorting_desc']:
            column.sortable && orderBy === column.name && sort === 'desc',
        }"
        :style="
          'width:' +
          column.width +
          '; cursor:' +
          (column.sortable ? ' pointer;' : ' default;')
        "
        :hidden="column.hidden ? column.hidden : false"
      >
        <span>{{ column.label }}</span>
      </th>
    </tr>
  </thead>
</template>
