<template>
  <div class="post-list">
    <article v-if="featuredPost" class="featured-post" :class="{ 'featured-post--text': !showCover }">
      <img
        v-if="showCover"
        :src="featuredPost.image"
        alt=""
        width="1000"
        height="420"
        class="featured-post__cover"
        fetchpriority="high"
        decoding="async"
        @error="brokenCover = featuredPost.image"
      />
      <div class="featured-post__text">
        <h2 class="featured-post__title">
          <a :href="featuredPost.url" target="_blank" rel="noopener">{{ featuredPost.title }}</a>
        </h2>
        <p class="featured-post__excerpt">{{ featuredPost.body }}</p>
        <div class="featured-post__meta">
          <span>{{ featuredPost.author || featuredPost.source }}</span>
          <time v-if="featuredPost.publishedAt" :datetime="featuredPost.publishedAt" :title="formatDate(featuredPost.publishedAt)">
            {{ formatRelativeTime(featuredPost.publishedAt) }}
          </time>
          <span v-if="featuredPost.readingTime">{{ featuredPost.readingTime }} min read</span>
          <save-button :post="featuredPost" class="featured-post__save" />
        </div>
      </div>
    </article>

    <!-- Column grid for remaining posts -->
    <div class="post-list__columns">
      <div
        v-for="(column, colIdx) in columns"
        :key="colIdx"
        class="post-list__column"
      >
        <post-item
          v-for="element in column"
          :key="element.id"
          :post="element"
          @delete="$emit('delete', element.id)"
          @pin="togglePin"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapMutations } from "vuex";
import PostItem from "./PostItem.vue";
import SaveButton from "./SaveButton.vue";
import { formatRelativeTime, formatDate } from "@/shared/lib/utils/dateUtils.js";

export default {
  name: "PostList",
  components: { PostItem, SaveButton },
  props: {
    posts: { type: Array, required: true }
  },
  emits: ["delete"],
  data() {
    return {
      isMobile: window.innerWidth <= 768,
      isTablet: window.innerWidth <= 1024,
      brokenCover: null
    };
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
  },
  computed: {
    sortedPosts() {
      if (!Array.isArray(this.posts)) return [];
      return [...this.posts].sort((a, b) => {
        const aPinned = a.pinned || false;
        const bPinned = b.pinned || false;
        if (aPinned && !bPinned) return -1;
        if (!aPinned && bPinned) return 1;
        return 0;
      });
    },
    featuredPost() {
      return this.sortedPosts[0] || null;
    },
    showCover() {
      return this.featuredPost.image && this.featuredPost.image !== this.brokenCover;
    },
    remainingPosts() {
      return this.sortedPosts.slice(1);
    },
    columnCount() {
      if (this.isMobile) return 1;
      if (this.isTablet) return 2;
      return 3;
    },
    columns() {
      const cols = Array.from({ length: this.columnCount }, () => []);
      this.remainingPosts.forEach((post, idx) => {
        cols[idx % this.columnCount].push(post);
      });
      return cols;
    }
  },
  methods: {
    ...mapMutations("post", ["togglePin"]),
    handleResize() {
      this.isMobile = window.innerWidth <= 768;
      this.isTablet = window.innerWidth <= 1024;
    },
    formatDate,
    formatRelativeTime
  }
};
</script>

<style scoped>
.post-list {
  width: 100%;
}

/* ── Featured lead ── */
.featured-post {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: var(--spacing-xl);
  align-items: center;
  padding-bottom: var(--spacing-xl);
  margin-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-ink);
}

.featured-post--text {
  grid-template-columns: minmax(0, 1fr);
}

.featured-post__cover {
  width: 100%;
  height: auto;
  aspect-ratio: 1000 / 420;
  object-fit: cover;
}

.featured-post__title {
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 2.8vw, 2.5rem);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-tight);
  letter-spacing: -0.02em;
  margin-bottom: 0.875rem;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.featured-post__excerpt {
  color: var(--color-ink-muted);
  max-width: 72ch;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1rem;
}

.featured-post__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1rem;
  font-size: var(--font-size-xs);
  color: var(--color-ink-faint);
}

.featured-post__save {
  margin-left: auto;
}

/* ── Column grid ── */
.post-list__columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0 var(--spacing-xl);
}

.post-list__column {
  border-left: 1px solid var(--color-rule);
  padding-left: var(--spacing-xl);
}

.post-list__column:first-child {
  border-left: none;
  padding-left: 0;
}

@media (max-width: 1024px) {
  .post-list__columns {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .post-list__columns {
    grid-template-columns: 1fr;
  }

  .post-list__column {
    border-left: none;
    padding-left: 0;
  }

  .featured-post {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-md);
  }
}
</style>
