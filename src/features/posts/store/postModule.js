import{postActions} from './actions.js';
import {postMutations} from './mutations.js';
import {postGetters} from './getters.js';

function loadFavorites() {
    try {
        return JSON.parse(localStorage.getItem('pulse:favorites')) || [];
    } catch {
        return [];
    }
}

export const postModule = {
    namespaced: true,

    state: () => ({
        posts: [],
        localPosts: [],
        favorites: loadFavorites(),
        isPostsLoading: false,
        selectedSort: '',
        searchQuery: '',
        page: 1,
        limit: 10,
        hasMore: true,
        activeTag: '',
        showScrollTop: false,
        error: null,
        sortOptions: [
            {value: "", name: "DEV order"},
            {value: "publishedAt", name: "Newest first"},
            {value: "reactions", name: "Most reactions"},
            {value: "title", name: "Title, A to Z"}
        ]
    }),

    getters: postGetters,

    mutations: postMutations,

    actions: postActions
};
