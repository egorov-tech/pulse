<template>
  <button
    type="button"
    class="save-button"
    :class="{ 'save-button--on': saved }"
    :aria-pressed="saved"
    aria-label="Save story"
    :title="saved ? 'Remove from saved' : 'Save story'"
    @click="toggle"
  >
    <Icon :icon="saved ? 'ph:heart-fill' : 'ph:heart'" width="18" height="18" />
  </button>
</template>

<script>
import { Icon } from "@iconify/vue";
import notificationManager from "@/shared/lib/utils/notificationManager.js";

export default {
  name: "SaveButton",
  components: { Icon },
  props: {
    post: { type: Object, required: true }
  },
  computed: {
    saved() {
      return this.$store.state.post.favorites.some((item) => item.id === this.post.id);
    }
  },
  methods: {
    toggle() {
      const saved = this.saved;
      if (saved) this.$store.commit("post/removeFavorite", this.post.id);
      else this.$store.commit("post/addFavorite", this.post);
      notificationManager.notify(saved ? "Removed from saved" : "Story saved", "success");
    }
  }
};
</script>

<style scoped>
.save-button {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--color-ink-faint);
  background: none;
  border: 0;
  border-radius: var(--border-radius-sm);
}

.save-button--on {
  color: var(--color-accent);
}

.save-button:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .save-button:hover {
    color: var(--color-accent);
  }
}
</style>
