import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const http = axios.create({
  baseURL: API_BASE_URL || '',
  timeout: 15000,
})

function assertBaseUrl() {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not defined')
  }
}

function normalizeError(err) {
  const message =
    err?.response?.data?.message ||
    err?.message ||
    'Request failed'

  const e = new Error(message)
  e.status = err?.response?.status
  e.data = err?.response?.data
  return e
}

export const api = {
  async createContactMessage(payload) {
    try {
      assertBaseUrl()
      const res = await http.post('/api/contact', payload)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async createSuggestionMessage(payload) {
    try {
      assertBaseUrl()
      const res = await http.post('/api/suggestions', payload)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listShopSections() {
    try {
      assertBaseUrl()
      const res = await http.get('/api/shop-sections')
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listProductComments({ product, approved } = {}) {
    try {
      assertBaseUrl()
      const params = new URLSearchParams()
      if (product) params.set('product', String(product))
      if (approved) params.set('approved', String(approved))
      const qs = params.toString()
      const res = await http.get(`/api/product-comments${qs ? `?${qs}` : ''}`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async createProductComment(payload) {
    try {
      assertBaseUrl()
      const res = await http.post('/api/product-comments', payload)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listProducts({ page, limit = 6, category, latest } = {}) {
    try {
      assertBaseUrl()
      const params = new URLSearchParams()
      if (page) params.set('page', String(page))
      if (limit) params.set('limit', String(limit))
      if (category) params.set('category', String(category))
      if (latest) params.set('latest', String(latest))

      const qs = params.toString()
      const res = await http.get(`/api/products${qs ? `?${qs}` : ''}`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async getProduct(value) {
    try {
      assertBaseUrl()
      const res = await http.get(`/api/products/${encodeURIComponent(value)}`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listBlogs({ page = 1, limit = 6, category } = {}) {
    try {
      assertBaseUrl()
      const params = new URLSearchParams()
      if (page) params.set('page', String(page))
      if (limit) params.set('limit', String(limit))
      if (category) params.set('category', String(category))

      const res = await http.get(`/api/blogs?${params.toString()}`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async getBlogBySlug(slug) {
    try {
      assertBaseUrl()
      const res = await http.get(`/api/blogs/${encodeURIComponent(slug)}`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listCategories() {
    try {
      assertBaseUrl()
      const res = await http.get('/api/categories')
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async listBlogCategories() {
    try {
      assertBaseUrl()
      const res = await http.get('/api/blog-categories')
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async createComment(blogId, payload) {
    try {
      assertBaseUrl()
      const res = await http.post(`/api/blogs/${encodeURIComponent(blogId)}/comments`, payload)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },

  async getApprovedComments(slug) {
    try {
      assertBaseUrl()
      const res = await http.get(`/api/blogs/${encodeURIComponent(slug)}/comments`)
      return res.data
    } catch (err) {
      throw normalizeError(err)
    }
  },
}
