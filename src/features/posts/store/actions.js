import newsService from "@/features/posts/services/newsService.js";

export const postActions = {
    async fetchPosts({ state, commit }) {
        commit('setPosts', []);
        commit('setPage', 1);
        commit('setHasMore', true);
        await loadPage({ state, commit }, 1);
    },

    async loadMorePosts({ state, commit }) {
        // После ошибки следующую страницу запрашивает только сам читатель
        if (state.isPostsLoading || !state.hasMore || state.error || !state.posts.length) return;
        await loadPage({ state, commit }, state.page + 1);
    },

    async retry({ state, commit }) {
        await loadPage({ state, commit }, state.posts.length ? state.page + 1 : 1);
    },

    setTag({ commit, dispatch }, tag) {
        commit('setActiveTag', tag);
        return dispatch('fetchPosts');
    }
};

let lastRequest = 0;

async function loadPage({ state, commit }, page) {
    const request = ++lastRequest;
    commit('setLoading', true);
    commit('setError', null);
    try {
        const { articles, hasMore } = await newsService.fetchArticles({
            page,
            pageSize: state.limit,
            tag: state.activeTag
        });
        // Пока ждали ответ, читатель мог выбрать другую тему
        if (request !== lastRequest) return;
        commit(page === 1 ? 'setPosts' : 'addPosts', articles);
        commit('setPage', page);
        commit('setHasMore', hasMore);
    } catch (error) {
        if (request === lastRequest) commit('setError', error.message || 'Failed to fetch articles');
    } finally {
        if (request === lastRequest) commit('setLoading', false);
    }
}
