/**
 * Token 和用户信息管理工具
 */

const TOKEN_KEY = 'auth_token'
const USER_INFO_KEY = 'userInfo'
const TOKEN_EXPIRE_KEY = 'token_expire_time'
const TOKEN_DURATION = 3 * 24 * 60 * 60 * 1000 // 3天（毫秒）

/**
 * 生成模拟 token
 * @param {string} username - 用户名
 * @returns {string} token
 */
export function generateToken(username) {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 15)
  return `token_${username}_${timestamp}_${random}`
}

/**
 * 保存用户信息和 token
 * @param {Object} userInfo - 用户信息
 * @param {string} token - token
 */
export function saveAuthInfo(userInfo, token) {
  const expireTime = Date.now() + TOKEN_DURATION
  
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo))
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(TOKEN_EXPIRE_KEY, expireTime.toString())
}

/**
 * 获取用户信息
 * @returns {Object|null} 用户信息
 */
export function getUserInfo() {
  const userInfo = localStorage.getItem(USER_INFO_KEY)
  return userInfo ? JSON.parse(userInfo) : null
}

/**
 * 获取 token
 * @returns {string|null} token
 */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

/**
 * 检查 token 是否过期
 * @returns {boolean} 是否过期
 */
export function isTokenExpired() {
  const expireTime = localStorage.getItem(TOKEN_EXPIRE_KEY)
  if (!expireTime) return true
  
  return Date.now() > parseInt(expireTime)
}

/**
 * 检查并刷新 token
 * @returns {boolean} 是否需要重新登录
 */
export function checkAndRefreshToken() {
  const userInfo = getUserInfo()
  const token = getToken()
  
  if (!userInfo || !token) {
    return false
  }
  
  if (isTokenExpired()) {
    // Token 过期，生成新 token
    console.log('Token 已过期，正在刷新...')
    const newToken = generateToken(userInfo.account)
    saveAuthInfo(userInfo, newToken)
    return true
  }
  
  return true
}

/**
 * 清除认证信息
 */
export function clearAuthInfo() {
  localStorage.removeItem(USER_INFO_KEY)
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(TOKEN_EXPIRE_KEY)
  localStorage.removeItem('rememberedUsername')
}

/**
 * 检查是否已登录
 * @returns {boolean} 是否已登录
 */
export function isAuthenticated() {
  const userInfo = getUserInfo()
  const token = getToken()
  
  if (!userInfo || !token) {
    return false
  }
  
  // 检查并刷新 token
  return checkAndRefreshToken()
}

export default {
  generateToken,
  saveAuthInfo,
  getUserInfo,
  getToken,
  isTokenExpired,
  checkAndRefreshToken,
  clearAuthInfo,
  isAuthenticated
}