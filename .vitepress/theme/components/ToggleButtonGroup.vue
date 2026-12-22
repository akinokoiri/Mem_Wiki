<script setup>
const props = defineProps({
  items: { type: Array, required: true },
  modelValue: { default: undefined },
  label: { type: String, default: '' },
  labelledBy: { type: String, default: '' },
  buttonClass: { type: [String, Array, Object], default: '' },
  activeClass: { type: String, default: 'is-active' },
})

const emit = defineEmits(['update:modelValue', 'select'])

const isPressed = (item) => {
  if (typeof item.pressed === 'boolean') return item.pressed
  return props.modelValue === item.value
}

const onSelect = (item) => {
  if (item.disabled) return
  if (item.value !== undefined) {
    emit('update:modelValue', item.value)
  }
  emit('select', item)
}
</script>

<template>
  <div
    role="group"
    :aria-label="label || undefined"
    :aria-labelledby="labelledBy || undefined"
  >
    <button
      v-for="(item, index) in items"
      :key="item.key ?? item.value ?? index"
      type="button"
      :class="[buttonClass, item.class, { [activeClass]: isPressed(item) }]"
      :aria-pressed="isPressed(item) ? 'true' : 'false'"
      :disabled="item.disabled || undefined"
      @click="onSelect(item)"
    >
      <slot name="item" :item="item" :pressed="isPressed(item)">
        {{ item.label }}
      </slot>
    </button>
  </div>
</template>
