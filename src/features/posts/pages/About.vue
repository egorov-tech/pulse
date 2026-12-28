<template>
  <div class="about-page">
    <div class="about-page__top-rule"></div>

    <div class="container">
      <!-- Header -->
      <header class="about-page__header">
        <h1 class="about-page__title">How Pulse works</h1>
        <p class="about-page__subtitle">
          A reader for DEV articles, laid out like a newspaper
        </p>
      </header>

      <div class="about-page__rule"></div>

      <!-- Content body -->
      <div class="about-page__body">
        <!-- Main column -->
        <div class="about-page__main-col">
          <section class="about-page__section">
            <h2 class="about-page__section-title">What it does</h2>
            <p class="about-page__text">
              Pulse loads public articles from the DEV API. You can pick a topic, sort and
              search what is loaded, pin a story to the top or save it for later.
            </p>
            <p class="about-page__text">
              Saved stories stay in this browser. There is no account, and nothing is sent
              anywhere except the requests to DEV.
            </p>
            <p class="about-page__text">
              Built by Artem Egorov, reviewed by Oleshkevich.
            </p>
          </section>

          <div class="about-page__inner-rule"></div>

          <section class="about-page__section">
            <h2 class="about-page__section-title">What is inside</h2>
            <p class="about-page__text">
              The feed lives in one Vuex module. The service turns a DEV response into the
              app's own article model, so components don't depend on the API format.
            </p>
          </section>
        </div>

        <!-- Sidebar -->
        <aside class="about-page__sidebar">
          <div class="about-page__sidebar-block">
            <h3 class="about-page__sidebar-title">Stack</h3>
            <div class="about-page__tech-stack">
              <span class="about-page__tech-item" v-for="tech in techStack" :key="tech">{{ tech }}</span>
            </div>
          </div>

          <div class="about-page__sidebar-rule"></div>

          <div class="about-page__sidebar-block">
            <h3 class="about-page__sidebar-title">Pages</h3>
            <ul class="about-page__sidebar-links">
              <li>
                <router-link to="/posts" class="about-page__sidebar-link">
                  <Icon icon="ph:newspaper" width="14" height="14" />
                  Latest stories
                </router-link>
              </li>
              <li>
                <router-link to="/favorites" class="about-page__sidebar-link">
                  <Icon icon="ph:heart" width="14" height="14" />
                  Saved stories
                </router-link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

    </div>
  </div>
</template>

<script>
import { Icon } from '@iconify/vue';

export default {
  name: 'AboutPage',
  components: { Icon },
  data() {
    return {
      techStack: ['Vue 3', 'Vue Router', 'Vuex', 'Vite', 'Axios', 'DEV API']
    };
  }
};
</script>

<style scoped>
.about-page {
  padding-bottom: var(--spacing-3xl);
}

.about-page__top-rule {
  border-top: 3px solid var(--color-ink);
  transition: border-color 0.35s ease;
}

/* Header */
.about-page__header {
  padding: var(--spacing-xl) 0;
}

.about-page__kicker {
  font-family: var(--font-sans);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-accent);
  margin-bottom: var(--spacing-md);
}

.about-page__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: var(--font-weight-medium);
  letter-spacing: -0.025em;
  color: var(--color-ink);
  line-height: var(--line-height-tight);
  margin-bottom: var(--spacing-lg);
  transition: color 0.35s ease;
}

.about-page__subtitle {
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  line-height: var(--line-height-loose);
  color: var(--color-ink-muted);
  transition: color 0.35s ease;
}

/* Rule */
.about-page__rule {
  border: none;
  border-top: 1px solid var(--color-rule);
  margin-bottom: var(--spacing-2xl);
}

/* Body layout */
.about-page__body {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 0 var(--spacing-2xl);
  align-items: start;
}

/* Sections */
.about-page__section {
  margin-bottom: var(--spacing-xl);
}

.about-page__section:last-child {
  margin-bottom: 0;
}

.about-page__section-title {
  font-family: var(--font-serif);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-medium);
  letter-spacing: -0.01em;
  color: var(--color-ink);
  margin-bottom: var(--spacing-md);
  transition: color 0.35s ease;
}

.about-page__text {
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  color: var(--color-ink-muted);
  line-height: var(--line-height-loose);
  margin-bottom: var(--spacing-md);
  transition: color 0.35s ease;
}

.about-page__text:last-child {
  margin-bottom: 0;
}

.about-page__inner-rule {
  border: none;
  border-top: 1px solid var(--color-rule);
  margin: var(--spacing-xl) 0;
}

/* Sidebar */
.about-page__sidebar {
  border-left: 1px solid var(--color-rule);
  padding-left: var(--spacing-xl);
}

.about-page__sidebar-block {
  padding-bottom: var(--spacing-lg);
}

.about-page__sidebar-title {
  font-family: var(--font-sans);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-ink-faint);
  margin-bottom: var(--spacing-md);
}

/* Tech stack */
.about-page__tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.about-page__tech-item {
  font-family: var(--font-sans);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.02em;
  color: var(--color-accent);
  background: var(--color-accent-light);
  border: 1px solid rgba(214, 72, 43, 0.2);
  padding: 0.25rem 0.625rem;
  border-radius: var(--border-radius-sm);
  transition: color 0.35s ease, background 0.35s ease;
}

.about-page__sidebar-rule {
  border: none;
  border-top: 1px solid var(--color-rule);
  margin-bottom: var(--spacing-lg);
}

/* Sidebar links */
.about-page__sidebar-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.about-page__sidebar-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: var(--font-size-sm);
  color: var(--color-ink-muted);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.about-page__sidebar-link:hover {
  color: var(--color-accent);
}

@media (max-width: 1024px) {
  .about-page__body {
    grid-template-columns: 1fr 240px;
  }
}

@media (max-width: 768px) {
  .about-page__body {
    grid-template-columns: 1fr;
  }

  .about-page__sidebar {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid var(--color-rule);
    padding-top: var(--spacing-xl);
    margin-top: var(--spacing-lg);
  }

  .about-page__title {
    font-size: 1.75rem;
  }
}
</style>
