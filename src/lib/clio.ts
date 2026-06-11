const _clioParams = new URLSearchParams({
  response_type: 'code',
  client_id:     import.meta.env.VITE_CLIO_CLIENT_ID,
  redirect_uri:  import.meta.env.VITE_CLIO_REDIRECT_URI,
  scope:         'matters:read users:read',
})
export const CLIO_AUTH_URL = `https://app.clio.com/oauth/authorize?${_clioParams.toString()}`
