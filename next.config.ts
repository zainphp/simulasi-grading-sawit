import { withSerwist } from '@serwist/turbopack'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    reactStrictMode: true,
    output: 'export',
    distDir: 'dist',
    reactCompiler: true,

    experimental: {
        optimizePackageImports: ['@mui/material', '@mui/icons-material'],
    },
}

export default withSerwist(nextConfig)
