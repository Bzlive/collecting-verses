import { UnifiedWebpackPluginV5 } from 'weapp-tailwindcss/webpack';


const config = {
  projectName: 'collecting-verses',
  date: '2026-01-16',
  designWidth: 375,
  sourceRoot: 'src',
  outputRoot: 'dist',
  framework: 'react',
  compiler: 'webpack5',
  defineConstants: {
    ENABLE_INNER_HTML: 'false',
    ENABLE_CLONE_NODE: 'false',
    ENABLE_CONTAINS: 'false'
  },
  plugins: [
    '@tarojs/plugin-framework-react',
    '@tarojs/plugin-platform-weapp',
  ],
  mini: {
    postcss: {
      pxtransform: {
        enable: true
      },
      url: {
        enable: true,
        config: {
          limit: 10240
        }
      },
      autoprefixer: {
        enable: true
      }
    },
    webpackChain(chain, webpack) {
      chain.merge({
        plugin: {
          install: {
            plugin: UnifiedWebpackPluginV5,
            args: [
              {
                appType: 'taro',
                // 下面个配置，会开启 rem -> rpx 的转化，1rem = 32px，无法修改
                rem2rpx: true,
              },
            ],
          },
        },
      });
    }
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static'
  }
}

export default config
