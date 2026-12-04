import autoprefixer from 'autoprefixer'
import cssnano from 'cssnano'
import defaultPreset from 'cssnano/presets/default'

export default {
  plugins: [
    autoprefixer(),
    cssnano({
      preset: defaultPreset,
      options: {
        discardComments: {
          removeAll: true,
        },
      },
      disable: ['normalizeWhitespace'],
    }),
  ],
}
