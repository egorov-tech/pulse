<template>
  <div class="choice">
    <select ref="field" :id="fieldId" :disabled="disabled"
      :value="modelValue"
      @change="handleChange"
      class="my-select"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        class="my-select__option"
      >
        {{ option.name }}
      </option>
    </select>
  </div>
</template>

<script>
import { useId } from 'vue';
import { enhanceChoice } from './choice';
import './choice.css';

export default {
  name: 'MySelect',
  setup() {
    return { fieldId: useId() };
  },
  props: {
    ariaLabel: {type: String, required: true},
    disabled: Boolean,
    modelValue: {
      type: [String, Number],
      default: ''
    },
    options: {
      type: Array,
      default: () => []
    }
  },
  emits: ['update:modelValue', 'update:value'],
  mounted() {
    this.picker = enhanceChoice(this.$refs.field, this.ariaLabel);
  },
  updated() {
    this.picker.sync();
  },
  beforeUnmount() {
    this.picker.destroy();
  },
  methods: {
    handleChange(event) {
      this.$emit('update:modelValue', event.target.value);
      this.$emit('update:value', event.target.value);
    }
  }
};
</script>

<style scoped>
.choice {
  --choice-ink: var(--color-ink);
  --choice-bg: var(--color-surface);
  --choice-border: var(--color-rule);
  --choice-tint: color-mix(in srgb, var(--color-ink) 10%, var(--color-surface));
  --choice-focus: var(--color-ink);
  --choice-radius: var(--border-radius-sm);
  width: 10.75rem;
  font: var(--font-size-sm)/1.3 var(--font-sans);
}
</style>
