<script setup>
const emit = defineEmits(['click'])

defineProps({
    type: {
        type: String,
        default: 'button',
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    buttonClass: {
        type: [String, Array, Object],
        default:
            'inline-flex items-center justify-center rounded-lg bg-black px-5 py-2.5 font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-50',
    },
})
</script>

<template>
    <button
        :type="type"
        :disabled="disabled"
        :class="buttonClass"
        @click="emit('click', $event)"
    >
        <slot />
    </button>
</template>