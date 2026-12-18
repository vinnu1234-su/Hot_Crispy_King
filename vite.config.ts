import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const githubRepository = process.env.GITHUB_REPOSITORY ?? ''
const [, repositoryName = ''] = githubRepository.split('/')
const isUserOrOrganizationSite =
  repositoryName.toLowerCase() === `${githubRepository.split('/')[0]?.toLowerCase()}.github.io`

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS
    ? isUserOrOrganizationSite
      ? '/'
      : `/${repositoryName}/`
    : './',
})
