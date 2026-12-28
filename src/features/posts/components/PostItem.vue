<template>
  <article class="post-card">
    <h3 class="post-card__title">
      <a :href="post.url" target="_blank" rel="noopener">{{ post.title }}</a>
    </h3>
    <p class="post-card__description">{{ post.body }}</p>
    <div class="post-card__meta">
      <span>{{ post.author || post.source }}</span>
      <time v-if="post.publishedAt" :datetime="post.publishedAt" :title="formatDate(post.publishedAt)">
        {{ formatRelativeTime(post.publishedAt) }}
      </time>
      <span v-if="post.readingTime">{{ post.readingTime }} min read</span>
    </div>
    <div class="post-card__footer">
      <button type="button" class="post-card__tag" @click="showDetails = true">Summary</button>
      <save-button :post="post" class="post-card__save" />
      <button
        type="button"
        class="post-card__action"
        :class="{ 'post-card__action--active': post.pinned }"
        :aria-pressed="Boolean(post.pinned)"
        aria-label="Pin to top"
        :title="post.pinned ? 'Unpin' : 'Pin to top'"
        @click="$emit('pin', post.id)"
      >
        <Icon :icon="post.pinned ? 'ph:push-pin-fill' : 'ph:push-pin'" width="18" height="18" />
      </button>
      <delete-icon title="Remove from list" @delete="$emit('delete', post.id)" />
    </div>
  </article>

  <PostDetailsModal v-if="showDetails" :post="post" @close="showDetails = false" />
</template>

<script>
import { DeleteIcon } from "@/shared/ui";
import { Icon } from "@iconify/vue";
import PostDetailsModal from "./PostDetailsModal.vue";
import SaveButton from "./SaveButton.vue";
import { formatDate, formatRelativeTime } from "@/shared/lib/utils/dateUtils.js";

export default {
  name: "PostItem",
  components: { DeleteIcon, Icon, PostDetailsModal, SaveButton },
  props: {
    post: { type: Object, required: true }
  },
  emits: ["delete", "pin"],
  data() {
    return {
      showDetails: false
    };
  },
  methods: { formatDate, formatRelativeTime }
};
</script>

<style scoped>
.post-card {
  padding: var(--spacing-lg) 0 var(--spacing-sm);
}

.post-card + .post-card {
  border-top: 1px solid var(--color-rule);
}

.post-card__title {
  font-family: var(--font-serif);
  font-size: 1.375rem;
  font-weight: var(--font-weight-medium);
  line-height: 1.25;
  letter-spacing: -0.01em;
  margin-bottom: 0.625rem;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.post-card__description {
  font-size: var(--font-size-sm);
  color: var(--color-ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.post-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.125rem 1rem;
  font-size: var(--font-size-xs);
  color: var(--color-ink-faint);
}

.post-card__footer {
  display: flex;
  align-items: center;
  margin-top: 0.25rem;
}

.post-card__tag {
  min-height: 2.25rem;
  font-size: var(--font-size-xs);
  color: var(--color-ink);
  background: none;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.post-card__save {
  margin-left: auto;
}

.post-card__action {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--color-ink-faint);
  background: none;
  border: 0;
}

.post-card__action--active {
  color: var(--color-accent);
}

@media (hover: hover) {
  .post-card__tag:hover,
  .post-card__action:hover {
    color: var(--color-accent);
  }
}
</style>
