import { useReducer, useCallback } from 'react'
import { fetchLandingContent as fetchApi } from '../api/api.js'

const initialState = {
  data: null,
  loading: true,
  error: null,
}

const ACTIONS = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
}

const reducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.FETCH_START:
      return { ...state, loading: true, error: null }
    case ACTIONS.FETCH_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null }
    case ACTIONS.FETCH_ERROR:
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export const useApi = () => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const getData = useCallback(async () => {
    dispatch({ type: ACTIONS.FETCH_START })
    try {
      const response = await fetchApi()
      const payload = {
        header: response.find((item) => item.type === 'header') || null,
        hero: response.find((item) => item.type === 'hero') || null,
        about: response.find((item) => item.type === 'about') || null,
        stats: response.filter((item) => item.type === 'stat') || [],
        services: response.filter((item) => item.type === 'service') || [],
        doctors: response.filter((item) => item.type === 'doctor') || [],
        testimonials: response.filter((item) => item.type === 'testimonial') || [],
        faq: response.filter((item) => item.type === 'faq') || [],
        footer: response.find((item) => item.type === 'footer') || null,
      }
      dispatch({ type: ACTIONS.FETCH_SUCCESS, payload })
    } catch (err) {
      dispatch({ type: ACTIONS.FETCH_ERROR, payload: err.message || 'Something went wrong' })
    }
  }, [])

  return { state, getData }
}
