<script setup>
import { onClickOutside } from '@vueuse/core'
import { ref } from 'vue'
const emit = defineEmits();
const element = ref(null)
const { isOpen, title } = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    title: {
        type: String,
        default: "Off Canvas"
    }
})
onClickOutside(element, () => emit('close'))
</script>

<template>
    <div v-if="isOpen">
        <div :class="{ 'show': isOpen }" class="offcanvas offcanvas-end" data-bs-backdrop="true" tabindex="-1"
            ref="element">
            <div class="offcanvas-header bg-primary ">
                <h5 class="text-white">{{ title }}</h5>
                <button type="button" class="btn-close" @click="() => emit('close')"></button>
            </div>
            <div class="offcanvas-body">
                <slot />
            </div>
        </div>
    </div>
</template>