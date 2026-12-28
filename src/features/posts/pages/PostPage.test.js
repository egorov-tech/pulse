import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import newsService from '@/features/posts/services/newsService.js'
import store from '@/features/posts/store/index.js'
import components from '@/shared/ui'
import directives from '@/shared/lib/index.js'
import PostPage from './PostPage.vue'

vi.mock('@/features/posts/services/newsService.js', async (importOriginal) => {
    const original = (await importOriginal()).default
    return { default: { ...original, fetchArticles: vi.fn() } }
})

const article = (id, title) => ({
    id,
    title,
    body: 'Body',
    url: 'https://dev.to',
    source: 'DEV Community',
    publishedAt: new Date().toISOString(),
    author: null,
    authorAvatar: null,
    image: null,
    tags: ['vue'],
    category: 'vue',
    readingTime: 3,
    reactions: 0,
    comments: 0,
})

async function mountPage() {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: '/', component: PostPage }],
    })
    await router.push('/')

    const wrapper = mount(PostPage, {
        global: {
            plugins: [router, store],
            components: Object.fromEntries(components.map((c) => [c.name, c])),
            directives: Object.fromEntries(directives.map((d) => [d.name, d])),
        },
    })
    await flushPromises()
    return wrapper
}

beforeEach(() => {
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            observe() {}
            disconnect() {}
        }
    )
    store.commit('post/setPosts', [])
})

describe('PostPage', () => {
    it('renders articles returned by the API', async () => {
        newsService.fetchArticles.mockResolvedValue({
            articles: [article(1, 'First story'), article(2, 'Second story')],
            hasMore: false,
        })

        const wrapper = await mountPage()

        expect(wrapper.text()).toContain('First story')
        expect(wrapper.text()).toContain('Second story')
    })

    it('says so and offers a retry when the API is down', async () => {
        newsService.fetchArticles.mockRejectedValueOnce(new Error('Network Error'))
        const wrapper = await mountPage()

        expect(wrapper.find('[role="alert"]').text()).toContain("DEV didn't respond")
        expect(wrapper.findAll('article')).toHaveLength(0)

        newsService.fetchArticles.mockResolvedValueOnce({ articles: [article(3, 'Back online')], hasMore: false })
        await wrapper.find('[role="alert"] button').trigger('click')
        await flushPromises()

        expect(wrapper.text()).toContain('Back online')
        expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    })

    it('ignores a late answer for the previous topic', async () => {
        newsService.fetchArticles.mockResolvedValueOnce({ articles: [], hasMore: false })
        const wrapper = await mountPage()
        let answerSlow
        newsService.fetchArticles
            .mockReturnValueOnce(new Promise((resolve) => (answerSlow = resolve)))
            .mockResolvedValueOnce({ articles: [article(5, 'AI story')], hasMore: false })

        store.dispatch('post/setTag', 'webdev')
        store.dispatch('post/setTag', 'ai')
        await flushPromises()
        answerSlow({ articles: [article(4, 'Old topic story')], hasMore: false })
        await flushPromises()

        expect(wrapper.text()).toContain('AI story')
        expect(wrapper.text()).not.toContain('Old topic story')
    })

    it('sorts by reactions and shows the chosen order', async () => {
        newsService.fetchArticles.mockResolvedValue({
            articles: [article(6, 'Quiet'), { ...article(7, 'Popular'), reactions: 90 }],
            hasMore: false,
        })
        const wrapper = await mountPage()
        await wrapper.find('select').setValue('reactions')

        expect(wrapper.find('h2').text()).toBe('Popular')
        expect(wrapper.find('select').element.value).toBe('reactions')
        store.commit('post/setSelectedSort', '')
    })
})
